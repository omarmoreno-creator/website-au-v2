// pages-home.jsx — Homepage (P1)

function HomePage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo, Stat, RedCTA } = window.AU;
  const { SCHOOLS, FACULTY, POSTS, PARTNERS } = window.AU_DATA;
  const PARTNER_LOGOS = window.PARTNER_LOGOS || [];

  return (
    <div data-screen-label="Home">
      {/* HERO */}
      <section style={{ position: 'relative', minHeight: 620, color: '#fff', overflow: 'hidden', background: '#231f20' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Photo h={620} src="grad-cap-tassel" pos="center 35%" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(35,31,32,.92) 0%, rgba(35,31,32,.55) 60%, rgba(35,31,32,.2) 100%)' }} />
        </div>
        <div className="au-container" style={{ position: 'relative', padding: '110px 40px', minHeight: 620, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="au-eyebrow" style={{ color: '#fff', opacity: 0.85 }}>{t('We are Atlantis', 'Somos Atlantis')}</div>
          <h1 className="au-h1" style={{ color: '#fff', marginTop: 16, fontSize: 'clamp(56px, 8vw, 104px)' }}>
            {t('Home of the', 'Hogar de los')}<br />
            <span style={{ color: '#ea1c24' }}>{t('non-conformists.', 'inconformistas.')}</span>
          </h1>
          <hr className="au-rule" style={{ background: '#fff', margin: '28px 0 22px' }} />
          <p className="au-lede" style={{ color: '#e6e6e6', maxWidth: 620, marginBottom: 0 }}>
            {t('Rigorous, tech-driven, career-inspired education — built with industry professionals and seasoned academics, in the heart of the Miami Health District.',
               'Educación rigurosa, impulsada por la tecnología y orientada a carreras — construida con profesionales de la industria y académicos experimentados, en el corazón del Distrito de Salud de Miami.')}
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 32 }}>
            <button className="au-btn au-btn-primary" onClick={() => go('/admissions')}>{t('Apply now', 'Postula ya')} →</button>
            <button className="au-btn au-btn-ghost" onClick={() => go('/programs')}>{t('Explore programs', 'Explora programas')}</button>
          </div>
        </div>
      </section>

      {/* QUICK FACTS BAR */}
      <section style={{ background: '#231f20', color: '#fff', borderTop: '4px solid #ea1c24' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, padding: '32px 40px' }}>
          {[
            [t('Founded', 'Fundada'), '2007'],
            [t('Schools', 'Escuelas'), '6'],
            [t('Programs', 'Programas'), '14+'],
            [t('Modalities', 'Modalidades'), t('On-campus · Online · Hybrid', 'Presencial · En línea · Híbrida')],
          ].map(([l, v], i) => (
            <div key={i} style={{ borderLeft: i > 0 ? '1px solid #3d3a3b' : 'none', paddingLeft: i > 0 ? 28 : 0 }}>
              <div style={{ fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase', color: '#8a8a8a', fontWeight: 700 }}>{l}</div>
              <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 700, textTransform: 'uppercase', fontSize: 28, lineHeight: 1.1, marginTop: 6 }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="au-section" style={{ background: '#f5f5f5' }}>
        <div className="au-container">
          <div className="au-eyebrow">{t('Why Atlantis', '¿Por qué Atlantis?')}</div>
          <h2 className="au-h2" style={{ marginTop: 8 }}>{t('We\'re personal. We\'re proud. We\'re Atlantis.', 'Somos personales. Somos orgullosos. Somos Atlantis.')}</h2>
          <hr className="au-rule" />
          <div className="au-grid-3" style={{ marginTop: 16 }}>
            {[
              { e: t("We're personal", 'Somos personales'), h: t('Tailor-made attention.', 'Atención a tu medida.'), b: t("AU is big on tech, but we're even bigger on giving you the attention you deserve.", "AU apuesta por la tecnología, pero apostamos aún más por darte la atención que mereces.") },
              { e: t('Our people', 'Nuestra gente'), h: t("Faculty who've done it.", 'Docentes que lo han hecho.'), b: t('Industry-experienced faculty who give you the personalized attention to complete academic and personal goals.', 'Docentes con experiencia en la industria que te dan la atención personalizada para alcanzar tus metas académicas y personales.') },
              { e: t('Global campus', 'Campus global'), h: t('We meet you where you are.', 'Te encontramos donde estés.'), b: t('Through Zoom, Teams, and our networking tools, online students stay connected. Same resources, on campus or from home.', 'A través de Zoom, Teams y nuestras herramientas, los estudiantes en línea siguen conectados. Mismos recursos, en campus o desde casa.') },
            ].map((c, i) => (
              <div key={i} className="au-card" style={{ background: '#fff' }}>
                <div className="au-eyebrow">{c.e}</div>
                <hr className="au-rule" style={{ width: 40, height: 3, margin: '14px 0 16px' }} />
                <h3 className="au-h3" style={{ fontSize: 24 }}>{c.h}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: '#5a5659', marginTop: 12 }}>{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCHOOLS GRID */}
      <section className="au-section">
        <div className="au-container">
          <div className="au-eyebrow">{t('Our Schools', 'Nuestras Escuelas')}</div>
          <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Six schools. One Atlantis.', 'Seis escuelas. Un Atlantis.')}</h2>
          <hr className="au-rule" />
          <div className="au-grid-3" style={{ marginTop: 16 }}>
            {SCHOOLS.map((s) => (
              <a key={s.id} href="#" onClick={(e) => { e.preventDefault(); go('/schools/' + s.id); }}
                 className="au-card"
                 style={{ borderTop: `4px solid ${s.color}`, textDecoration: 'none', color: '#231f20', display: 'block' }}>
                <div className="au-eyebrow" style={{ color: s.color }}>{t('School of', 'Escuela de')}</div>
                <h3 className="au-h3" style={{ marginTop: 8 }}>{lang==='es'?s.name_es:s.name}</h3>
                <p style={{ fontSize: 14, color: '#5a5659', marginTop: 12, marginBottom: 18 }}>{lang==='es'?s.tagline_es:s.tagline}</p>
                <div style={{ color: s.color, fontWeight: 700, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>{t('Explore →', 'Explora →')}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* MIAMI ADVANTAGE — split */}
      <section style={{ background: '#231f20', color: '#fff', padding: '90px 0' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="au-eyebrow" style={{ color: '#ea1c24' }}>{t('The Miami advantage', 'La ventaja de Miami')}</div>
            <h2 className="au-h2" style={{ marginTop: 8, color: '#fff', fontSize: 52 }}>{t('A campus in the room where it happens.', 'Un campus donde todo sucede.')}</h2>
            <hr className="au-rule" />
            <p style={{ fontSize: 17, lineHeight: 1.6, color: '#d9d9d9', maxWidth: 480 }}>
              {t('Two miles from the financial district. One mile from Wynwood. Inside the largest hospital district in the southeast. Miami isn\'t the backdrop — it\'s the curriculum.',
                 'A dos millas del distrito financiero. A una milla de Wynwood. Dentro del mayor distrito hospitalario del sureste. Miami no es el fondo — es el currículo.')}
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 28 }}>
              <button className="au-btn au-btn-primary" onClick={() => go('/miami/why-miami')}>{t('Why Miami', '¿Por qué Miami?')} →</button>
              <button className="au-btn au-btn-ghost" onClick={() => go('/miami/tech-ecosystem')}>{t('Tech ecosystem', 'Ecosistema tech')}</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
            <Photo label="Health District" h={220} src="building" pos="center 60%" />
            <Photo label="Campus" h={220} src="vr" pos="center" />
            <Photo label="Classroom" h={220} src="kids-lab" pos="center" />
            <Photo label="Commencement" h={220} src="grad-hug" pos="center 30%" />
          </div>
        </div>
      </section>

      {/* FACULTY SPOTLIGHT */}
      <section className="au-section">
        <div className="au-container">
          <div className="au-eyebrow">{t('Our people', 'Nuestra gente')}</div>
          <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Faculty who\'ve done the work.', 'Docentes que lo han hecho.')}</h2>
          <hr className="au-rule" />
          <div className="au-grid-3" style={{ marginTop: 16 }}>
            {FACULTY.slice(0, 3).map((f, i) => {
              const portraits = ['student-skyline','vr','computer-lab'];
              return (
              <article key={i}>
                <Photo label={f.name} h={340} src={portraits[i]} bw pos="center 25%" />
                <div style={{ fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: '#ea1c24', fontWeight: 700, marginTop: 16, marginBottom: 10 }}>{f.role}</div>
                <div style={{ fontSize: 16, lineHeight: 1.55, color: '#231f20', fontStyle: 'italic' }}>"{f.quote}"</div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL CALLOUT */}
      <section style={{ background: '#f5f5f5', padding: '90px 0' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <Photo h={400} src="ali-graduate" pos="center 25%" label={t('International students', 'Estudiantes internacionales')} />
          </div>
          <div>
            <div className="au-eyebrow">{t('International students', 'Estudiantes internacionales')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Miami already speaks your language.', 'Miami ya habla tu idioma.')}</h2>
            <hr className="au-rule" />
            <p className="au-lede" style={{ marginTop: 0 }}>
              {t('70% of Miami residents speak a language other than English at home. Our staff is bilingual. Our visa support is in-house. Our city greets you the moment you land.',
                 'El 70% de los residentes de Miami habla otro idioma además del inglés en casa. Nuestro personal es bilingüe. El apoyo de visas es interno. La ciudad te recibe desde el primer momento.')}
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <button className="au-btn au-btn-primary" onClick={() => go('/international')}>{t('International overview', 'Vista internacional')} →</button>
              <button className="au-btn au-btn-outline" onClick={() => go('/international/visa-guide')}>{t('Visa guide', 'Guía de visas')}</button>
            </div>
          </div>
        </div>
      </section>

      {/* RED INTERSTITIAL */}
      <RedCTA
        headline={t('"We are determined to build a community of Atlanteans."', '"Estamos decididos a construir una comunidad de Atlantes."')}
        sub={t('Where human values and high-level technology converge at the service of knowledge.', 'Donde los valores humanos y la tecnología convergen al servicio del conocimiento.')}
        onClick={() => go('/admissions')}
        lang={lang}
      />

      {/* BLOG TEASER */}
      <section className="au-section">
        <div className="au-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
            <div>
              <div className="au-eyebrow">{t('From the blog', 'Desde el blog')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{t('What we\'re thinking about.', 'En qué estamos pensando.')}</h2>
              <hr className="au-rule" />
            </div>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/blog');}} className="au-link-arrow">{t('Visit the blog →', 'Visita el blog →')}</a>
          </div>
          <div className="au-grid-3">
            {POSTS.slice(0, 3).map((p, i) => {
              const blogPics = ['student-skyline','ali-graduate','vr'];
              return (
              <a key={p.slug} href="#" onClick={(e)=>{e.preventDefault();go('/blog/'+p.slug);}} style={{ textDecoration: 'none', color: 'inherit' }}>
                <Photo label={p.cat} h={200} src={blogPics[i]} pos="center" />
                <div style={{ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: '#8a8a8a', fontWeight: 700, marginTop: 16 }}>{p.date} · {p.read}</div>
                <h3 className="au-h3" style={{ fontSize: 22, marginTop: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#5a5659', lineHeight: 1.55, marginTop: 10 }}>{p.excerpt}</p>
              </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* PARTNERS MARQUEE */}
      {/* PARTNERS — logo wall */}
      <section style={{ background: '#fff', padding: '80px 0', borderTop: '1px solid #ececec' }}>
        <div className="au-container">
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 12px' }}>
            <div className="au-eyebrow" style={{ color: '#ea1c24' }}>{t('Outcomes', 'Resultados')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Where our students go to work.', 'Dónde trabajan nuestros estudiantes.')}</h2>
            <hr className="au-rule" style={{ margin: '18px auto 18px', background: '#ea1c24' }} />
            <p style={{ fontSize: 16, color: '#5a5659', lineHeight: 1.6, marginTop: 0 }}>
              {t('Capstone partners, internship hosts, and the employers our alumni call colleagues.','Socios de capstone, anfitriones de prácticas y los empleadores que nuestros alumnos llaman colegas.')}
            </p>
          </div>
          <div className="au-logo-wall">
            {PARTNER_LOGOS.map((logo, i) => (
              <div key={i} className="au-logo-cell" title={logo.name}>
                {logo.mark}
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/about/outcomes');}} className="au-link-arrow" style={{ color: '#ea1c24' }}>
              {t('See full outcomes report', 'Ver informe completo de resultados')} →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

window.HomePage = HomePage;
