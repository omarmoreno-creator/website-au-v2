// chrome.jsx — Header (with mega-menu + EN/ES toggle), Footer, shared atoms.

const { useState: useStateChrome, useEffect: useEffectChrome } = React;

// ---------- Photo: real image when src provided, geometric block otherwise ----------
const PHOTOS = {
  'ai-classroom':       'assets/photos/ai-healthcare-classroom.jpg',
  'grad-cap-tassel':    'assets/photos/grad-cap-tassel.jpg',
  'grad-auditorium':    'assets/photos/grad-auditorium.jpg',
  'computer-lab':       'assets/photos/computer-lab-instructor.jpg',
  'kids-lab':           'assets/photos/kids-computer-lab.jpg',
  'student-skyline':    'assets/photos/student-miami-skyline.jpg',
  'ali-graduate':       'assets/photos/ali-graduate.jpg',
  'grad-hug':           'assets/photos/graduation-hug.jpg',
  'building':           'assets/photos/building-aerial.png',
  'vr':                 'assets/photos/vr-headset.jpg',
  'grad-seated':        'assets/photos/grad-ceremony-seated.jpg',
};
// Map a school id → its hero photo key
const SCHOOL_PHOTO = {
  'business':           'student-skyline',
  'health-nursing':     'ai-classroom',
  'ai-engineering':     'vr',
  'education':          'computer-lab',
  'continuing-ed':      'student-skyline',
  'language-institute': 'ali-graduate',
};
window.AU_PHOTOS = PHOTOS;
window.AU_SCHOOL_PHOTO = SCHOOL_PHOTO;
// Pool used by seedPhoto() for indexed Photo grids
const PHOTO_POOL = ['ai-classroom','student-skyline','vr','grad-hug','ali-graduate','building','kids-lab','computer-lab','grad-auditorium','grad-seated'];
window.seedPhoto = (i) => PHOTO_POOL[((i % PHOTO_POOL.length) + PHOTO_POOL.length) % PHOTO_POOL.length];

function Photo({ label, h = 280, seed = 1, bw = false, accent = '#ea1c24', src, pos = 'center' }) {
  // Resolve src: accept either a key from PHOTOS or a direct path
  const resolved = src && (PHOTOS[src] || src);
  if (resolved) {
    return (
      <div className={'au-photo au-photo-real' + (bw ? ' au-photo-bw' : '')}
           style={{ height: h, backgroundImage: `url("${resolved}")`, backgroundSize: 'cover', backgroundPosition: pos, backgroundColor: '#231f20' }}>
        {label && <div className="au-photo-label">{label}</div>}
        <div className="au-photo-tint" style={{ background: `linear-gradient(180deg, transparent 55%, rgba(35,31,32,.35) 100%)` }} />
      </div>
    );
  }
  // Fallback: deterministic geometric composition based on seed
  const palettes = [
    ['#231f20', '#3d3a3b', accent],
    ['#5a5659', '#231f20', accent],
    ['#231f20', '#5a5659', '#f5f5f5'],
    ['#3d3a3b', '#231f20', accent],
  ];
  const p = palettes[seed % palettes.length];
  return (
    <div className={'au-photo' + (bw ? ' au-photo-bw' : '')} style={{ height: h, background: p[0] }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <rect x="0" y="0" width="400" height="300" fill={p[0]} />
        <polygon points={`0,${100 + seed*20} 400,${40 + seed*10} 400,300 0,300`} fill={p[1]} opacity="0.85" />
        <circle cx={300 - seed*30} cy={100 + seed*15} r="60" fill={p[2]} opacity="0.55" />
        <rect x={30 + seed*20} y={60} width="80" height="80" fill={p[2]} opacity="0.7" transform={`rotate(${seed*8} ${70 + seed*20} 100)`} />
        <path d={`M0 ${220 + seed*5} Q 100 ${180 + seed*8}, 200 ${220 + seed*5} T 400 ${220 + seed*5} L 400 300 L 0 300 Z`} fill="#000" opacity="0.25" />
      </svg>
      {label && <div className="au-photo-label">{label}</div>}
    </div>
  );
}

// ---------- Header ----------
function Header({ route, go, lang, setLang }) {
  const [open, setOpen] = useStateChrome(null);
  const [searchOpen, setSearchOpen] = useStateChrome(false);
  const [query, setQuery] = useStateChrome('');

  const t = (en, es) => lang === 'es' ? es : en;

  // Search index
  const SEARCH_INDEX = React.useMemo(() => {
    const idx = [
      { label: t('Homepage','Inicio'), route: '/', kind: t('Page','Página') },
      { label: t('Schools overview','Escuelas'), route: '/schools', kind: t('Page','Página') },
      { label: t('All Programs','Todos los programas'), route: '/programs', kind: t('Page','Página') },
      { label: t('Admissions','Admisiones'), route: '/admissions', kind: t('Page','Página') },
      { label: t('Tuition','Matrícula'), route: '/tuition', kind: t('Page','Página') },
      { label: t('Financial aid','Ayuda financiera'), route: '/financial-aid', kind: t('Page','Página') },
      { label: t('International students','Estudiantes internacionales'), route: '/international', kind: t('Page','Página') },
      { label: 'Visa Guide', route: '/international/visa-guide', kind: t('Page','Página') },
      { label: 'OPT & CPT', route: '/international/opt-cpt', kind: t('Page','Página') },
      { label: t('Campus Life','Vida estudiantil'), route: '/campus-life', kind: t('Page','Página') },
      { label: t('Athletics','Atletismo'), route: '/campus-life/athletics', kind: t('Page','Página') },
      { label: 'Miami', route: '/miami/why-miami', kind: t('Page','Página') },
      { label: t('About AU','Sobre AU'), route: '/about', kind: t('Page','Página') },
      { label: t('Leadership','Liderazgo'), route: '/about/leadership', kind: t('Page','Página') },
      { label: t('Outcomes','Resultados'), route: '/about/outcomes', kind: t('Page','Página') },
      { label: 'Blog', route: '/blog', kind: t('Page','Página') },
    ];
    (window.AU_DATA.SCHOOLS || []).forEach(s => idx.push({ label: lang==='es'?s.name_es:s.name, route: '/schools/'+s.id, kind: t('School','Escuela') }));
    (window.AU_DATA.PROGRAMS || []).forEach(p => idx.push({ label: p.title, route: '/programs/'+p.id, kind: p.level }));
    return idx;
  }, [lang]);

  const results = query.trim().length > 0
    ? SEARCH_INDEX.filter(x => x.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : [];

  const NAV = [
    { id: 'schools', label: t('Schools', 'Escuelas'),
      mega: [
        { h: t('Our Schools', 'Nuestras Escuelas'), items: window.AU_DATA.SCHOOLS.map(s => ({ label: lang==='es'?s.name_es:s.name, route: '/schools/' + s.id, color: s.color })) },
        { h: t('Top Programs', 'Programas Destacados'), items: [
          { label: 'STEM MBA', route: '/programs/stem-mba' },
          { label: 'MS in Artificial Intelligence', route: '/programs/ms-artificial-intelligence' },
          { label: 'MS in Cybersecurity', route: '/programs/ms-cybersecurity' },
          { label: 'BS in Information Technology', route: '/programs/bs-information-technology' },
          { label: t('All programs →', 'Todos los programas →'), route: '/programs' },
        ]},
      ],
    },
    { id: 'admissions', label: t('Admissions', 'Admisiones'),
      mega: [
        { h: t('Apply', 'Postula'), items: [
          { label: t('Admissions overview', 'Vista general'), route: '/admissions' },
          { label: t('Tuition', 'Matrícula'), route: '/tuition' },
          { label: t('Financial aid', 'Ayuda financiera'), route: '/financial-aid' },
        ]},
        { h: t('International', 'Internacional'), items: [
          { label: t('International overview', 'Vista internacional'), route: '/international' },
          { label: t('Visa guide', 'Guía de visas'), route: '/international/visa-guide' },
          { label: 'OPT & CPT', route: '/international/opt-cpt' },
          { label: t('Apply as international', 'Postular internacional'), route: '/international/apply' },
        ]},
      ],
    },
    { id: 'campus', label: t('Campus & Miami', 'Campus y Miami'),
      mega: [
        { h: t('Campus Life', 'Vida Estudiantil'), items: [
          { label: t('Overview', 'Vista general'), route: '/campus-life' },
          { label: t('Athletics', 'Atletismo'), route: '/campus-life/athletics' },
          { label: t('Events', 'Eventos'), route: '/campus-life/events' },
          { label: t('Gallery', 'Galería'), route: '/campus-life/gallery' },
        ]},
        { h: 'Miami', items: [
          { label: t('Why Miami', '¿Por qué Miami?'), route: '/miami/why-miami' },
          { label: t('Tech ecosystem', 'Ecosistema tech'), route: '/miami/tech-ecosystem' },
          { label: t('Partnerships', 'Alianzas'), route: '/miami/partnerships' },
          { label: t('Neighborhoods', 'Barrios'), route: '/miami/neighborhoods' },
        ]},
      ],
    },
    { id: 'about', label: t('About', 'Nosotros'),
      mega: [
        { h: t('Atlantis', 'Atlantis'), items: [
          { label: t('About AU', 'Sobre AU'), route: '/about' },
          { label: t('Leadership', 'Liderazgo'), route: '/about/leadership' },
          { label: t('Outcomes', 'Resultados'), route: '/about/outcomes' },
          { label: 'Blog', route: '/blog' },
        ]},
      ],
    },
  ];

  return (
    <header style={hdr.wrap} onMouseLeave={() => setOpen(null)}>
      {/* Utility bar */}
      <div style={hdr.utility}>
        <div style={hdr.utilLeft}>
          <a href="https://onlinecampus.atlantisuniversity.edu/" target="_blank" rel="noopener noreferrer" style={{ ...hdr.utilLink, display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: '#fff' }}>
            <span aria-hidden="true" style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#3ec28f' }} />
            {t('Online Campus', 'Campus Online')}
            <span aria-hidden="true" style={{ fontSize: 10 }}>↗</span>
          </a>
          <span style={hdr.utilSep}>·</span>
          <a href="#" onClick={(e)=>{e.preventDefault();go('/international');}} style={hdr.utilLink}>{t('International students', 'Estudiantes internacionales')}</a>
          <span style={hdr.utilSep}>·</span>
          <a href="#" onClick={(e)=>{e.preventDefault();go('/about');}} style={hdr.utilLink}>{t('Student portal', 'Portal del estudiante')}</a>
          <span style={hdr.utilSep}>·</span>
          <a href="#" style={hdr.utilLink}>{t('Request info', 'Solicita información')}</a>
        </div>
        <div style={hdr.utilLeft}>
          <button onClick={()=>setLang(lang==='en'?'es':'en')} style={hdr.langToggle} aria-label="Toggle language">
            <span style={{ fontWeight: lang==='en'?700:400, color: lang==='en'?'#fff':'#8a8a8a' }}>EN</span>
            <span style={{ color: '#5a5659' }}>/</span>
            <span style={{ fontWeight: lang==='es'?700:400, color: lang==='es'?'#fff':'#8a8a8a' }}>ES</span>
          </button>
          <a href="#" onClick={(e)=>{e.preventDefault();go('/admissions');}} style={hdr.utilApply}>{t('Apply now', 'Postula ya')}</a>
        </div>
      </div>

      {/* Main row */}
      <div style={hdr.row}>
        <a href="#" onClick={(e)=>{e.preventDefault();go('/');}} style={hdr.brand}>
          <img src="assets/logo_horizontal.webp" alt="Atlantis University" style={{ height: 30 }} />
        </a>
        <nav style={hdr.nav}>
          {NAV.map((it) => (
            <div key={it.id} style={{ position: 'relative' }} onMouseEnter={() => setOpen(it.id)}>
              <a href="#" onClick={(e)=>{e.preventDefault();}} style={{ ...hdr.navLink, color: open===it.id?'#ea1c24':'#231f20', borderBottomColor: open===it.id?'#ea1c24':'transparent' }}>
                {it.label}
                <svg width="9" height="6" viewBox="0 0 9 6" style={{ marginLeft: 6, opacity: 0.6 }}><path d="M1 1l3.5 4L8 1" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
              </a>
            </div>
          ))}
          <a href="#" onClick={(e)=>{e.preventDefault();go('/blog');}} style={hdr.navLink}>Blog</a>
        </nav>
        <div style={hdr.actions}>
          <button onClick={()=>{ setSearchOpen(!searchOpen); setOpen(null); setTimeout(()=>{ const el = document.getElementById('au-search-input'); if (el) el.focus(); }, 60); }} style={hdr.searchBtn} aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          </button>
          <button style={hdr.cta} onClick={()=>go('/admissions')}>{t('Apply now', 'Postula')} →</button>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div style={hdr.searchPanel} onMouseLeave={()=>{}}>
          <div style={{ ...hdr.row, paddingTop: 24, paddingBottom: 24, alignItems: 'center', gap: 18 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5a5659" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
            <input
              id="au-search-input"
              type="text"
              value={query}
              onChange={(e)=>setQuery(e.target.value)}
              onKeyDown={(e)=>{ if (e.key === 'Escape') { setSearchOpen(false); setQuery(''); } if (e.key === 'Enter' && results[0]) { go(results[0].route); setSearchOpen(false); setQuery(''); } }}
              placeholder={t('Search programs, schools, pages…','Busca programas, escuelas, páginas…')}
              style={hdr.searchInput}
            />
            <button onClick={()=>{ setSearchOpen(false); setQuery(''); }} style={hdr.searchClose} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          {query.trim() && (
            <div style={hdr.searchResults}>
              <div style={{ ...hdr.row, paddingTop: 0, paddingBottom: 28, display: 'block' }}>
                {results.length === 0 ? (
                  <div style={{ color: '#8a8a8a', fontSize: 14, padding: '14px 0' }}>{t('No results for','Sin resultados para')} "{query}"</div>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {results.map((r, i) => (
                      <li key={i}>
                        <a href="#" onClick={(e)=>{ e.preventDefault(); go(r.route); setSearchOpen(false); setQuery(''); }} style={hdr.searchResult}>
                          <span style={hdr.searchResultLabel}>{r.label}</span>
                          <span style={hdr.searchResultKind}>{r.kind}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
          {!query.trim() && (
            <div style={hdr.searchResults}>
              <div style={{ ...hdr.row, paddingTop: 0, paddingBottom: 28, display: 'block' }}>
                <div style={hdr.searchSuggestHead}>{t('Popular searches','Búsquedas populares')}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {[t('STEM MBA','STEM MBA'), t('Cybersecurity','Ciberseguridad'), t('Tuition','Matrícula'), t('Visa guide','Guía de visa'), t('Apply','Postular')].map((s, i) => (
                    <button key={i} onClick={()=>setQuery(s)} style={hdr.searchChip}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mega menu */}
      {open && (() => {
        const item = NAV.find(n => n.id === open);
        if (!item || !item.mega) return null;
        return (
          <div style={hdr.mega} onMouseEnter={()=>setOpen(open)} onMouseLeave={()=>setOpen(null)}>
            <div style={{ ...hdr.row, paddingTop: 28, paddingBottom: 28, alignItems: 'flex-start' }}>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${item.mega.length}, 1fr)`, gap: 48, flex: 1 }}>
                {item.mega.map((col, i) => (
                  <div key={i}>
                    <div style={hdr.megaHead}>{col.h}</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {col.items.map((l, j) => (
                        <li key={j} style={{ marginBottom: 8 }}>
                          <a href="#" onClick={(e)=>{e.preventDefault();go(l.route);setOpen(null);}} style={{ ...hdr.megaLink, color: l.color || '#231f20' }}>
                            {l.color && <span style={{ display:'inline-block', width: 8, height: 8, background: l.color, marginRight: 10, verticalAlign: 'middle' }} />}
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}
    </header>
  );
}

const hdr = {
  wrap: { fontFamily: "'Open Sans', sans-serif", background: '#fff', borderBottom: '1px solid #ececec', position: 'sticky', top: 0, zIndex: 100 },
  utility: { background: '#231f20', color: '#d9d9d9', display: 'flex', justifyContent: 'space-between', padding: '8px 40px', fontSize: 12 },
  utilLeft: { display: 'flex', alignItems: 'center', gap: 14 },
  utilLink: { color: '#d9d9d9', textDecoration: 'none' },
  utilSep: { color: '#5a5659' },
  utilApply: { color: '#ea1c24', textDecoration: 'none', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em' },
  langToggle: { background: 'transparent', border: '1px solid #5a5659', borderRadius: 999, padding: '3px 10px', display: 'inline-flex', gap: 6, color: '#fff', cursor: 'pointer', fontSize: 11, letterSpacing: '.05em' },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 40px', maxWidth: 1280, margin: '0 auto', gap: 20 },
  brand: { display: 'flex', alignItems: 'center', flexShrink: 0 },
  nav: { display: 'flex', gap: 30, alignItems: 'center', flex: 1, justifyContent: 'center' },
  navLink: { fontFamily: "'Open Sans', sans-serif", fontWeight: 600, fontSize: 15, color: '#231f20', textDecoration: 'none', padding: '10px 0', borderBottom: '2px solid transparent', transition: 'color 160ms, border-color 160ms', cursor: 'pointer', display: 'inline-flex', alignItems: 'center' },
  actions: { display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 },
  searchBtn: { background: 'transparent', border: 0, padding: 8, cursor: 'pointer', color: '#231f20', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 999, transition: 'background 160ms' },
  cta: { fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: '.06em', textTransform: 'uppercase', padding: '12px 22px', background: '#ea1c24', color: '#fff', border: 0, borderRadius: 4, cursor: 'pointer' },
  mega: { position: 'absolute', left: 0, right: 0, top: '100%', background: '#fff', borderBottom: '4px solid #ea1c24', boxShadow: '0 18px 40px rgba(35,31,32,.10)' },
  megaHead: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 13, letterSpacing: '.08em', color: '#ea1c24', marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid #ececec' },
  megaLink: { fontSize: 14, textDecoration: 'none', display: 'inline-block', padding: '2px 0' },
  searchPanel: { position: 'absolute', left: 0, right: 0, top: '100%', background: '#fff', borderBottom: '1px solid #ececec', boxShadow: '0 18px 40px rgba(35,31,32,.10)' },
  searchInput: { flex: 1, border: 0, outline: 0, fontSize: 22, fontFamily: "'Open Sans', sans-serif", padding: '8px 0', color: '#231f20', background: 'transparent' },
  searchClose: { background: 'transparent', border: 0, padding: 8, cursor: 'pointer', color: '#5a5659', flexShrink: 0 },
  searchResults: { borderTop: '1px solid #ececec', maxHeight: '60vh', overflowY: 'auto' },
  searchResult: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', textDecoration: 'none', color: '#231f20', borderBottom: '1px solid #f0f0f0', gap: 16 },
  searchResultLabel: { fontSize: 16, fontWeight: 600 },
  searchResultKind: { fontSize: 11, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 },
  searchSuggestHead: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 12, letterSpacing: '.08em', color: '#8a8a8a', marginBottom: 14 },
  searchChip: { background: '#f5f4f3', border: '1px solid #ececec', borderRadius: 999, padding: '8px 14px', fontSize: 13, color: '#231f20', cursor: 'pointer', fontFamily: "'Open Sans', sans-serif" },
};

// ---------- Footer ----------
function Footer({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;

  const popular = [
    { label: t('Programs','Programas'), route: '/programs' },
    { label: t('Admissions','Admisiones'), route: '/admissions' },
    { label: t('Financial Aid','Ayuda financiera'), route: '/financial-aid' },
    { label: t('Tuition','Matrícula'), route: '/tuition' },
    { label: t('International Students','Estudiantes Internacionales'), route: '/international' },
    { label: t('Apply Now','Postula Ya'), route: '/admissions' },
  ];
  const resources = [
    { label: t('About AU','Sobre AU'), route: '/about' },
    { label: t('Leadership','Liderazgo'), route: '/about/leadership' },
    { label: t('Outcomes','Resultados'), route: '/about/outcomes' },
    { label: 'Blog', route: '/blog' },
    { label: t('Campus Life','Vida Estudiantil'), route: '/campus-life' },
    { label: 'Miami', route: '/miami/why-miami' },
  ];
  const secondary = [
    { label: t('Current Students','Estudiantes Actuales'), route: '/about' },
    { label: t('Alumni','Egresados'), route: '/about/outcomes' },
    { label: t('Athletics','Atletismo'), route: '/campus-life/athletics' },
    { label: t('Events','Eventos'), route: '/campus-life/events' },
    { label: t('Library','Biblioteca'), route: '/campus-life' },
    { label: t('AU News','AU Noticias'), route: '/blog' },
    { label: t('Faculty','Docentes'), route: '/about/leadership' },
    { label: t('Partnerships','Alianzas'), route: '/miami/partnerships' },
  ];

  const Social = ({ d }) => (
    <a href="#" onClick={(e)=>e.preventDefault()} style={ftr.social}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{d}</svg>
    </a>
  );

  return (
    <footer style={ftr.wrap}>
      <div style={ftr.bg} aria-hidden />
      <div style={ftr.inner}>
        {/* Top: 3-col grid */}
        <div style={ftr.top}>
          {/* Brand column */}
          <div style={ftr.brandCol}>
            <img src="assets/logo_white.webp" alt="Atlantis University" style={ftr.brandLogo} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 28, alignItems: 'flex-start' }}>
              <a href="#" style={ftr.pillBtn} onClick={(e)=>e.preventDefault()}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
                +1 (305) 351-0000
              </a>
              <a href="#" style={ftr.pillBtnOutline} onClick={(e)=>e.preventDefault()}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
                {t('Live Chat','Chat en Vivo')}
              </a>
            </div>
            <div style={ftr.address}>
              2400 NW 28th St &nbsp;·&nbsp; Miami, FL 33142
            </div>
            <div style={ftr.copyrightSmall}>
              Atlantis University © 2026 {t('All Rights Reserved','Todos los derechos reservados')}
            </div>
          </div>

          {/* Two link columns */}
          <div style={ftr.linkGroups}>
            <div>
              <div style={ftr.colHead}>{t('Popular','Popular')}</div>
              <ul style={ftr.list}>
                {popular.map((l, i) => (
                  <li key={i} style={ftr.li}>
                    <a style={ftr.link} href="#" onClick={(e)=>{e.preventDefault();go(l.route);}}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={ftr.colHead}>{t('Resources','Recursos')}</div>
              <ul style={ftr.list}>
                {resources.map((l, i) => (
                  <li key={i} style={ftr.li}>
                    <a style={ftr.link} href="#" onClick={(e)=>{e.preventDefault();go(l.route);}}>{l.label}</a>
                  </li>
                ))}
                <li style={ftr.li}><a style={ftr.link} href="#" onClick={(e)=>e.preventDefault()}>{t('Privacy Policy','Política de Privacidad')}</a></li>
                <li style={ftr.li}><a style={ftr.link} href="#" onClick={(e)=>e.preventDefault()}>{t('Cost of Attendance','Costo de Asistencia')}</a></li>
              </ul>
            </div>
          </div>

          {/* Find Your Purpose-style block */}
          <div style={ftr.purposeCol}>
            <div style={ftr.purposeWord}>FIND<br/>YOUR<br/>FUTURE.</div>
            <div style={ftr.videoCard}>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: `linear-gradient(180deg, rgba(35,31,32,.2), rgba(35,31,32,.6)), url("${(window.AU_PHOTOS && window.AU_PHOTOS['grad-auditorium']) || ''}")`,
                backgroundSize: 'cover', backgroundPosition: 'center 40%',
              }} />
              <div style={ftr.playBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#ea1c24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
            <div style={ftr.socialRow}>
              <Social d={<path d="M9 8h-3v4h3v12h5V12h3.6l.4-4h-4V6.3c0-.9.2-1.3 1.1-1.3H18V0h-3.8C10.6 0 9 1.6 9 4.7V8z"/>} />
              <Social d={<path d="M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.5l-5.9-7.7-6.7 7.7H.2l8.6-9.9L0 1.2h7.7l5.3 7zm-1.3 19.4h2L6.5 3.3h-2.2l13.3 17.3z"/>} />
              <Social d={<path d="M19 0H5C2.2 0 0 2.2 0 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5V5c0-2.8-2.2-5-5-5zM8 19H5V8h3v11zM6.5 6.7c-1 0-1.7-.8-1.7-1.7s.8-1.7 1.7-1.7 1.7.8 1.7 1.7-.7 1.7-1.7 1.7zM20 19h-3v-5.6c0-1.4-.5-2.3-1.7-2.3-1 0-1.5.6-1.7 1.3-.1.2-.1.6-.1.9V19h-3V8h3v1.3c.4-.6 1.1-1.5 2.7-1.5 2 0 3.5 1.3 3.5 4.1V19z"/>} />
              <Social d={<path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1zm0-2.2C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4S.9 3.3.6 4.1C.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.2.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 2.9.6 1.3.1 1.7.1 5 .1s3.7 0 4.9-.1c1.3-.1 2.2-.3 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-2.9.1-1.3.1-1.7.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.2-.6-2.9-.3-.8-.7-1.5-1.4-2.2C21.5 1.3 20.8.9 20 .6c-.8-.3-1.7-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2-2.8-6.2-6.2-6.2zm0 10.2c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4c.8 0 1.4-.6 1.4-1.4 0-.7-.6-1.4-1.4-1.4z"/>} />
              <Social d={<path d="M23.5 6.2c-.3-1-1.1-1.8-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5c-1 .3-1.8 1.1-2.1 2.1C0 8 0 12 0 12s0 4 .5 5.8c.3 1 1.1 1.8 2.1 2.1 1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5c1-.3 1.8-1.1 2.1-2.1.5-1.8.5-5.8.5-5.8s0-4-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>} />
            </div>
          </div>
        </div>

        {/* Secondary horizontal links */}
        <div style={ftr.secondaryRow}>
          {secondary.map((l, i) => (
            <React.Fragment key={i}>
              <a style={ftr.secondaryLink} href="#" onClick={(e)=>{e.preventDefault();go(l.route);}}>{l.label}</a>
              {i < secondary.length - 1 && <span style={ftr.secondarySep}>|</span>}
            </React.Fragment>
          ))}
        </div>

        {/* Legal block */}
        <div style={ftr.legalBlock}>
          <p style={ftr.legalPara}>
            <strong style={{ color: '#fff' }}>{t('Statement of Non-Discrimination:','Declaración de No Discriminación:')}</strong> {t('Atlantis University, while reserving its lawful rights where appropriate to take actions designed to ensure and promote its mission and heritage, prohibits unlawful discrimination, including any form of harassment and/or retaliation, on the basis of age, disability, national origin, race, color, religion, sex, pregnancy, veteran status or any other classification protected by applicable law in its employment, admissions policies, educational programs or activities. The University seeks to extend the highest standards of academic integrity within a context that celebrates and extends the spiritual and ethical ideals of our community.','Atlantis University, reservándose sus derechos legales cuando corresponda para tomar acciones destinadas a asegurar y promover su misión y herencia, prohíbe la discriminación ilegal, incluida cualquier forma de acoso o represalia, por motivos de edad, discapacidad, origen nacional, raza, color, religión, sexo, embarazo, estatus de veterano o cualquier otra clasificación protegida por la ley aplicable en sus políticas de empleo, admisiones, programas educativos o actividades.')}
          </p>
          <p style={ftr.legalPara}>
            <strong style={{ color: '#fff' }}>{t('Privacy / Cookie Disclaimer:','Aviso de Privacidad / Cookies:')}</strong> {t('Our site uses cookies to personalize content, to provide social media features and ads, and to analyze site traffic. We share information about your use of this site with our social media, advertising and analytics teams who may combine it with other information that you\'ve provided to them. By continuing to navigate this site you are consenting to the collection of information via our use of cookies.','Nuestro sitio usa cookies para personalizar contenido, ofrecer funciones de redes sociales y anuncios, y analizar el tráfico del sitio. Compartimos información sobre su uso del sitio con nuestros equipos de redes sociales, publicidad y analítica. Al continuar navegando, usted consiente la recolección de información mediante el uso de cookies.')} <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: '#ea1c24', textDecoration: 'underline' }}>{t('Privacy Policy','Política de Privacidad')}</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
const ftr = {
  wrap: { position: 'relative', background: '#1a1718', color: '#b8b4b6', fontFamily: "'Open Sans', sans-serif", marginTop: 'auto', overflow: 'hidden' },
  bg: { position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 20% 0%, rgba(234,28,36,.10) 0%, transparent 55%), radial-gradient(ellipse at 90% 30%, rgba(234,28,36,.06) 0%, transparent 50%)', pointerEvents: 'none' },
  inner: { position: 'relative', maxWidth: 1280, margin: '0 auto', padding: '70px 40px 30px' },
  top: { display: 'grid', gridTemplateColumns: '1.1fr 1.4fr 1.2fr', gap: 50, alignItems: 'flex-start' },
  brandCol: { display: 'flex', flexDirection: 'column' },
  bigWordmark: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'italic', textTransform: 'uppercase', fontSize: 44, lineHeight: 0.95, color: '#fff', letterSpacing: '.01em' },
  brandLogo: { width: 280, height: 'auto', display: 'block', marginBottom: 4 },
  pillBtn: { display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: '#231f20', padding: '11px 22px', borderRadius: 999, textDecoration: 'none', fontSize: 14, fontWeight: 700, fontFamily: "'Open Sans', sans-serif" },
  pillBtnOutline: { display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', color: '#fff', padding: '10px 22px', borderRadius: 999, textDecoration: 'none', fontSize: 14, fontWeight: 700, border: '1.5px solid #fff', fontFamily: "'Open Sans', sans-serif" },
  address: { fontSize: 13, color: '#8a8589', marginTop: 24, lineHeight: 1.7 },
  copyrightSmall: { fontSize: 12, color: '#6e696c', marginTop: 14 },
  linkGroups: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, paddingTop: 6 },
  colHead: { fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 18 },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  li: { marginBottom: 12 },
  link: { color: '#b8b4b6', textDecoration: 'underline', textDecorationColor: 'rgba(184,180,182,.3)', fontSize: 14, transition: 'color 160ms' },
  purposeCol: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 22 },
  purposeWord: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'italic', textTransform: 'uppercase', fontSize: 56, lineHeight: 0.95, color: '#fff', textAlign: 'right', letterSpacing: '.005em' },
  videoCard: { position: 'relative', width: '100%', aspectRatio: '16/10', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(255,255,255,.1)' },
  playBtn: { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 54, height: 54, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(0,0,0,.4)' },
  socialRow: { display: 'flex', gap: 10 },
  social: { width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.15)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none', transition: 'background 160ms' },
  secondaryRow: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 14, padding: '34px 0', marginTop: 50, borderTop: '1px solid #2d2829' },
  secondaryLink: { color: '#b8b4b6', textDecoration: 'underline', textDecorationColor: 'rgba(184,180,182,.3)', fontSize: 13 },
  secondarySep: { color: '#3d3a3b', fontSize: 12 },
  legalBlock: { borderTop: '1px solid #2d2829', paddingTop: 28, marginTop: 0 },
  legalPara: { fontSize: 11, color: '#8a8589', lineHeight: 1.65, marginBottom: 18, maxWidth: '100%' },
};

// ---------- Breadcrumbs ----------
function Crumbs({ trail, go, onDark = false }) {
  const darkStyle = onDark ? { color: 'rgba(255,255,255,.85)' } : undefined;
  const sepStyle = onDark ? { color: 'rgba(255,255,255,.5)' } : undefined;
  const linkStyle = onDark ? { color: 'rgba(255,255,255,.95)', textDecorationColor: 'rgba(255,255,255,.4)' } : undefined;
  return (
    <div className="au-crumbs" style={darkStyle}>
      {trail.map((t, i) => (
        <span key={i}>
          {i > 0 && <span className="sep" style={sepStyle}>/</span>}
          {t.route ? <a href="#" style={linkStyle} onClick={(e)=>{e.preventDefault();go(t.route);}}>{t.label}</a> : t.label}
        </span>
      ))}
    </div>
  );
}

// ---------- Page Hero ----------
function PageHero({ eyebrow, title, lede, dark = false, accent, children, trail, go, src, srcPos = 'center 30%' }) {
  const useImage = !!src;
  const baseStyle = accent ? { background: accent, color: '#fff' } : undefined;
  const imageStyle = useImage ? {
    backgroundImage: `linear-gradient(90deg, rgba(35,31,32,.88) 0%, rgba(35,31,32,.55) 60%, rgba(35,31,32,.25) 100%), url("${(window.AU_PHOTOS && window.AU_PHOTOS[src]) || src}")`,
    backgroundSize: 'cover',
    backgroundPosition: srcPos,
    color: '#fff',
  } : null;
  return (
    <section className={(useImage || dark) ? 'au-page-hero-dark' : 'au-page-hero'} style={imageStyle || baseStyle}>
      <div className="au-container">
        {trail && <Crumbs trail={trail} go={go} />}
        {eyebrow && <div className="au-eyebrow" style={(useImage || accent) ? { color: '#fff', opacity: 0.9 } : undefined}>{eyebrow}</div>}
        <h1 className="au-h1" style={(useImage || accent) ? { color: '#fff', marginTop: 8 } : { marginTop: 8 }}>{title}</h1>
        <hr className="au-rule" style={(useImage || dark || accent) ? { background: '#fff' } : undefined} />
        {lede && <p className="au-lede" style={{ marginTop: 0, marginBottom: 0, color: (useImage || dark || accent) ? '#f0f0f0' : '#5a5659' }}>{lede}</p>}
        {children}
      </div>
    </section>
  );
}

// ---------- Red interstitial CTA ----------
function RedCTA({ headline, sub, cta, onClick, lang, quote = true }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const headlineText = headline || t('We are determined to build a community of Atlanteans.', 'Estamos decididos a construir una comunidad de Atlantes.');
  const subText = sub || t('Where human values and high-level technology converge at the service of knowledge.', 'Donde los valores humanos y la tecnología de alto nivel convergen al servicio del conocimiento.');
  return (
    <section style={rcta.wrap}>
      <div style={rcta.glow1} aria-hidden />
      <div style={rcta.glow2} aria-hidden />
      <div style={rcta.diagonal} aria-hidden />
      <div className="au-container" style={rcta.inner}>
        <div style={rcta.left}>
          <div style={rcta.markRow}>
            <span style={rcta.markBar} />
            <span style={rcta.eyebrow}>{t('Join Atlantis','Únete a Atlantis')}</span>
          </div>
          <h2 style={rcta.headline}>
            {quote && <span style={rcta.quote}>“</span>}
            {headlineText}
            {quote && <span style={rcta.quote}>”</span>}
          </h2>
          <p style={rcta.sub}>{subText}</p>
        </div>
        <div style={rcta.right}>
          <button style={rcta.btn} onClick={onClick}
            onMouseEnter={(e)=>{e.currentTarget.style.background='#231f20';e.currentTarget.style.color='#fff';e.currentTarget.style.transform='translateY(-2px)';}}
            onMouseLeave={(e)=>{e.currentTarget.style.background='#fff';e.currentTarget.style.color='#ea1c24';e.currentTarget.style.transform='translateY(0)';}}
          >
            <span>{cta || t('Start your application', 'Comienza tu postulación')}</span>
            <span style={rcta.btnArrow}>→</span>
          </button>
          <div style={rcta.assurance}>
            <span>{t('No application fee','Sin costo de postulación')}</span>
            <span style={rcta.dot}>•</span>
            <span>{t('Reply in 48 hours','Respuesta en 48 horas')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
const rcta = {
  wrap: { position: 'relative', background: '#ea1c24', color: '#fff', padding: '90px 0', overflow: 'hidden' },
  glow1: { position: 'absolute', top: -200, right: -200, width: 600, height: 600, background: 'radial-gradient(circle, rgba(255,255,255,.12) 0%, transparent 60%)', pointerEvents: 'none' },
  glow2: { position: 'absolute', bottom: -250, left: -100, width: 500, height: 500, background: 'radial-gradient(circle, rgba(0,0,0,.18) 0%, transparent 60%)', pointerEvents: 'none' },
  diagonal: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '40%', background: 'linear-gradient(115deg, transparent 50%, rgba(255,255,255,.04) 50%, rgba(255,255,255,.04) 52%, transparent 52%, transparent 60%, rgba(255,255,255,.03) 60%, rgba(255,255,255,.03) 61%, transparent 61%)', pointerEvents: 'none' },
  inner: { position: 'relative', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 60, alignItems: 'center' },
  left: { maxWidth: 720 },
  markRow: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 },
  markBar: { display: 'inline-block', width: 48, height: 3, background: '#fff' },
  eyebrow: { fontFamily: "'Open Sans', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase', color: '#fff', opacity: 0.9 },
  headline: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(36px, 4.6vw, 60px)', lineHeight: 0.98, letterSpacing: '.005em', color: '#fff', margin: 0 },
  quote: { display: 'inline-block', opacity: 0.85, padding: '0 .04em' },
  sub: { fontFamily: "'Open Sans', sans-serif", marginTop: 22, fontSize: 18, lineHeight: 1.55, color: '#fff', opacity: 0.94, maxWidth: 560 },
  right: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 },
  btn: { display: 'inline-flex', alignItems: 'center', gap: 14, background: '#fff', color: '#ea1c24', border: 0, padding: '20px 30px', fontFamily: "'Open Sans', sans-serif", fontWeight: 800, fontSize: 14, letterSpacing: '.12em', textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 14px 36px rgba(0,0,0,.22)', transition: 'all 200ms ease' },
  btnArrow: { fontSize: 18, transition: 'transform 200ms' },
  assurance: { display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: '#fff', opacity: 0.85 },
  dot: { opacity: 0.6 },
};

// ---------- Stat block ----------
function Stat({ num, label }) {
  return (
    <div>
      <div className="au-stat-num">{num}</div>
      <div className="au-stat-label">{label}</div>
    </div>
  );
}

window.AU = { Header, Footer, Photo, Crumbs, PageHero, RedCTA, Stat };
