// pages-international.jsx — International (P2) + 6 sub-pages

const { useState: useStateIntl } = React;

function IntlPage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo, RedCTA } = window.AU;
  const subs = [
    { route: '/international/visa-guide', t: t('Visa guide','Guía de visas'), b: t('F-1, M-1, J-1 — what you need and when.','F-1, M-1, J-1 — qué necesitas y cuándo.') },
    { route: '/international/opt-cpt', t: 'OPT & CPT', b: t('Work authorization basics for F-1 students.','Autorización laboral para estudiantes F-1.') },
    { route: '/international/tuition-payment', t: t('Tuition payment','Pago de matrícula'), b: t('Wires, plans, and currency tools.','Transferencias, planes y herramientas de moneda.') },
    { route: '/international/housing', t: t('Housing','Vivienda'), b: t('Curated partners around the Health District.','Socios cerca del Distrito de Salud.') },
    { route: '/international/student-life', t: t('Student life','Vida estudiantil'), b: t('How to land in Miami and feel at home fast.','Cómo aterrizar en Miami y sentirte como en casa.') },
    { route: '/international/apply', t: t('Apply','Postula'), b: t('Start the international application here.','Inicia tu postulación internacional aquí.') },
  ];
  return (
    <div data-screen-label="International">
      <window.AU.PageHero src="ali-graduate" srcPos="center 25%"
        eyebrow={t('International students', 'Estudiantes internacionales')}
        title={t('Welcome to your Miami.', 'Bienvenido a tu Miami.')}
        lede={t('AU has welcomed students from 40+ countries. Bilingual staff, in-house visa support, and a city that already speaks your language.', 'AU recibe estudiantes de más de 40 países. Personal bilingüe, apoyo de visa interno y una ciudad que ya habla tu idioma.')}
        trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('International','Internacional')}]} go={go}
        dark
      />
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-3">
            {subs.map((s, i) => (
              <a key={s.route} href="#" onClick={(e)=>{e.preventDefault();go(s.route);}} className="au-card" style={{ textDecoration: 'none', color: '#231f20', display: 'block', borderTop: '4px solid #ea1c24' }}>
                <h3 className="au-h3" style={{ fontSize: 22 }}>{s.t}</h3>
                <p style={{ fontSize: 14, color: '#5a5659', marginTop: 12 }}>{s.b}</p>
                <div className="au-link-arrow" style={{ marginTop: 14 }}>{t('Learn more','Saber más')} →</div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#f5f5f5' }} className="au-section">
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="au-eyebrow">{t('How we support you','Cómo te apoyamos')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('From visa to graduation.','De la visa al título.')}</h2>
            <hr className="au-rule" />
            {[
              [t('Pre-arrival', 'Antes de llegar'), t('Acceptance, I-20, and visa interview prep.','Aceptación, I-20 y preparación de entrevista.')],
              [t('Landing', 'Llegada'), t('Airport pickup, SIM, banking, and orientation.','Recogida en aeropuerto, SIM, banco y orientación.')],
              [t('Studying', 'Estudios'), t('Bilingual advising and academic coaching.','Asesoría bilingüe y coaching académico.')],
              [t('Working', 'Trabajo'), t('CPT and OPT advising and employer network.','Asesoría CPT, OPT y red de empleadores.')],
            ].map(([h, b], i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: 16, padding: '18px 0', borderBottom: '1px solid #d9d9d9' }}>
                <div style={{ fontFamily: 'Oswald', fontWeight: 700, fontSize: 32, color: '#ea1c24' }}>0{i+1}</div>
                <div>
                  <div style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 18 }}>{h}</div>
                  <div style={{ fontSize: 14, color: '#5a5659', marginTop: 4 }}>{b}</div>
                </div>
              </div>
            ))}
          </div>
          <Photo h={520} src="ali-graduate" pos="center 30%" label={t('Office of International Affairs','Oficina de Asuntos Internacionales')} />
        </div>
      </section>
      <RedCTA headline={t('Bring your passport. We\'ll bring the rest.','Trae tu pasaporte. Nosotros traemos lo demás.')} onClick={()=>go('/international/apply')} cta={t('Start international application →','Inicia tu postulación →')} lang={lang} />
    </div>
  );
}

function VisaGuide({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const visas = [
    { v: 'F-1', d: t('Academic students enrolled full-time in degree programs.','Estudiantes académicos a tiempo completo en programas de grado.'), w: t('Most AU students','La mayoría de estudiantes AU') },
    { v: 'M-1', d: t('Vocational or non-academic students.','Estudiantes vocacionales o no académicos.'), w: t('Some certificate students','Algunos estudiantes de certificado') },
    { v: 'J-1', d: t('Exchange visitors and short-term scholars.','Visitantes de intercambio y académicos.'), w: t('Visiting scholars','Académicos visitantes') },
  ];
  return (
    <div data-screen-label="Visa guide">
      <window.AU.PageHero
        eyebrow={t('International','Internacional')}
        title={t('The visa guide.','La guía de visas.')}
        lede={t('In plain English (and Spanish). The visas you might need to study at AU.','En español claro (y en inglés). Las visas que podrías necesitar.')}
        trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('International','Internacional'), route: '/international'}, {label: t('Visa guide','Guía de visas')}]} go={go}
      />
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-3">
            {visas.map(x => (
              <div key={x.v} className="au-card" style={{ borderTop: '4px solid #ea1c24' }}>
                <h3 className="au-h3">{x.v}</h3>
                <p style={{ fontSize: 14, color: '#5a5659', marginTop: 12 }}>{x.d}</p>
                <div className="au-meta" style={{ marginTop: 14 }}>{x.w}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 60, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
            <div>
              <div className="au-eyebrow">{t('Step by step','Paso a paso')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{t('From accepted to landing.','De aceptado a aterrizar.')}</h2>
              <hr className="au-rule" />
              {['Acceptance & I-20','SEVIS fee','Visa appointment','Document prep','Interview','Travel & port of entry'].map((s, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: '1px solid #ececec', display: 'flex', gap: 16 }}>
                  <div style={{ fontFamily: 'Oswald', fontWeight: 700, color: '#ea1c24', fontSize: 20, width: 40 }}>0{i+1}</div>
                  <div style={{ fontSize: 16 }}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#231f20', color: '#fff', padding: 32 }}>
              <div className="au-eyebrow" style={{ color: '#ea1c24' }}>{t('Need help?','¿Necesitas ayuda?')}</div>
              <h3 className="au-h3" style={{ color: '#fff', marginTop: 8 }}>{t('Talk to a DSO','Habla con un DSO')}</h3>
              <p style={{ fontSize: 14, color: '#d9d9d9', marginTop: 12, lineHeight: 1.6 }}>{t('Our Designated School Officials are bilingual and available year-round.','Nuestros oficiales designados son bilingües y están disponibles todo el año.')}</p>
              <div style={{ fontSize: 14, color: '#fff', marginTop: 18 }}>international@atlantisuniversity.edu</div>
              <div style={{ fontSize: 14, color: '#fff' }}>+1 (305) 351-0000 ×2</div>
              <button className="au-btn au-btn-primary" style={{ marginTop: 20 }} onClick={()=>go('/international/apply')}>{t('Start application','Iniciar postulación')} →</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function OptCpt({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return (
    <div data-screen-label="OPT/CPT">
      <window.AU.PageHero eyebrow={t('International','Internacional')} title="OPT & CPT" lede={t('Work in the U.S. while you study and after you graduate. Here\'s how.','Trabaja en EE.UU. durante y después de tus estudios. Así funciona.')}
        trail={[{label:t('Home','Inicio'),route:'/'},{label:t('International','Internacional'),route:'/international'},{label:'OPT & CPT'}]} go={go}/>
      <section className="au-section"><div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {[
          { h: 'CPT', sub: t('Curricular Practical Training','Capacitación Práctica Curricular'), pts: [t('During your program','Durante el programa'), t('Tied to a course or curriculum requirement','Vinculado a un curso o requisito'), t('Part-time or full-time','Tiempo parcial o completo'), t('Eligible after one academic year','Elegible tras un año académico')] },
          { h: 'OPT', sub: t('Optional Practical Training','Entrenamiento Práctico Opcional'), pts: [t('Up to 12 months after graduation','Hasta 12 meses tras graduarte'), t('STEM extension: +24 months','Extensión STEM: +24 meses'), t('Direct in your field of study','Directo en tu campo de estudio'), t('Apply 90 days before grad','Aplica 90 días antes')] },
        ].map(b => (
          <div key={b.h} className="au-card" style={{ borderTop: '4px solid #ea1c24', padding: 32 }}>
            <h2 className="au-h2" style={{ fontSize: 56, color: '#ea1c24' }}>{b.h}</h2>
            <div style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 18, marginTop: 6 }}>{b.sub}</div>
            <hr className="au-rule" style={{ width: 40 }} />
            <ul style={{ listStyle: 'none', padding: 0, marginTop: 12 }}>
              {b.pts.map((p, i) => <li key={i} style={{ padding: '10px 0', borderBottom: '1px solid #ececec', fontSize: 14 }}><span style={{ color: '#ea1c24', fontWeight: 700, marginRight: 8 }}>→</span>{p}</li>)}
            </ul>
          </div>
        ))}
      </div></section>
    </div>
  );
}

function SimplePage({ title, eyebrow, lede, trail, go, lang, body, accent }) {
  return (
    <div data-screen-label={title}>
      <window.AU.PageHero eyebrow={eyebrow} title={title} lede={lede} trail={trail} go={go} accent={accent} />
      <section className="au-section"><div className="au-container">{body}</div></section>
    </div>
  );
}

function TuitionPayment({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <SimplePage
    title={t('Tuition payment','Pago de matrícula')}
    eyebrow={t('International','Internacional')}
    lede={t('Three ways to pay your AU tuition from anywhere in the world.','Tres formas de pagar tu matrícula desde cualquier lugar del mundo.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('International','Internacional'),route:'/international'},{label:t('Tuition payment','Pago de matrícula')}]}
    go={go}
    body={
      <div className="au-grid-3">
        {[
          [t('International wire','Transferencia internacional'), t('Partner with Flywire to send tuition in your local currency.','Alianza con Flywire para enviar la matrícula en tu moneda.')],
          [t('Payment plans','Planes de pago'), t('Split tuition across the term. No interest with auto-pay.','Divide la matrícula en el periodo. Sin interés con pago automático.')],
          [t('Sponsor billing','Facturación a patrocinador'), t('Government, employer, and embassy sponsorships welcome.','Patrocinios de gobiernos, empleadores y embajadas.')],
        ].map(([h, b], i) => (
          <div key={i} className="au-card" style={{ borderTop: '4px solid #ea1c24' }}>
            <h3 className="au-h3" style={{ fontSize: 22 }}>{h}</h3>
            <p style={{ fontSize: 14, color: '#5a5659', marginTop: 12 }}>{b}</p>
          </div>
        ))}
      </div>
    } />;
}
function Housing({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <SimplePage
    title={t('Housing','Vivienda')}
    eyebrow={t('International','Internacional')}
    lede={t('AU does not run dorms. We do partner with vetted housing providers within walking and shuttle distance of campus.','AU no opera dormitorios. Trabajamos con proveedores cerca del campus.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('International','Internacional'),route:'/international'},{label:t('Housing','Vivienda')}]}
    go={go}
    body={
      <div className="au-grid-3">
        {['Studio · 1mi from campus','2BR shared · Health District','Furnished short-stay · Brickell'].map((tt, i) => {
          const pics = ['student-skyline','building','vr'];
          return (
          <div key={i}>
            <window.AU.Photo h={220} src={pics[i]} pos="center" />
            <h3 className="au-h3" style={{ fontSize: 20, marginTop: 14 }}>{tt}</h3>
            <p style={{ fontSize: 14, color: '#5a5659', marginTop: 8 }}>$1,200 – $2,400/mo · {t('Partner-managed','Administrado por socio')}</p>
          </div>
          );
        })}
      </div>
    } />;
}
function StudentLife({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <SimplePage
    title={t('Student life','Vida estudiantil')}
    eyebrow={t('International','Internacional')}
    lede={t('Your first 30 days, your first semester, your first Miami summer — here\'s how to find your people.','Tus primeros 30 días, tu primer semestre, tu primer verano en Miami.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:t('International','Internacional'),route:'/international'},{label:t('Student life','Vida')}]}
    go={go}
    body={
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 40 }}>
        <window.AU.Photo h={400} src="grad-auditorium" pos="center 35%" />
        <div>
          {[t('International student club','Club internacional'),t('Spanish & Portuguese speakers groups','Grupos hispanohablantes'),t('Faith communities','Comunidades de fe'),t('Athletics intramurals','Deportes internos'),t('Career fairs','Ferias profesionales')].map((x,i) => (
            <div key={i} style={{ padding:'16px 0', borderBottom:'1px solid #ececec', fontSize: 16 }}><span style={{ color: '#ea1c24', fontWeight: 700, marginRight: 10 }}>→</span>{x}</div>
          ))}
        </div>
      </div>
    } />;
}

function ApplyPage({ go, lang, intl = false }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const [step, setStep] = useStateIntl(1);
  const [form, setForm] = useStateIntl({ first:'', last:'', email:'', phone:'', country:'', school:'business', level:'Bachelors', start:'Fall 2026' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const next = () => setStep(Math.min(4, step+1));
  const prev = () => setStep(Math.max(1, step-1));
  return (
    <div data-screen-label="Apply">
      <window.AU.PageHero
        eyebrow={intl ? t('International apply','Postulación internacional') : t('Admissions','Admisiones')}
        title={t('Apply to Atlantis.','Postula a Atlantis.')}
        lede={t('Three minutes. An advisor reaches out within one business day.','Tres minutos. Un asesor te contacta en un día hábil.')}
        trail={intl ? [{label:t('Home','Inicio'),route:'/'},{label:t('International','Internacional'),route:'/international'},{label:t('Apply','Postula')}] : [{label:t('Home','Inicio'),route:'/'},{label:t('Admissions','Admisiones')}]}
        go={go}
      />
      <section className="au-section" style={{ background: '#f5f5f5' }}>
        <div className="au-container" style={{ maxWidth: 800 }}>
          {/* Progress */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            {[1,2,3,4].map(n => (
              <div key={n} style={{ flex: 1, height: 4, background: n <= step ? '#ea1c24' : '#d9d9d9' }} />
            ))}
          </div>
          <div className="au-meta" style={{ marginBottom: 8 }}>{t('Step','Paso')} {step} / 4</div>
          <div style={{ background: '#fff', border: '1px solid #ececec', padding: 36, borderRadius: 4 }}>
            {step === 1 && (<div>
              <h2 className="au-h2" style={{ fontSize: 32 }}>{t('Tell us who you are.','Dinos quién eres.')}</h2>
              <hr className="au-rule" />
              <div className="au-grid-2" style={{ marginTop: 16 }}>
                <div><div className="au-label">{t('First name','Nombre')}</div><input className="au-input" value={form.first} onChange={set('first')}/></div>
                <div><div className="au-label">{t('Last name','Apellido')}</div><input className="au-input" value={form.last} onChange={set('last')}/></div>
                <div><div className="au-label">Email</div><input className="au-input" type="email" value={form.email} onChange={set('email')}/></div>
                <div><div className="au-label">{t('Phone','Teléfono')}</div><input className="au-input" value={form.phone} onChange={set('phone')}/></div>
                {intl && <div style={{ gridColumn:'1/-1' }}><div className="au-label">{t('Country of citizenship','País de ciudadanía')}</div><input className="au-input" value={form.country} onChange={set('country')}/></div>}
              </div>
            </div>)}
            {step === 2 && (<div>
              <h2 className="au-h2" style={{ fontSize: 32 }}>{t('What do you want to study?','¿Qué quieres estudiar?')}</h2>
              <hr className="au-rule" />
              <div className="au-grid-2" style={{ marginTop: 16 }}>
                <div><div className="au-label">{t('School','Escuela')}</div>
                  <select className="au-input" value={form.school} onChange={set('school')}>
                    {window.AU_DATA.SCHOOLS.map(s => <option key={s.id} value={s.id}>{lang==='es'?s.name_es:s.name}</option>)}
                  </select></div>
                <div><div className="au-label">{t('Level','Nivel')}</div>
                  <select className="au-input" value={form.level} onChange={set('level')}>
                    {['Associate','Bachelors','Masters','Continuing Ed'].map(s => <option key={s}>{s}</option>)}
                  </select></div>
              </div>
            </div>)}
            {step === 3 && (<div>
              <h2 className="au-h2" style={{ fontSize: 32 }}>{t('When do you want to start?','¿Cuándo quieres empezar?')}</h2>
              <hr className="au-rule" />
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
                {['Fall 2026','Spring 2027','Summer 2027','Fall 2027'].map(s => (
                  <button key={s} onClick={()=>setForm({...form, start: s})} style={{ padding: '14px 22px', fontSize: 14, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', background: form.start === s ? '#ea1c24' : '#fff', color: form.start === s ? '#fff' : '#231f20', border: '1px solid ' + (form.start === s ? '#ea1c24' : '#d9d9d9'), borderRadius: 4, cursor: 'pointer' }}>{s}</button>
                ))}
              </div>
            </div>)}
            {step === 4 && (<div>
              <h2 className="au-h2" style={{ fontSize: 32 }}>{t('Welcome, future Atlantean.','Bienvenido, futuro Atlante.')}</h2>
              <hr className="au-rule" />
              <p style={{ fontSize: 16, color: '#5a5659', marginTop: 14 }}>{t('Thank you','Gracias')}, <strong>{form.first || 'friend'}</strong>. {t('An advisor from the','Un asesor de la')} {window.AU_DATA.SCHOOLS.find(s=>s.id===form.school).name} {t('school will reach out within one business day.','te contactará en un día hábil.')}</p>
              <div style={{ marginTop: 24, display:'flex', gap:12 }}>
                <button className="au-btn au-btn-primary" onClick={()=>go('/')}>{t('Back to home','Inicio')} →</button>
                <button className="au-btn au-btn-outline" onClick={()=>go('/programs')}>{t('Browse programs','Ver programas')}</button>
              </div>
            </div>)}
            {step < 4 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
                <button className="au-btn au-btn-outline" onClick={prev} disabled={step===1} style={{ opacity: step===1?0.4:1, pointerEvents: step===1?'none':'auto' }}>← {t('Back','Atrás')}</button>
                <button className="au-btn au-btn-primary" onClick={next}>{step === 3 ? t('Submit','Enviar') : t('Next','Siguiente')} →</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

window.IntlPage = IntlPage;
window.VisaGuide = VisaGuide;
window.OptCpt = OptCpt;
window.TuitionPayment = TuitionPayment;
window.Housing = Housing;
window.StudentLife = StudentLife;
window.ApplyPage = ApplyPage;
window.SimplePage = SimplePage;
