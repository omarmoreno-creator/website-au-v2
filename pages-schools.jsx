// pages-schools.jsx — Schools index (P4) and 6 individual school pages

function SchoolsIndex({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo } = window.AU;
  const { SCHOOLS } = window.AU_DATA;
  return (
    <div data-screen-label="Schools">
      <window.AU.PageHero src="grad-seated" srcPos="center 30%"
        eyebrow={t('Our Schools', 'Nuestras Escuelas')}
        title={t('Six schools. One Atlantis.', 'Seis escuelas. Un Atlantis.')}
        lede={t('Each school owns a vertical and an accent color. The brand stays red — what you study makes the difference.', 'Cada escuela tiene su vertical y color. La marca sigue siendo roja — lo que estudias hace la diferencia.')}
        trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('Schools','Escuelas')}]} go={go}
      />
      <section className="au-section">
        <div className="au-container">
          <div style={{ display: 'grid', gap: 24 }}>
            {SCHOOLS.map((s, i) => (
              <a key={s.id} href="#" onClick={(e)=>{e.preventDefault();go('/schools/'+s.id);}}
                 style={{ display: 'grid', gridTemplateColumns: '320px 1fr auto', gap: 32, alignItems: 'center', textDecoration: 'none', color: '#231f20', padding: 24, border: '1px solid #ececec', borderLeft: `6px solid ${s.color}`, borderRadius: 4, background: '#fff', transition: 'transform 200ms, box-shadow 200ms' }}
                 onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 18px 40px rgba(35,31,32,.10)';}}
                 onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none';}}>
                <Photo h={180} src={window.AU_SCHOOL_PHOTO[s.id]} pos="center 30%" />
                <div>
                  <div className="au-eyebrow" style={{ color: s.color }}>{t('School of', 'Escuela de')}</div>
                  <h3 className="au-h3" style={{ fontSize: 32, marginTop: 6 }}>{lang==='es'?s.name_es:s.name}</h3>
                  <p style={{ fontSize: 15, color: '#5a5659', marginTop: 10, marginBottom: 0 }}>{lang==='es'?s.tagline_es:s.tagline}</p>
                </div>
                <div style={{ color: s.color, fontWeight: 700, fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase' }}>{t('Explore →','Explora →')}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function SchoolPage({ id, go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo, RedCTA, Stat } = window.AU;
  const { SCHOOLS, PROGRAMS, FACULTY } = window.AU_DATA;
  const s = SCHOOLS.find(x => x.id === id) || SCHOOLS[0];
  const programs = PROGRAMS.filter(p => p.school === id);
  const faculty = FACULTY.find(f => f.school === id);

  const SCHOOL_COPY = {
    'business': {
      story: t('AU\'s School of Business prepares founders, operators, and finance professionals for the most active business corridor in the southeast.', 'La Escuela de Negocios prepara fundadores, operadores y profesionales financieros para el corredor de negocios más activo del sureste.'),
      stats: [['96%', t('Career placement','Inserción')], ['$72k', t('Median starting salary','Salario inicial')], ['18mo', t('STEM MBA','MBA STEM')]],
    },
    'health-nursing': {
      story: t('Two miles from three major hospital systems. Our nursing and health management programs are clinic-ready from week one.', 'A dos millas de tres grandes sistemas hospitalarios. Nuestros programas están listos para la clínica desde la primera semana.'),
      stats: [['98%', t('NCLEX pass rate','Aprobación NCLEX')], ['3', t('Hospital partners','Socios hospitalarios')], ['100%', t('Clinical placement','Colocación clínica')]],
    },
    'ai-engineering': {
      story: t('Cybersecurity, AI, IT, and computer engineering — the four programs that define the next decade of work, taught by people building it.', 'Ciberseguridad, IA, TI e ingeniería computacional — los cuatro programas que definen la próxima década, enseñados por quienes la construyen.'),
      stats: [['12+', t('Industry certs','Certificaciones')], ['94%', t('Job placement','Empleo')], ['4', t('Capstone partners','Socios capstone')]],
    },
    'education': {
      story: t('Florida-aligned licensure, Miami-Dade practicum, and a faculty that teaches teachers like teaching matters.', 'Licencia alineada a Florida, práctica en Miami-Dade y docentes que enseñan a docentes como debe ser.'),
      stats: [['100%', t('Florida-aligned','Alineado a FL')], ['18mo', t('To licensure','A licencia')], ['MDCPS', t('Practicum partner','Socio de práctica')]],
    },
    'continuing-ed': {
      story: t('Short-form, certificate-track, and corporate-cohort programs — for people upskilling around a job that doesn\'t pause.', 'Programas cortos, certificados y cohortes corporativas — para quienes se actualizan sin pausar el trabajo.'),
      stats: [['9mo', t('Avg. certificate','Certificado promedio')], ['24/7', t('Online access','Acceso en línea')], ['18+', t('Cert tracks','Pistas de certificado')]],
    },
    'language-institute': {
      story: t('English, Spanish, Portuguese, and academic prep. Bilingual isn\'t a skill we add on — it\'s how we think.', 'Inglés, español, portugués y preparación académica. Bilingüe no es algo que añadimos — así pensamos.'),
      stats: [['4', t('Languages','Idiomas')], ['12mo', t('Avg. fluency program','Programa de fluidez')], ['ESL', t('Pathway to degrees','Camino a títulos')]],
    },
  };
  const copy = SCHOOL_COPY[id] || SCHOOL_COPY['business'];

  return (
    <div data-screen-label={'School: '+s.name}>
      {/* Image hero with school-color overlay */}
      {(() => {
        const photoKey = (window.AU_SCHOOL_PHOTO && window.AU_SCHOOL_PHOTO[s.id]) || 'student-skyline';
        const photoUrl = (window.AU_PHOTOS && window.AU_PHOTOS[photoKey]) || '';
        const c = s.color;
        return (
      <section style={{ position: 'relative', overflow: 'hidden', color: '#fff', padding: '110px 0 120px', background: '#231f20' }}>
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("${photoUrl}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          filter: 'grayscale(.2)',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(100deg, ${c} 0%, ${c}E6 40%, ${c}A0 65%, ${c}55 100%)`,
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(35,31,32,0) 65%, rgba(35,31,32,.4) 100%)',
        }} />
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, right: '-10%', width: '55%', height: '100%',
          background: 'linear-gradient(115deg, transparent 0%, transparent 45%, rgba(255,255,255,.06) 45%, rgba(255,255,255,.06) 47%, transparent 47%)',
        }} />
        <div className="au-container" style={{ position: 'relative', zIndex: 2 }}>
          <window.AU.Crumbs trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('Schools','Escuelas'), route: '/schools'}, {label: lang==='es'?s.name_es:s.name}]} go={go} onDark />
          <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', opacity: .9, marginTop: 12 }}>{t('School of', 'Escuela de')}</div>
          <h1 style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(56px, 9vw, 112px)', lineHeight: 0.96, margin: '8px 0 18px', letterSpacing: '-0.005em', textShadow: '0 2px 30px rgba(0,0,0,.15)' }}>{lang==='es'?s.name_es:s.name}</h1>
          <hr style={{ height: 4, width: 80, background: '#fff', border: 0, margin: '0 0 22px' }} />
          <p style={{ fontSize: 22, maxWidth: 720, margin: 0, lineHeight: 1.4 }}>{lang==='es'?s.tagline_es:s.tagline}</p>
        </div>
      </section>
        );
      })()}

      {/* Story + stats */}
      <section className="au-section">
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 60, alignItems: 'start' }}>
          <div>
            <div className="au-eyebrow" style={{ color: s.color }}>{t('What we do', 'Lo que hacemos')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Career-first. Industry-built. Personal.', 'Carrera primero. Construido con la industria. Personal.')}</h2>
            <hr className="au-rule" style={{ background: s.color }} />
            <p className="au-lede" style={{ marginTop: 0 }}>{copy.story}</p>
          </div>
          <div style={{ background: '#f5f5f5', padding: 32, borderTop: `4px solid ${s.color}` }}>
            <div className="au-eyebrow" style={{ color: s.color }}>{t('By the numbers','En cifras')}</div>
            <div style={{ display: 'grid', gap: 20, marginTop: 16 }}>
              {copy.stats.map(([n, l], i) => (
                <div key={i}>
                  <div style={{ fontFamily: 'Oswald', fontWeight: 700, fontSize: 56, color: s.color, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: '#5a5659', fontWeight: 700, marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      {programs.length > 0 && (
        <section style={{ background: '#f5f5f5' }} className="au-section">
          <div className="au-container">
            <div className="au-eyebrow" style={{ color: s.color }}>{t('Programs','Programas')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Choose your path.', 'Elige tu camino.')}</h2>
            <hr className="au-rule" style={{ background: s.color }} />
            <div className="au-grid-3" style={{ marginTop: 16 }}>
              {programs.map(p => (
                <a key={p.slug} href="#" onClick={(e)=>{e.preventDefault();go('/programs/'+p.slug);}} className="au-card" style={{ borderTop: `4px solid ${s.color}`, color: '#231f20', textDecoration: 'none', display: 'block' }}>
                  <div className="au-eyebrow" style={{ color: s.color }}>{p.level}</div>
                  <h3 className="au-h3" style={{ fontSize: 22, marginTop: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: '#5a5659', marginTop: 10, lineHeight: 1.5 }}>{p.blurb}</p>
                  <div style={{ display: 'flex', gap: 14, marginTop: 16, fontSize: 12, color: '#8a8a8a', letterSpacing: '.04em', textTransform: 'uppercase', fontWeight: 700 }}>
                    <span>{p.length}</span>·<span>{p.modality}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Faculty */}
      {faculty && (
        <section className="au-section">
          <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 60, alignItems: 'center' }}>
            <Photo h={420} src={window.AU_SCHOOL_PHOTO[s.id]} bw pos="center 25%" label={faculty.name} />
            <div>
              <div className="au-eyebrow" style={{ color: s.color }}>{t('Meet the chair','Conoce al líder')}</div>
              <h2 className="au-h2" style={{ marginTop: 8, fontSize: 38 }}>{faculty.name}</h2>
              <hr className="au-rule" style={{ background: s.color }} />
              <div className="au-meta">{faculty.role}</div>
              <p style={{ fontSize: 20, lineHeight: 1.5, color: '#231f20', fontStyle: 'italic', marginTop: 18 }}>"{faculty.quote}"</p>
            </div>
          </div>
        </section>
      )}

      <RedCTA headline={t('Ready to be a non-conformist?', '¿Listo para ser un inconformista?')} sub={t('Apply in 3 minutes. An advisor reaches out within one business day.','Postula en 3 minutos. Un asesor te contactará en un día hábil.')} onClick={() => go('/admissions')} lang={lang} />
    </div>
  );
}

window.SchoolsIndex = SchoolsIndex;
window.SchoolPageNew = SchoolPage;
