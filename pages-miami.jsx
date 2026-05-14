// pages-miami.jsx — Miami P3 + sub-pages

function MiamiPage({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo, RedCTA } = window.AU;
  return (
    <div data-screen-label="Miami">
      <window.AU.PageHero src="building" srcPos="center 60%"
        eyebrow="Miami"
        title={t('A campus in the room where it happens.', 'Un campus donde todo sucede.')}
        lede={t('Two miles from the financial district. One mile from Wynwood. Inside the largest hospital district in the southeast.', 'A dos millas del distrito financiero. A una milla de Wynwood. Dentro del mayor distrito hospitalario del sureste.')}
        trail={[{label:t('Home','Inicio'),route:'/'},{label:'Miami'}]} go={go}
      />
      <section className="au-section">
        <div className="au-container">
          <div className="au-grid-4">
            {[
              {h: t('Why Miami','¿Por qué Miami?'), r: '/miami/why-miami', a: '#ea1c24'},
              {h: t('Tech ecosystem','Ecosistema tech'), r: '/miami/tech-ecosystem', a: '#00abe9'},
              {h: t('Partnerships','Alianzas'), r: '/miami/partnerships', a: '#30a049'},
              {h: t('Neighborhoods','Barrios'), r: '/miami/neighborhoods', a: '#ea7924'},
            ].map(x => (
              <a key={x.r} href="#" onClick={(e)=>{e.preventDefault();go(x.r);}} className="au-card" style={{ borderTop: `4px solid ${x.a}`, color: '#231f20', textDecoration: 'none', display: 'block' }}>
                <h3 className="au-h3" style={{ fontSize: 20 }}>{x.h}</h3>
                <div className="au-link-arrow" style={{ marginTop: 16, color: x.a }}>{t('Explore','Explora')} →</div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section style={{ background: '#231f20', color: '#fff' }} className="au-section">
        <div className="au-container">
          <div className="au-eyebrow" style={{ color: '#ea1c24' }}>{t('By the numbers','En cifras')}</div>
          <h2 className="au-h2" style={{ marginTop: 8, color: '#fff' }}>{t('The 10-square-miles around campus.','Las 10 millas cuadradas alrededor del campus.')}</h2>
          <hr className="au-rule" style={{ background: '#fff' }} />
          <div className="au-grid-4" style={{ marginTop: 24 }}>
            {[['3', t('Major hospital systems','Sistemas hospitalarios')],['$28B', t('Health district output','Producción del distrito')],['$1.5B', t('VC raised in Miami (2025)','VC en Miami (2025)')],['70%', t('Bilingual residents','Residentes bilingües')]].map(([n,l],i)=>(
              <div key={i}>
                <div style={{ fontFamily:'Oswald', fontWeight:700, fontSize: 64, color: '#ea1c24', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: 13, letterSpacing:'.06em', textTransform:'uppercase', color: '#d9d9d9', fontWeight: 700, marginTop: 8 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <RedCTA headline={t('Miami doesn\'t simulate the work. It is the work.','Miami no simula el trabajo. Es el trabajo.')} onClick={()=>go('/admissions')} lang={lang} />
    </div>
  );
}

function WhyMiami({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  return <window.SimplePage
    title={t('Why Miami.','¿Por qué Miami?')}
    eyebrow="Miami"
    lede={t('Three reasons our students never want to leave: the city, the work, the people.','Tres razones por las que no quieren irse: la ciudad, el trabajo, la gente.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:'Miami',route:'/miami/why-miami'},{label:t('Why Miami','¿Por qué Miami?')}]}
    go={go} body={
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 40 }}>
        {[
          {h: t('A bilingual market','Un mercado bilingüe'), b: t('Spanish, Portuguese, Haitian Creole — Miami is the gateway to Latin America and a market in itself.','Español, portugués, creole — Miami es la puerta a Latinoamérica y un mercado en sí.'), a: '#702e84'},
          {h: t('A health capital','Capital de la salud'), b: t('Three major hospital systems within walking distance create a clinical pipeline you won\'t find anywhere else.','Tres sistemas hospitalarios a pasos crean un flujo clínico único.'), a: '#30a049'},
          {h: t('A tech belt','Cinturón tech'), b: t('From Miami Tech Week to permanent outposts of every big tech firm — Miami is the third coast.','De Miami Tech Week a sedes permanentes de toda gran tech — Miami es la tercera costa.'), a: '#00abe9'},
          {h: t('A creative engine','Motor creativo'), b: t('Wynwood, Art Basel, Telemundo, Univision — culture is an industry here.','Wynwood, Art Basel, Telemundo, Univision — la cultura es industria.'), a: '#ea7924'},
        ].map((x,i)=>{
          const pics = ['ali-graduate','ai-classroom','vr','student-skyline'];
          return (
          <div key={i}>
            <window.AU.Photo h={260} src={pics[i]} pos="center 30%" />
            <h3 className="au-h3" style={{ marginTop: 16 }}>{x.h}</h3>
            <p style={{ fontSize: 15, color: '#5a5659', marginTop: 10 }}>{x.b}</p>
          </div>
          );
        })}
      </div>
    } />;
}

function TechEcosystem({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const firms = ['Founders Fund', 'a16z (Miami office)', 'SoftBank LATAM', 'Reefer Tech', 'Magic Leap', 'Reef', 'Papa', 'Lennar Ventures'];
  return <window.SimplePage
    title={t('The Miami tech ecosystem.','El ecosistema tech de Miami.')}
    eyebrow="Miami"
    lede={t('Venture firms, accelerators, and big-tech outposts within shuttle distance of campus.','Firmas de VC, aceleradoras y sedes tech a pocos minutos del campus.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:'Miami',route:'/miami/why-miami'},{label:t('Tech ecosystem','Ecosistema tech')}]}
    go={go} body={
      <>
        <div className="au-grid-4">
          {firms.map(f => <div key={f} className="au-card" style={{ borderTop: '4px solid #00abe9' }}><div style={{ fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 18 }}>{f}</div><div className="au-meta" style={{ marginTop: 8 }}>Miami</div></div>)}
        </div>
        <div style={{ marginTop: 60, background: '#231f20', color: '#fff', padding: 40 }}>
          <h3 className="au-h3" style={{ color: '#fff' }}>{t('Capstones with real companies.','Capstones con empresas reales.')}</h3>
          <p style={{ fontSize: 16, color: '#d9d9d9', marginTop: 12, maxWidth: 600 }}>{t('Every master\'s student ships a capstone with a Miami employer. Every. One.','Cada estudiante de máster entrega un capstone con un empleador de Miami. Cada uno.')}</p>
        </div>
      </>
    } />;
}

function Partnerships({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { PARTNERS } = window.AU_DATA;
  return <window.SimplePage
    title={t('Partnerships.','Alianzas.')}
    eyebrow="Miami"
    lede={t('Where our students intern, capstone, and get hired.','Dónde nuestros estudiantes hacen prácticas, capstones y son contratados.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:'Miami',route:'/miami/why-miami'},{label:t('Partnerships','Alianzas')}]}
    go={go} body={
      <div style={{ display:'flex', flexWrap:'wrap', gap: 16 }}>
        {PARTNERS.map(p => <div key={p} style={{ padding:'18px 24px', border:'1px solid #d9d9d9', fontFamily: 'Oswald', fontWeight: 700, textTransform: 'uppercase', fontSize: 18 }}>{p}</div>)}
      </div>
    } />;
}

function Neighborhoods({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { NEIGHBORHOODS } = window.AU_DATA;
  return <window.SimplePage
    title={t('Miami neighborhoods.','Barrios de Miami.')}
    eyebrow="Miami"
    lede={t('Four neighborhoods worth knowing — and they\'re all in your daily orbit.','Cuatro barrios que vale la pena conocer — todos en tu órbita diaria.')}
    trail={[{label:t('Home','Inicio'),route:'/'},{label:'Miami',route:'/miami/why-miami'},{label:t('Neighborhoods','Barrios')}]}
    go={go} body={
      <div className="au-grid-2">
        {NEIGHBORHOODS.map((n,i) => {
          const pics = ['building','student-skyline','grad-hug','ai-classroom'];
          return (
          <div key={n.id} className="au-card" style={{ padding: 0, borderTop: `4px solid ${n.accent}` }}>
            <window.AU.Photo h={240} src={pics[i]} pos="center 40%" label={n.name} />
            <div style={{ padding: 24 }}>
              <h3 className="au-h3" style={{ fontSize: 24 }}>{n.name}</h3>
              <p style={{ fontSize: 15, color: '#5a5659', marginTop: 10 }}>{n.blurb}</p>
            </div>
          </div>
          );
        })}
      </div>
    } />;
}

window.MiamiPage = MiamiPage;
window.WhyMiami = WhyMiami;
window.TechEcosystem = TechEcosystem;
window.Partnerships = Partnerships;
window.Neighborhoods = Neighborhoods;
