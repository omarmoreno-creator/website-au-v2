// pages-misc.jsx — Blog, Admissions, Financial Aid, Tuition, Campus Life, About, Leadership, Outcomes

const { useState: useStateMisc } = React;

// ----- BLOG (P6) -----
function BlogPage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { POSTS } = window.AU_DATA;
  const [cat, setCat] = useStateMisc('All');
  const cats = ['All', ...new Set(POSTS.map(p => p.cat))];
  const filtered = cat === 'All' ? POSTS : POSTS.filter(p => p.cat === cat);
  return (
    <div data-screen-label="Blog">
      <window.AU.PageHero src="grad-seated" srcPos="center 25%" eyebrow={t('Blog','Blog')} title={t('Voices from Atlantis.','Voces de Atlantis.')} lede={t('What our faculty, staff, and students are thinking, building, and writing.','Lo que nuestros docentes, personal y estudiantes piensan, construyen y escriben.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:'Blog'}]} go={go} />
      <section className="au-section">
        <div className="au-container">
          <div style={{ display:'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
            {cats.map(c => (
              <button key={c} onClick={()=>setCat(c)} style={{ padding:'8px 16px', fontSize: 12, fontWeight: 700, letterSpacing:'.08em', textTransform:'uppercase', background: cat===c?'#231f20':'#fff', color: cat===c?'#fff':'#231f20', border: '1px solid #d9d9d9', borderRadius: 999, cursor:'pointer' }}>{c}</button>
            ))}
          </div>
          {filtered[0] && (
            <a href="#" onClick={(e)=>{e.preventDefault();go('/blog/'+filtered[0].slug);}} style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 40, textDecoration:'none', color:'inherit', marginBottom: 60 }}>
              <window.AU.Photo h={420} src="vr" pos="center 30%" label={filtered[0].cat} />
              <div style={{ display:'flex', flexDirection:'column', justifyContent:'center' }}>
                <div className="au-eyebrow">{filtered[0].cat} · {filtered[0].read}</div>
                <h2 className="au-h2" style={{ marginTop: 12, fontSize: 40 }}>{filtered[0].title}</h2>
                <hr className="au-rule" />
                <p style={{ fontSize: 16, color: '#5a5659' }}>{filtered[0].excerpt}</p>
                <div className="au-meta" style={{ marginTop: 16 }}>{filtered[0].date} · {filtered[0].author}</div>
              </div>
            </a>
          )}
          <div className="au-grid-3">
            {filtered.slice(1).map((p, i) => (
              <a key={p.slug} href="#" onClick={(e)=>{e.preventDefault();go('/blog/'+p.slug);}} style={{ textDecoration:'none', color:'inherit' }}>
                <window.AU.Photo h={200} src={window.seedPhoto(i+2)} pos="center" label={p.cat} />
                <div className="au-meta" style={{ marginTop: 14 }}>{p.date} · {p.read}</div>
                <h3 className="au-h3" style={{ fontSize: 22, marginTop: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color:'#5a5659', marginTop: 10 }}>{p.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ----- ADMISSIONS (P7) -----
function AdmissionsPage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="Admissions">
      <window.AU.PageHero src="grad-hug" srcPos="center 30%" eyebrow={t('Admissions','Admisiones')} title={t('Apply in 3 minutes.','Postula en 3 minutos.')} lede={t('No essays. No fees. An advisor reaches out within one business day.','Sin ensayos. Sin tarifas. Un asesor te contacta en un día hábil.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Admissions','Admisiones')}]} go={go} dark />
      <section className="au-section">
        <div className="au-container" style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 60 }}>
          <div>
            <div className="au-eyebrow">{t('How it works','Cómo funciona')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Four steps. That\'s it.','Cuatro pasos. Eso es todo.')}</h2>
            <hr className="au-rule" />
            {[
              [t('Submit your application','Envía tu postulación'), t('Three minutes online. We don\'t charge a fee.','Tres minutos en línea. Sin tarifas.')],
              [t('Talk to an advisor','Habla con un asesor'), t('A bilingual advisor calls within one business day.','Un asesor bilingüe te llama en un día hábil.')],
              [t('Send your transcripts','Envía tus expedientes'), t('Official transcripts from your last institution.','Expedientes oficiales de tu última institución.')],
              [t('Get your decision','Recibe tu decisión'), t('Most decisions in 7 business days.','La mayoría en 7 días hábiles.')],
            ].map(([h,b],i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'60px 1fr', gap: 20, padding:'18px 0', borderBottom:'1px solid #ececec' }}>
                <div style={{ fontFamily:'Oswald', fontWeight:700, fontSize: 36, color: '#ea1c24' }}>0{i+1}</div>
                <div>
                  <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 20 }}>{h}</div>
                  <div style={{ fontSize: 14, color:'#5a5659', marginTop: 4 }}>{b}</div>
                </div>
              </div>
            ))}
            <div style={{ display:'flex', gap: 12, marginTop: 28 }}>
              <button className="au-btn au-btn-primary" onClick={()=>go('/admissions/apply')}>{t('Start application','Iniciar postulación')} →</button>
              <button className="au-btn au-btn-outline" onClick={()=>go('/tuition')}>{t('See tuition','Ver matrícula')}</button>
            </div>
          </div>
          <div>
            <window.AU.Photo h={520} src="grad-hug" pos="center 30%" label={t('Welcome to AU','Bienvenido a AU')} />
          </div>
        </div>
      </section>
      <section style={{ background: '#f5f5f5' }} className="au-section">
        <div className="au-container">
          <h2 className="au-h2">{t('Important dates.','Fechas importantes.')}</h2>
          <hr className="au-rule" />
          <div className="au-grid-3" style={{ marginTop: 16 }}>
            {[
              ['Fall 2026', 'Aug 25, 2026', 'Jul 28'],
              ['Spring 2027', 'Jan 12, 2027', 'Dec 8'],
              ['Summer 2027', 'May 10, 2027', 'Apr 6'],
            ].map(([term, start, dl]) => (
              <div key={term} className="au-card" style={{ borderTop: '4px solid #ea1c24' }}>
                <div className="au-eyebrow">{term}</div>
                <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 28, marginTop: 8 }}>{t('Starts','Inicia')} {start}</div>
                <div style={{ fontSize: 13, color:'#5a5659', marginTop: 8 }}>{t('Application deadline','Cierre de postulación')}: <strong>{dl}</strong></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ----- FINANCIAL AID -----
function FinancialAid({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <window.SimplePage
    title={t('Financial aid.','Ayuda financiera.')}
    eyebrow={t('Admissions','Admisiones')}
    lede={t('Federal aid, employer benefits, scholarships, and payment plans. We help you stack them.','Ayuda federal, beneficios de empleadores, becas y planes de pago. Te ayudamos a combinarlos.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Financial aid','Ayuda financiera')}]}
    go={go} body={
      <>
        <div className="au-grid-3">
          {[
            ['FAFSA','Federal Pell Grants, subsidized loans, and work-study for U.S. students.'],
            [t('Scholarships','Becas'),'Merit, need-based, and school-specific scholarships up to $8,000.'],
            [t('Employer benefits','Beneficios de empleador'),'Tuition reimbursement and corporate cohort discounts.'],
            [t('Payment plans','Planes de pago'),'Split tuition by month with no interest on auto-pay.'],
            [t('Veterans','Veteranos'),'Yellow Ribbon and Post-9/11 GI Bill benefits accepted.'],
            [t('International','Internacional'),'Sponsor billing, third-party scholarships, and Flywire.'],
          ].map(([h,b],i) => (
            <div key={i} className="au-card" style={{ borderTop: '4px solid #ea1c24' }}>
              <h3 className="au-h3" style={{ fontSize: 22 }}>{h}</h3>
              <p style={{ fontSize: 14, color:'#5a5659', marginTop: 10 }}>{b}</p>
            </div>
          ))}
        </div>
      </>
    } />;
}

// ----- TUITION -----
function Tuition({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { PROGRAMS, SCHOOLS } = window.AU_DATA;
  return (
    <div data-screen-label="Tuition">
      <window.AU.PageHero src="student-skyline" srcPos="center 35%" eyebrow={t('Tuition','Matrícula')} title={t('What it costs.','Cuánto cuesta.')} lede={t('AU keeps tuition flat for the duration of your program. No surprise increases.','AU mantiene la matrícula fija durante tu programa. Sin sorpresas.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Tuition','Matrícula')}]} go={go} />
      <section className="au-section">
        <div className="au-container">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #231f20' }}>
                {[t('Program','Programa'),t('School','Escuela'),t('Length','Duración'),t('Total tuition','Matrícula total')].map(h => <th key={h} style={{ textAlign:'left', padding:'14px 8px', fontSize: 12, letterSpacing:'.08em', textTransform:'uppercase', fontWeight: 700 }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {PROGRAMS.map(p => {
                const s = SCHOOLS.find(x=>x.id===p.school);
                return (
                  <tr key={p.slug} style={{ borderBottom: '1px solid #ececec' }}>
                    <td style={{ padding:'16px 8px' }}><a href="#" onClick={(e)=>{e.preventDefault();go('/programs/'+p.slug);}} style={{ fontWeight: 700, color: '#231f20' }}>{p.title}</a></td>
                    <td style={{ padding:'16px 8px', fontSize: 14 }}><span style={{ display:'inline-block', width:10, height:10, background: s.color, marginRight: 8 }} />{lang==='es'?s.name_es:s.name}</td>
                    <td style={{ padding:'16px 8px', fontSize: 14, color:'#5a5659' }}>{p.length}</td>
                    <td style={{ padding:'16px 8px', fontFamily:'Oswald', fontWeight:700, fontSize: 18 }}>{p.tuition}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p style={{ marginTop: 24, fontSize: 13, color: '#8a8a8a' }}>{t('Tuition shown is total program cost for academic year 2026–27. Excludes books, fees, and external certification exams.','Matrícula total para 2026–27. Excluye libros, tarifas y exámenes externos.')}</p>
        </div>
      </section>
    </div>
  );
}

// ----- CAMPUS LIFE (P8) -----
function CampusLife({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="Campus Life">
      <window.AU.PageHero src="vr" srcPos="center 35%" eyebrow={t('Campus life','Vida estudiantil')} title={t('Outside the classroom.','Fuera del aula.')} lede={t('Athletics, events, and the unscripted hours that make a college a place.','Atletismo, eventos y las horas sin guion que hacen del campus un lugar.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Campus life','Vida estudiantil')}]} go={go} />
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-3">
            {[
              {h:t('Athletics','Atletismo'),r:'/campus-life/athletics',a:'#ea1c24'},
              {h:t('Events','Eventos'),r:'/campus-life/events',a:'#fcb62b'},
              {h:t('Gallery','Galería'),r:'/campus-life/gallery',a:'#702e84'},
            ].map((x,i) => (
              <a key={x.r} href="#" onClick={(e)=>{e.preventDefault();go(x.r);}} style={{ textDecoration:'none', color:'inherit', display:'block' }}>
                <window.AU.Photo h={300} src={window.seedPhoto(i+3)} pos="center 30%" label={x.h} />
                <h3 className="au-h3" style={{ marginTop: 16 }}>{x.h}</h3>
                <div className="au-link-arrow" style={{ marginTop: 10, color: x.a }}>{t('Explore','Explora')} →</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Athletics({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <window.SimplePage title={t('Athletics.','Atletismo.')} eyebrow={t('Campus life','Vida estudiantil')}
    lede={t('Intramural leagues, club teams, and the gym membership AU built into your tuition.','Ligas internas, equipos club y la membresía de gimnasio incluida en tu matrícula.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Campus life','Vida estudiantil'),route:'/campus-life'},{label:t('Athletics','Atletismo')}]}
    go={go} body={
      <div className="au-grid-3">
        {['Soccer','Basketball','Volleyball','Tennis','Esports','Run club'].map((s,i)=>(
          <div key={s}><window.AU.Photo h={200} src={window.seedPhoto(i)} pos="center" label={s}/><h3 className="au-h3" style={{ fontSize: 22, marginTop: 14 }}>{s}</h3><div className="au-meta" style={{ marginTop: 6 }}>{t('Intramural','Interna')}</div></div>
        ))}
      </div>
    } />;
}
function Events({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const events = [
    { d: 'May 12', m: t('Open House','Casa abierta'), w: t('Health District campus, 10am','Campus Distrito Salud, 10am'), c: '#30a049' },
    { d: 'May 28', m: t('Tech Demo Night','Noche de demos tech'), w: t('AI & Engineering capstones','Capstones IA e ingeniería'), c: '#ea7924' },
    { d: 'Jun 04', m: t('Career Fair','Feria profesional'), w: t('40+ Miami employers','+40 empleadores'), c: '#00abe9' },
    { d: 'Jun 18', m: t('International Welcome','Bienvenida internacional'), w: t('Incoming F-1 students','Estudiantes F-1'), c: '#702e84' },
    { d: 'Jul 02', m: t('Faculty Talk','Charla docente'), w: t('Marco Velásquez on AI','Marco Velásquez sobre IA'), c: '#ea1c24' },
  ];
  return <window.SimplePage title={t('Events.','Eventos.')} eyebrow={t('Campus life','Vida estudiantil')}
    lede={t('Open houses, demo nights, career fairs. Most events are free and open to prospective students.','Casas abiertas, demos, ferias profesionales. Casi todos son gratuitos.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Campus life','Vida estudiantil'),route:'/campus-life'},{label:t('Events','Eventos')}]}
    go={go} body={
      <div>
        {events.map((e,i) => (
          <div key={i} style={{ display:'grid', gridTemplateColumns:'120px 1fr auto', gap: 24, padding:'24px 0', borderBottom:'1px solid #ececec', alignItems:'center' }}>
            <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 28, color: e.c }}>{e.d}</div>
            <div>
              <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 22 }}>{e.m}</div>
              <div className="au-meta" style={{ marginTop: 6 }}>{e.w}</div>
            </div>
            <button className="au-btn au-btn-outline">{t('RSVP','Reservar')}</button>
          </div>
        ))}
      </div>
    } />;
}
function Gallery({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const accents = ['#ea1c24','#00abe9','#30a049','#ea7924','#fcb62b','#702e84','#231f20','#ea1c24','#00abe9'];
  return <window.SimplePage title={t('Gallery.','Galería.')} eyebrow={t('Campus life','Vida estudiantil')}
    lede={t('A year on campus.','Un año en campus.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Campus life','Vida estudiantil'),route:'/campus-life'},{label:t('Gallery','Galería')}]}
    go={go} body={
      <div style={{ display: 'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 12 }}>
        {accents.map((a,i)=> <window.AU.Photo key={i} h={240} src={window.seedPhoto(i)} pos="center 30%" bw={i%4===0} />)}
      </div>
    } />;
}

// ----- ABOUT (P9) -----
function AboutPage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="About">
      <window.AU.PageHero src="grad-auditorium" srcPos="center 35%" eyebrow={t('About AU','Sobre AU')} title={t('We\'re Atlantis. The home of the non-conformists.','Somos Atlantis. El hogar de los inconformistas.')} lede={t('Founded in Miami in 2007 to give career-minded people a real path through quality education.','Fundada en Miami en 2007 para dar a personas orientadas a carreras un camino real.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:t('About','Nosotros')}]} go={go} dark />
      <section className="au-section">
        <div className="au-container" style={{ display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 60, alignItems:'center' }}>
          <div>
            <div className="au-eyebrow">{t('Our mission','Nuestra misión')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('To prepare career-minded professionals through quality education.','Preparar profesionales orientados a carreras mediante educación de calidad.')}</h2>
            <hr className="au-rule" />
            <p className="au-lede">{t('We empower people with the skills that lead them to success — and we do it personally, one Atlantean at a time.','Empoderamos personas con las habilidades que las llevan al éxito — y lo hacemos personalmente, un Atlante a la vez.')}</p>
            <div className="au-eyebrow" style={{ marginTop: 32 }}>{t('Our vision','Nuestra visión')}</div>
            <h3 className="au-h3" style={{ marginTop: 8 }}>{t('Be the best generator of skilled professionals.','Ser el mejor generador de profesionales calificados.')}</h3>
            <p style={{ fontSize: 16, color:'#5a5659', marginTop: 12 }}>{t('And the go-to partner for businesses and institutions looking for quality talent.','Y el socio preferido para empresas e instituciones que buscan talento.')}</p>
          </div>
          <window.AU.Photo h={520} src="building" pos="center 50%" />
        </div>
      </section>
      <section style={{ background: '#f5f5f5' }} className="au-section">
        <div className="au-container">
          <div className="au-grid-3">
            {[
              {h:t('Leadership','Liderazgo'),b:t('Meet the people running the place.','Conoce a quienes lideran AU.'),r:'/about/leadership'},
              {h:t('Outcomes','Resultados'),b:t('Job placement, salary lift, and where alumni go.','Inserción laboral, mejora salarial y dónde van los egresados.'),r:'/about/outcomes'},
              {h:'Blog',b:t('Voices from Atlantis.','Voces de Atlantis.'),r:'/blog'},
            ].map(x => (
              <a key={x.r} href="#" onClick={(e)=>{e.preventDefault();go(x.r);}} className="au-card" style={{ textDecoration:'none', color:'#231f20', display:'block', borderTop: '4px solid #ea1c24' }}>
                <h3 className="au-h3" style={{ fontSize: 22 }}>{x.h}</h3>
                <p style={{ fontSize: 14, color:'#5a5659', marginTop: 12 }}>{x.b}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Leadership({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const team = [
    { n: 'Dr. Carlos Mendoza', r: t('President','Presidente') },
    { n: 'Dr. Ingrid Saavedra', r: t('Provost','Vicerrectora') },
    { n: 'Dr. James Okafor', r: t('Dean, School of Business','Decano de Negocios') },
    { n: 'Dr. Elena Ruiz', r: t('Chair, School of Health','Líder de Salud') },
    { n: 'Marco Velásquez', r: t('Director, AI & Engineering','Director IA e Ingeniería') },
    { n: 'Prof. Ana Delgado', r: t('Director, Language Institute','Directora Idiomas') },
  ];
  return <window.SimplePage title={t('Leadership.','Liderazgo.')} eyebrow={t('About','Nosotros')}
    lede={t('The people running the place — and teaching the classes, too.','Quienes dirigen AU — y también enseñan.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('About','Nosotros'),route:'/about'},{label:t('Leadership','Liderazgo')}]}
    go={go} body={
      <div className="au-grid-3">
        {team.map((p, i) => (
          <div key={i}>
            <window.AU.Photo h={340} src={window.seedPhoto(i)} bw pos="center 25%" label={p.n} />
            <div className="au-meta" style={{ color:'#ea1c24', marginTop: 14 }}>{p.r}</div>
            <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 22, marginTop: 4 }}>{p.n}</div>
          </div>
        ))}
      </div>
    } />;
}

function Outcomes({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="Outcomes">
      <window.AU.PageHero src="grad-seated" srcPos="center 25%" eyebrow={t('About','Nosotros')} title={t('Outcomes.','Resultados.')} lede={t('We\'re proud of our graduates. The numbers say so. They do, too.','Estamos orgullosos de nuestros egresados. Los números lo dicen. Ellos también.')} trail={[{label:t('Home','Inicio'),route:'/'},{label:t('About','Nosotros'),route:'/about'},{label:t('Outcomes','Resultados')}]} go={go} />
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-4">
            {[['94%',t('Placement within 12 mo','Inserción en 12 meses')],['$72k',t('Median starting salary','Salario inicial mediano')],['38%',t('Salary lift after grad','Aumento salarial')],['40+',t('Countries represented','Países representados')]].map(([n,l],i)=>(
              <div key={i}>
                <div style={{ fontFamily:'Oswald', fontWeight:700, fontSize: 76, color: '#ea1c24', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 13, letterSpacing:'.06em', textTransform:'uppercase', color: '#5a5659', fontWeight: 700, marginTop: 8 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#f5f5f5' }} className="au-section">
        <div className="au-container">
          <div className="au-eyebrow">{t('Stories','Historias')}</div>
          <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Where Atlanteans go.','Dónde van los Atlantes.')}</h2>
          <hr className="au-rule" />
          <div className="au-grid-3" style={{ marginTop: 16 }}>
            {[
              {n:'Sofía R.',p:'STEM MBA \'25',w:'Senior PM, Visa', q: t('"AU\'s capstone is what got me the offer."','"El capstone de AU me consiguió la oferta."')},
              {n:'Jamal T.',p:'MS Cybersecurity \'25',w:'Security Engineer, Royal Caribbean', q: t('"Two industry certs before graduation. That\'s rare."','"Dos certificaciones antes de graduarme. Es raro."')},
              {n:'Lucía P.',p:'BS IT \'25',w:'Cloud Eng, Lennar', q: t('"My professors knew my name from week one."','"Mis profesores supieron mi nombre desde la primera semana."')},
            ].map((s,i)=>(
              <div key={i} className="au-card">
                <window.AU.Photo h={240} src={window.seedPhoto(i+5)} bw pos="center 25%" label={s.n}/>
                <div className="au-meta" style={{ color: '#ea1c24', marginTop: 14 }}>{s.p}</div>
                <div style={{ fontFamily:'Oswald', fontWeight:700, textTransform:'uppercase', fontSize: 20, marginTop: 4 }}>{s.n}</div>
                <div style={{ fontSize: 13, color:'#5a5659', marginTop: 4 }}>{s.w}</div>
                <p style={{ fontSize: 14, color:'#231f20', fontStyle:'italic', marginTop: 12 }}>{s.q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ----- LANGUAGE INSTITUTE -----
function LanguageInstitute({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="Language Institute">
      <section style={{ background: '#702e84', color: '#fff', padding: '90px 0' }}>
        <div className="au-container">
          <window.AU.Crumbs trail={[{label:t('Home','Inicio'),route:'/'},{label:t('Language Institute','Instituto de Idiomas')}]} go={go} />
          <div className="au-eyebrow" style={{ color: '#fff', opacity: 0.9, marginTop: 12 }}>{t('Atlantis','Atlantis')}</div>
          <h1 className="au-h1" style={{ color: '#fff', marginTop: 8, fontSize: 'clamp(56px, 8vw, 96px)' }}>{t('Language Institute','Instituto de Idiomas')}</h1>
          <hr className="au-rule" style={{ background:'#fff' }} />
          <p style={{ fontSize: 22, maxWidth: 720 }}>{t('English, Spanish, Portuguese — and the academic prep that gets you into a degree program.','Inglés, español, portugués — y la preparación académica que te abre las puertas.')}</p>
        </div>
      </section>
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-3">
            {[
              ['ESL', t('English as a Second Language. 6 levels. Pathway to BS programs.','Inglés como segundo idioma. 6 niveles. Camino a programas BS.')],
              [t('Spanish','Español'), t('From cero to fluent. Beginner through advanced for professionals.','De cero a fluidez. Principiantes a avanzados.')],
              [t('Portuguese','Portugués'), t('For business in Brazil and beyond.','Para negocios en Brasil y más allá.')],
              [t('Academic prep','Prep académica'), t('TOEFL, GRE, GMAT prep with AU faculty.','Preparación TOEFL, GRE, GMAT.')],
            ].map(([h,b],i) => (
              <div key={i} className="au-card" style={{ borderTop: '4px solid #702e84' }}>
                <h3 className="au-h3" style={{ fontSize: 22 }}>{h}</h3>
                <p style={{ fontSize: 14, color:'#5a5659', marginTop: 12 }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ----- BLOG POST (single article) -----
function BlogPost({ go, lang, slug }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { POSTS } = window.AU_DATA;
  const post = POSTS.find(p => p.slug === slug) || POSTS[0];
  const idx = POSTS.indexOf(post);
  const related = POSTS.filter(p => p.slug !== post.slug && p.cat === post.cat).slice(0, 3);
  const fallback = POSTS.filter(p => p.slug !== post.slug).slice(0, 3);
  const recommend = related.length >= 2 ? related : fallback;
  const heroPic = window.seedPhoto(idx + 2);
  const photoUrl = (window.AU_PHOTOS && window.AU_PHOTOS[heroPic]) || '';

  // Body content — generated from post metadata
  const lede = post.excerpt;
  const sections = [
    { h: t('Why this matters now', 'Por qué esto importa ahora'),
      ps: [
        t(`At Atlantis University, ${post.cat.toLowerCase()} stories like this one are the rule, not the exception. Miami is the rare American city where a global student body, a fast-moving economy, and a 12-month academic rhythm all sit on top of each other — and where you can walk a draft from a Tuesday-night seminar straight into a Wednesday-morning meeting downtown.`,
          `En Atlantis University, las historias de ${post.cat.toLowerCase()} como esta son la regla, no la excepción. Miami es esa rara ciudad americana donde conviven un estudiantado global, una economía en movimiento y un ritmo académico de 12 meses — y donde puedes llevar un borrador de un seminario de martes por la noche directo a una reunión del miércoles en el downtown.`),
        t('We built our programs around that reality. Faculty are practitioners; classes are small; the city is the lab. This piece is one of many that try to capture what that looks like in practice.',
          'Construimos nuestros programas en torno a esa realidad. Los docentes son profesionales en activo; las clases son pequeñas; la ciudad es el laboratorio. Este artículo es uno de muchos que intentan capturar cómo se ve eso en la práctica.'),
      ] },
    { h: t('What we found', 'Lo que encontramos'),
      ps: [
        t('Three things worth flagging up front. First, the people doing this work tend to be quiet about it — they\'re builders, not posters. Second, almost every conversation surfaced the same trade-off: speed vs. depth. Third, Miami\'s biggest asset isn\'t any single industry, it\'s the willingness to introduce strangers to one another.',
          'Tres cosas que vale la pena destacar de entrada. Primero, las personas que hacen este trabajo tienden a hacerlo en silencio — son constructores, no creadores de contenido. Segundo, en casi cada conversación surgió el mismo trade-off: velocidad vs. profundidad. Tercero, el mayor activo de Miami no es una industria, es la voluntad de presentar a desconocidos entre sí.'),
        t('We talked with faculty, alumni, and partners across six neighborhoods. The throughline is that AU graduates aren\'t waiting for permission. They\'re shipping work, asking for feedback, and iterating in public.',
          'Hablamos con docentes, egresados y socios en seis barrios. El hilo conductor es que los egresados de AU no esperan permiso. Están entregando trabajo, pidiendo feedback e iterando en público.'),
      ] },
    { h: t('What it means for you', 'Qué significa para ti'),
      ps: [
        t('If you\'re considering AU, the practical takeaway is this: come ready to make things. Our admissions team can tell you about ACCSC accreditation, F-1 support, and tuition — all of which are straightforward — but the real reason students stay is what happens between Tuesday and Thursday at 7pm when a class breaks into teams.',
          'Si estás considerando AU, la conclusión práctica es esta: ven listo para hacer cosas. Nuestro equipo de admisiones puede contarte sobre la acreditación ACCSC, el soporte F-1 y la matrícula — todo eso es claro — pero la verdadera razón por la que los estudiantes se quedan es lo que ocurre entre martes y jueves a las 7pm cuando una clase se divide en equipos.'),
        t('If you\'re an alum or a partner, the ask is the same as always: tell us what you\'re working on. The fastest way to keep this place useful is to keep it embarrassed by how much it doesn\'t know.',
          'Si eres egresado o socio, la petición es la de siempre: cuéntanos en qué estás trabajando. La forma más rápida de mantener útil este lugar es mantenerlo avergonzado de todo lo que aún no sabe.'),
      ] },
  ];

  const c = '#ea1c24';
  return (
    <div data-screen-label={'Blog Post: '+post.title}>
      {/* HERO */}
      <section style={{ position: 'relative', overflow: 'hidden', color: '#fff', padding: '90px 0 110px', background: '#231f20' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, backgroundImage: `url("${photoUrl}")`, backgroundSize: 'cover', backgroundPosition: 'center 35%', filter: 'grayscale(.3)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(35,31,32,.45) 0%, rgba(35,31,32,.78) 70%, rgba(35,31,32,.95) 100%)' }} />
        <div className="au-container" style={{ position: 'relative', zIndex: 2, maxWidth: 880 }}>
          <window.AU.Crumbs trail={[{label:t('Home','Inicio'),route:'/'},{label:'Blog',route:'/blog'},{label:post.title}]} go={go} onDark />
          <div style={{ display: 'inline-block', marginTop: 18, padding: '6px 12px', background: c, color: '#fff', fontFamily: "'Open Sans', sans-serif", fontSize: 11, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase' }}>{post.cat}</div>
          <h1 style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(40px, 5.5vw, 68px)', lineHeight: 1.02, margin: '20px 0 22px', letterSpacing: '-0.005em' }}>{post.title}</h1>
          <p style={{ fontSize: 22, lineHeight: 1.45, color: 'rgba(255,255,255,.92)', margin: 0, maxWidth: 760 }}>{lede}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 28, paddingTop: 22, borderTop: '1px solid rgba(255,255,255,.18)', flexWrap: 'wrap' }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,.15)', border: '1px solid rgba(255,255,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 16 }}>{post.author.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{post.author}</div>
              <div style={{ fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.65)', marginTop: 2 }}>{post.date} · {post.read} {t('read','de lectura')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* BODY */}
      <section style={{ background: '#fff', padding: '80px 0' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1fr 720px 1fr', gap: 0, alignItems: 'start' }}>
          {/* Left rail: share */}
          <aside style={{ position: 'sticky', top: 100, padding: '8px 32px 0 0', textAlign: 'right' }}>
            <div style={{ fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8a8a8a', fontWeight: 700, marginBottom: 14 }}>{t('Share','Compartir')}</div>
            <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 10 }}>
              {['X','LI','FB','✉'].map((label, i) => (
                <button key={i} style={{ width: 38, height: 38, border: '1px solid #d9d9d9', background: '#fff', cursor: 'pointer', fontFamily: 'Oswald', fontWeight: 700, fontSize: 12, color: '#231f20' }}>{label}</button>
              ))}
            </div>
          </aside>
          {/* Article column */}
          <article style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 18, lineHeight: 1.7, color: '#2a2627' }}>
            <p style={{ fontSize: 22, lineHeight: 1.55, color: '#231f20', fontWeight: 600, margin: '0 0 32px', borderLeft: `4px solid ${c}`, paddingLeft: 22 }}>{lede}</p>
            {sections.map((sec, i) => (
              <div key={i} style={{ marginBottom: 36 }}>
                <h2 style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.005em', margin: '0 0 16px', color: '#231f20' }}>{sec.h}</h2>
                {sec.ps.map((p, j) => <p key={j} style={{ margin: '0 0 18px' }}>{p}</p>)}
                {i === 0 && (
                  <blockquote style={{ margin: '32px 0', padding: '24px 28px', background: '#f7f5f4', borderLeft: `4px solid ${c}`, fontFamily: 'Oswald', fontWeight: 500, fontSize: 26, lineHeight: 1.25, color: '#231f20', textTransform: 'none' }}>
                    {t('"The city is the lab. You don\'t learn Miami from a textbook — you learn it by walking into a building and asking who\'s in charge."','"La ciudad es el laboratorio. No aprendes Miami con un libro — lo aprendes entrando a un edificio y preguntando quién manda."')}
                    <div style={{ fontFamily: "'Open Sans', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#8a8a8a', marginTop: 14 }}>— {post.author}</div>
                  </blockquote>
                )}
                {i === 1 && (
                  <window.AU.Photo h={360} src={window.seedPhoto(idx+5)} pos="center" />
                )}
              </div>
            ))}
            {/* Tags */}
            <div style={{ marginTop: 40, paddingTop: 28, borderTop: '1px solid #ececec', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8a8a8a', fontWeight: 700, marginRight: 6 }}>{t('Tags','Etiquetas')}</span>
              {[post.cat, 'Atlantis University', 'Miami'].map((tag, i) => (
                <span key={i} style={{ padding: '6px 12px', background: '#f5f5f5', fontSize: 12, fontWeight: 600, color: '#231f20', borderRadius: 999 }}>{tag}</span>
              ))}
            </div>
            {/* Author bio */}
            <div style={{ marginTop: 40, padding: 28, background: '#f7f5f4', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Oswald', fontWeight: 700, fontSize: 22, flexShrink: 0 }}>{post.author.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
              <div>
                <div className="au-eyebrow" style={{ color: c }}>{t('About the author','Sobre el autor')}</div>
                <h3 style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 22, margin: '6px 0 8px' }}>{post.author}</h3>
                <p style={{ margin: 0, fontSize: 15, color: '#5a5659', lineHeight: 1.55 }}>{t(`${post.author} writes for Atlantis University on ${post.cat.toLowerCase()}, Miami's economy, and the people who shape both.`, `${post.author} escribe para Atlantis University sobre ${post.cat.toLowerCase()}, la economía de Miami y las personas que dan forma a ambas.`)}</p>
              </div>
            </div>
          </article>
          <div />
        </div>
      </section>

      {/* RELATED POSTS */}
      <section style={{ background: '#f7f5f4', padding: '70px 0' }}>
        <div className="au-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
            <div>
              <div className="au-eyebrow">{t('Keep reading','Sigue leyendo')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{t('More from the blog.','Más del blog.')}</h2>
              <hr className="au-rule" />
            </div>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/blog');}} className="au-link-arrow">{t('All posts →','Todos los artículos →')}</a>
          </div>
          <div className="au-grid-3">
            {recommend.map((p, i) => (
              <a key={p.slug} href="#" onClick={(e)=>{e.preventDefault();go('/blog/'+p.slug);}} style={{ textDecoration:'none', color:'inherit', background: '#fff' }}>
                <window.AU.Photo h={200} src={window.seedPhoto(i+3)} pos="center" label={p.cat} />
                <div style={{ padding: 22 }}>
                  <div className="au-meta">{p.date} · {p.read}</div>
                  <h3 className="au-h3" style={{ fontSize: 20, marginTop: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: '#5a5659', marginTop: 10, marginBottom: 0 }}>{p.excerpt}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <window.AU.RedCTA
        eyebrow={t('Ready to apply?','¿Listo para postular?')}
        title={t('Stop reading. Start applying.','Deja de leer. Empieza a postular.')}
        body={t('No application fee. Reply within 48 hours.','Sin costo de aplicación. Respuesta en 48 horas.')}
        primary={{ label: t('Apply now','Postula ya'), route: '/admissions/apply' }}
        secondary={{ label: t('Request info','Solicita info'), route: '/admissions' }}
        go={go}
      />
    </div>
  );
}

window.BlogPage = BlogPage;
window.BlogPost = BlogPost;
window.AdmissionsPage = AdmissionsPage;
window.FinancialAid = FinancialAid;
window.Tuition = Tuition;
window.CampusLife = CampusLife;
window.Athletics = Athletics;
window.Events = Events;
window.Gallery = Gallery;
window.AboutPage = AboutPage;
window.Leadership = Leadership;
window.Outcomes = Outcomes;
window.LanguageInstitute = LanguageInstitute;
