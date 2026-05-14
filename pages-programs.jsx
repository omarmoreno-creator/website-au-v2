// pages-programs.jsx — Programs index (P5) with filter + program detail template

const { useState: useStateP5 } = React;

function ProgramsIndex({ go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { PROGRAMS, SCHOOLS } = window.AU_DATA;
  const [level, setLevel] = useStateP5('All');
  const [school, setSchool] = useStateP5('All');
  const [modality, setModality] = useStateP5('All');
  const [q, setQ] = useStateP5('');

  const levels = ['All', 'Associate', 'Bachelors', 'Masters'];
  const schoolOpts = ['All', ...SCHOOLS.map(s => s.id)];
  const modalities = ['All', 'On campus', 'Hybrid', 'Online'];

  const filtered = PROGRAMS.filter(p =>
    (level === 'All' || p.level === level) &&
    (school === 'All' || p.school === school) &&
    (modality === 'All' || p.modality === modality) &&
    (q === '' || p.title.toLowerCase().includes(q.toLowerCase()))
  );

  const Filter = ({ label, value, setValue, options, optionLabel }) => (
    <div>
      <div className="au-label">{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {options.map(o => (
          <button key={o} onClick={() => setValue(o)} style={{
            padding: '7px 12px', fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
            background: value === o ? '#231f20' : '#fff', color: value === o ? '#fff' : '#231f20',
            border: '1px solid ' + (value === o ? '#231f20' : '#d9d9d9'), borderRadius: 999, cursor: 'pointer',
          }}>{optionLabel ? optionLabel(o) : o}</button>
        ))}
      </div>
    </div>
  );

  return (
    <div data-screen-label="Programs">
      <window.AU.PageHero src="grad-auditorium" srcPos="center 35%"
        eyebrow={t('Programs', 'Programas')}
        title={t('Our in-demand diplomas and degrees.', 'Nuestros diplomas y títulos solicitados.')}
        lede={t('14 programs across six schools. Filter by level, school, or how you want to learn.', '14 programas en seis escuelas. Filtra por nivel, escuela o modalidad.')}
        trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('Programs','Programas')}]} go={go}
      />
      <section style={{ background: '#fff', padding: '40px 0', borderBottom: '1px solid #ececec' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          <Filter label={t('Level','Nivel')} value={level} setValue={setLevel} options={levels} />
          <Filter label={t('School','Escuela')} value={school} setValue={setSchool} options={schoolOpts}
            optionLabel={(o) => o === 'All' ? 'All' : (lang==='es' ? (SCHOOLS.find(s=>s.id===o)||{}).name_es : (SCHOOLS.find(s=>s.id===o)||{}).name)} />
          <Filter label={t('Modality','Modalidad')} value={modality} setValue={setModality} options={modalities} />
          <div>
            <div className="au-label">{t('Search','Buscar')}</div>
            <input className="au-input" value={q} onChange={(e)=>setQ(e.target.value)} placeholder={t('e.g. cybersecurity','ej. ciberseguridad')} />
          </div>
        </div>
      </section>
      <section className="au-section">
        <div className="au-container">
          <div className="au-meta" style={{ marginBottom: 18 }}>{filtered.length} {t('programs','programas')}</div>
          <div className="au-grid-3">
            {filtered.map(p => {
              const s = SCHOOLS.find(x => x.id === p.school);
              return (
                <a key={p.slug} href="#" onClick={(e)=>{e.preventDefault();go('/programs/'+p.slug);}} className="au-card" style={{ borderTop: `4px solid ${s.color}`, color: '#231f20', textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="au-eyebrow" style={{ color: s.color }}>{p.level}</div>
                    {p.accel && <span className="au-tag au-tag-red">{t('Accelerated','Acelerado')}</span>}
                  </div>
                  <h3 className="au-h3" style={{ fontSize: 22, marginTop: 10 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: '#5a5659', marginTop: 10, lineHeight: 1.5 }}>{p.blurb}</p>
                  <div style={{ display: 'flex', gap: 12, marginTop: 16, fontSize: 11, color: '#8a8a8a', letterSpacing: '.06em', textTransform: 'uppercase', fontWeight: 700, flexWrap: 'wrap' }}>
                    <span>{p.length}</span><span>·</span><span>{p.modality}</span><span>·</span><span>{p.tuition}</span>
                  </div>
                </a>
              );
            })}
          </div>
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 60, color: '#8a8a8a' }}>{t('No programs match those filters.','Ningún programa coincide.')}</div>}
        </div>
      </section>
    </div>
  );
}

// ---------- Program detail data helpers ----------
function getProgramDetail(p, t) {
  // Curriculum tracks: core / electives / capstone
  const curr = {
    Masters: {
      coreLabel: t('Core curriculum','Currículo central'),
      coreCredits: '24 credits',
      coreDesc: t('Foundational graduate coursework required of all students in the program.','Cursos de posgrado fundamentales requeridos para todos los estudiantes.'),
      core: [
        t('Foundations of the Field','Fundamentos del Campo'),
        t('Applied Methods','Métodos Aplicados'),
        t('Leadership & Ethics','Liderazgo y Ética'),
        t('Quantitative Analysis','Análisis Cuantitativo'),
        t('Research & Inquiry','Investigación e Indagación'),
        t('Strategic Management','Gestión Estratégica'),
        t('Industry Practicum I','Práctica I'),
        t('Industry Practicum II','Práctica II'),
      ],
      elecLabel: t('Concentration electives','Electivas de concentración'),
      elecCredits: '9 credits',
      elecDesc: t('Choose three electives aligned with your career path.','Elige tres electivas alineadas con tu trayectoria.'),
      elec: [
        t('Specialization Track A','Pista A'),
        t('Specialization Track B','Pista B'),
        t('Specialization Track C','Pista C'),
        t('Industry Elective','Electiva de Industria'),
        t('Cross-disciplinary Elective','Electiva Interdisciplinaria'),
      ],
      capLabel: t('Capstone','Proyecto final'),
      capCredits: '3 credits',
      capDesc: t('Applied project working with a real Miami-area organization.','Proyecto aplicado con una organización real del área de Miami.'),
      cap: [t('Applied Capstone Project','Proyecto Capstone Aplicado')],
    },
    Bachelors: {
      coreLabel: t('General education + core','Educación general y núcleo'),
      coreCredits: '60 credits',
      coreDesc: t('General education and major foundations across the first two years.','Educación general y fundamentos de la carrera durante los primeros dos años.'),
      core: [
        t('Critical Thinking','Pensamiento Crítico'),
        t('College Writing','Escritura Universitaria'),
        t('College Algebra','Álgebra Universitaria'),
        t('Statistics','Estadística'),
        t('Communication','Comunicación'),
        t('Foundations of the Major','Fundamentos del Mayor'),
        t('Applied Practice I','Práctica Aplicada I'),
        t('Applied Practice II','Práctica Aplicada II'),
      ],
      elecLabel: t('Major concentration','Concentración del mayor'),
      elecCredits: '45 credits',
      elecDesc: t('Upper-division coursework in your chosen specialization.','Cursos de nivel avanzado en tu especialización.'),
      elec: [
        t('Major Concentration I','Concentración I'),
        t('Major Concentration II','Concentración II'),
        t('Industry Elective','Electiva de Industria'),
        t('Professional Seminar','Seminario Profesional'),
      ],
      capLabel: t('Senior project','Proyecto de grado'),
      capCredits: '15 credits',
      capDesc: t('Capstone, internship, and professional portfolio.','Capstone, pasantía y portafolio profesional.'),
      cap: [t('Senior Capstone Project','Proyecto de Grado'), t('Internship','Pasantía')],
    },
    Associate: {
      coreLabel: t('Core curriculum','Currículo central'),
      coreCredits: '36 credits',
      coreDesc: t('Foundational two-year coursework with general education and the major.','Cursos fundamentales de dos años con educación general y el mayor.'),
      core: [
        t('Critical Thinking','Pensamiento Crítico'),
        t('College Writing','Escritura'),
        t('College Math','Matemáticas'),
        t('Foundations of the Major','Fundamentos del Mayor'),
        t('Applied Practice','Práctica Aplicada'),
      ],
      elecLabel: t('Specialization','Especialización'),
      elecCredits: '18 credits',
      elecDesc: t('Targeted coursework that prepares you for entry-level work or transfer.','Cursos enfocados para empleo de entrada o transferencia.'),
      elec: [t('Specialization Course I','Curso de Especialización I'), t('Specialization Course II','Curso II'), t('Professional Elective','Electiva Profesional')],
      capLabel: t('Practicum','Práctica'),
      capCredits: '6 credits',
      capDesc: t('Industry practicum to apply your skills.','Práctica de industria para aplicar tus habilidades.'),
      cap: [t('Industry Practicum','Práctica de Industria')],
    },
  }[p.level];

  // Career roles per program
  const careersBySlug = {
    'stem-mba': [
      { role: 'Product Manager', ctx: t('Tech, fintech, and consumer brands across South Florida.','Tecnología, fintech y marcas en el sur de Florida.') },
      { role: 'Strategy Consultant', ctx: t('Advisory firms serving cross-border clients between U.S. and LATAM.','Consultoras que sirven clientes entre EE.UU. y LATAM.') },
      { role: 'Director of Operations', ctx: t('Logistics, retail, hospitality, and healthcare systems.','Logística, retail, hostelería y sistemas de salud.') },
      { role: 'VP, Business Development', ctx: t('Multinationals expanding into Latin American markets.','Multinacionales expandiéndose a mercados latinoamericanos.') },
      { role: 'Financial Analyst', ctx: t('Banks and investment firms in Miami\'s financial district.','Bancos e inversionistas en el distrito financiero de Miami.') },
      { role: 'Entrepreneur / Founder', ctx: t('Miami\'s growing startup ecosystem and family businesses.','Ecosistema de startups y empresas familiares en Miami.') },
    ],
    'ms-healthcare-management': [
      { role: 'Hospital Administrator', ctx: t('South Florida hospital systems and specialty clinics.','Sistemas hospitalarios y clínicas especializadas del sur de Florida.') },
      { role: 'Health Policy Analyst', ctx: t('State agencies, payers, and policy think tanks.','Agencias estatales, aseguradoras y centros de políticas.') },
      { role: 'Clinical Operations Manager', ctx: t('Multi-site provider groups and ambulatory networks.','Grupos de proveedores y redes ambulatorias.') },
      { role: 'Director, Population Health', ctx: t('Managed care organizations and ACOs.','Organizaciones de atención administrada y ACOs.') },
      { role: 'Practice Manager', ctx: t('Specialty physician groups and surgical centers.','Grupos médicos especializados y centros quirúrgicos.') },
      { role: 'Healthcare Consultant', ctx: t('Advisory firms supporting providers and payers.','Consultoras que apoyan a proveedores y aseguradoras.') },
    ],
    'ms-information-technology': [
      { role: 'IT Director', ctx: t('Mid-size enterprises and growing tech firms.','Empresas medianas y compañías tecnológicas en crecimiento.') },
      { role: 'Cloud Architect', ctx: t('AWS, Azure, and GCP migration and modernization.','Migración y modernización en AWS, Azure y GCP.') },
      { role: 'Network Engineer', ctx: t('Logistics, finance, and managed service providers.','Logística, finanzas y proveedores de servicios.') },
      { role: 'Solutions Architect', ctx: t('B2B SaaS companies and integration consultancies.','Empresas SaaS B2B y consultorías de integración.') },
      { role: 'IT Operations Lead', ctx: t('Multi-site enterprises with hybrid infrastructure.','Empresas con infraestructura híbrida.') },
      { role: 'Technical Project Manager', ctx: t('Agencies, consultancies, and product organizations.','Agencias, consultorías y organizaciones de producto.') },
    ],
    'ms-cybersecurity': [
      { role: 'Security Architect', ctx: t('Financial services and critical infrastructure firms.','Servicios financieros e infraestructura crítica.') },
      { role: 'Penetration Tester', ctx: t('Offensive security consultancies and red teams.','Consultoras ofensivas y red teams.') },
      { role: 'Incident Response Lead', ctx: t('SOCs, MDR providers, and Fortune 1000 internal teams.','SOCs, proveedores MDR y equipos internos.') },
      { role: 'Security Engineer', ctx: t('Tech companies, banks, and healthcare systems.','Empresas tecnológicas, bancos y sistemas de salud.') },
      { role: 'Compliance & GRC Lead', ctx: t('Regulated industries needing SOC2, HIPAA, PCI.','Industrias reguladas con SOC2, HIPAA, PCI.') },
      { role: 'CISO Track', ctx: t('Mid-market and emerging-growth security leadership.','Liderazgo de seguridad en mercados medianos.') },
    ],
    'ms-artificial-intelligence': [
      { role: 'ML Engineer', ctx: t('Tech firms shipping production ML systems.','Empresas tecnológicas con sistemas ML en producción.') },
      { role: 'AI Product Lead', ctx: t('B2B and consumer products embedding AI features.','Productos B2B y de consumo con funciones de IA.') },
      { role: 'Data Scientist', ctx: t('Banks, insurers, and consumer analytics teams.','Bancos, aseguradoras y equipos de analítica.') },
      { role: 'Applied Researcher', ctx: t('Industry research labs and applied R&D teams.','Laboratorios de investigación e I+D aplicada.') },
      { role: 'MLOps Engineer', ctx: t('Platform teams scaling model deployment.','Equipos de plataforma que escalan despliegue de modelos.') },
      { role: 'AI Strategist', ctx: t('Consulting firms guiding AI adoption.','Consultoras que guían la adopción de IA.') },
    ],
    'ms-computer-engineering': [
      { role: 'Embedded Systems Engineer', ctx: t('Aerospace, automotive, and IoT product companies.','Aeroespacial, automotriz y productos IoT.') },
      { role: 'Robotics Engineer', ctx: t('Industrial automation and logistics robotics.','Automatización industrial y robótica logística.') },
      { role: 'FPGA Engineer', ctx: t('Defense, telecom, and high-frequency trading.','Defensa, telecomunicaciones y trading de alta frecuencia.') },
      { role: 'Hardware/Software Engineer', ctx: t('Consumer electronics and medical devices.','Electrónica de consumo y dispositivos médicos.') },
      { role: 'Firmware Engineer', ctx: t('IoT, wearables, and connected home products.','IoT, wearables y productos del hogar conectado.') },
      { role: 'Systems Architect', ctx: t('Complex multi-domain hardware/software systems.','Sistemas hardware/software multidominio.') },
    ],
    'ms-elementary-education': [
      { role: 'Elementary Teacher', ctx: t('Public, charter, and private K-5 schools.','Escuelas K-5 públicas, charter y privadas.') },
      { role: 'Curriculum Designer', ctx: t('Districts, edtech firms, and curriculum publishers.','Distritos, empresas edtech y editoriales curriculares.') },
      { role: 'Reading Specialist', ctx: t('Literacy programs and intervention teams.','Programas de literacidad e intervención.') },
      { role: 'School Leader', ctx: t('Assistant principal and instructional coach tracks.','Subdirección y coaching instruccional.') },
      { role: 'Bilingual Educator', ctx: t('Dual-language and ESOL programs across South Florida.','Programas bilingües y ESOL del sur de Florida.') },
      { role: 'Education Program Manager', ctx: t('Nonprofits and afterschool networks.','Organizaciones sin fines de lucro y redes extracurriculares.') },
    ],
    'ms-hospitality-management': [
      { role: 'Hotel General Manager', ctx: t('Independent and brand-flag hotels in Miami.','Hoteles independientes y de marca en Miami.') },
      { role: 'F&B Director', ctx: t('Restaurant groups and resort food operations.','Grupos restauranteros y operaciones de resort.') },
      { role: 'Resort Operations Lead', ctx: t('Resorts in Miami Beach, the Keys, and the Caribbean.','Resorts en Miami Beach, los Cayos y el Caribe.') },
      { role: 'Cruise Operations', ctx: t('Royal Caribbean, NCL, and Carnival Miami HQs.','Sedes de Royal Caribbean, NCL y Carnival en Miami.') },
      { role: 'Events & Catering Director', ctx: t('Convention venues and luxury catering operators.','Centros de convenciones y operadores de catering de lujo.') },
      { role: 'Revenue Manager', ctx: t('Hotel chains and revenue-management consultancies.','Cadenas hoteleras y consultoras de revenue management.') },
    ],
  };
  const careers = careersBySlug[p.slug] || [
    { role: t('Industry Specialist','Especialista de Industria'), ctx: t('Roles aligned to your concentration.','Roles alineados a tu concentración.') },
    { role: t('Team Lead','Líder de Equipo'), ctx: t('Leadership tracks within Miami-area employers.','Trayectorias de liderazgo en empleadores del área de Miami.') },
    { role: t('Project Manager','Gerente de Proyecto'), ctx: t('Cross-functional delivery roles.','Roles de entrega multifuncionales.') },
    { role: t('Senior Practitioner','Practicante Senior'), ctx: t('Senior individual-contributor tracks.','Trayectorias senior como contribuidor individual.') },
    { role: t('Consultant','Consultor'), ctx: t('Advisory firms and independent practice.','Consultoras y práctica independiente.') },
    { role: t('Founder','Fundador'), ctx: t('Entrepreneurial paths in the Miami ecosystem.','Trayectorias emprendedoras en el ecosistema de Miami.') },
  ];

  // Why-this-program highlights
  const why = [
    { h: t('No GMAT or GRE required','Sin GMAT o GRE'), d: t('Admission is based on academics, professional experience, and a personal statement.','La admisión se basa en académicos, experiencia y declaración personal.') },
    { h: t('Built for working professionals','Diseñado para profesionales'), d: t('Evening sessions and online flexibility so you can keep a full-time job.','Sesiones nocturnas y flexibilidad en línea para mantener un trabajo de tiempo completo.') },
    { h: t('Bilingual support','Soporte bilingüe'), d: t('Faculty, advisors, and student services support students from Latin America and the Caribbean.','Docentes, asesores y servicios estudiantiles para estudiantes de Latinoamérica y el Caribe.') },
    { h: t('Small cohorts, direct access','Cohortes pequeñas'), d: t('Personal contact with faculty, peer discussion, and one-on-one academic advising.','Contacto personal con docentes, discusión entre pares y asesoría individual.') },
    { h: t('F-1 visa support','Soporte para visa F-1'), d: t('SEVP-authorized to issue Form I-20, with bilingual DSOs guiding the process.','Autorizada por SEVP para emitir el I-20, con DSOs bilingües.') },
    { h: t('Affordable, financeable tuition','Matrícula accesible'), d: t('Per-credit pricing, scholarships, federal aid, and interest-free payment plans.','Precio por crédito, becas, ayuda federal y planes sin intereses.') },
  ];

  // Why Miami highlights
  const whyMiami = [
    { h: t('U.S. gateway to Latin America','Puerta de EE.UU. a Latinoamérica'), d: t('Miami handles the largest share of U.S. trade with Latin America and the Caribbean.','Miami maneja la mayor parte del comercio de EE.UU. con Latinoamérica y el Caribe.') },
    { h: t('Bilingual business economy','Economía bilingüe'), d: t('Over 70% of Miami-Dade residents speak a language other than English at home.','Más del 70% de residentes habla otro idioma además del inglés.') },
    { h: t('Growing startup ecosystem','Ecosistema de startups'), d: t('One of the fastest-growing tech and venture capital hubs in the United States.','Uno de los hubs tecnológicos de mayor crecimiento en EE.UU.') },
    { h: t('Tax-friendly environment','Entorno fiscal favorable'), d: t('Florida has no state income tax — a meaningful advantage for graduates.','Florida no tiene impuesto estatal — una ventaja significativa.') },
  ];

  // FAQ
  const faqs = [
    { q: t(`Is the Atlantis University ${p.title} program accredited?`, `¿Está acreditado el programa ${p.title}?`),
      a: t('Yes. Atlantis University is accredited by the Accrediting Commission of Career Schools and Colleges (ACCSC) and authorized by the Florida Department of Education\'s Commission for Independent Education (License No. 3009).','Sí. Atlantis University está acreditada por ACCSC y autorizada por el Departamento de Educación de Florida (Licencia No. 3009).') },
    { q: t(`How long does the ${p.title} take to complete?`, `¿Cuánto dura el ${p.title}?`),
      a: t(`Most students complete the ${p.credits} program in ${p.length} while working. A heavier course load each term can shorten the timeline.`,`La mayoría completa el programa de ${p.credits} en ${p.length} trabajando. Una carga mayor por término acelera el tiempo.`) },
    { q: t('Do I need to take the GMAT or GRE?','¿Necesito GMAT o GRE?'),
      a: t('No. Admission is based on prior academic performance, professional experience, and a personal statement.','No. La admisión se basa en el desempeño académico previo, la experiencia profesional y una declaración personal.') },
    { q: t('Can international students enroll on an F-1 visa?','¿Pueden inscribirse estudiantes internacionales con visa F-1?'),
      a: t('Yes. Atlantis University is SEVP-authorized to issue Form I-20. The hybrid format includes in-person sessions in Doral that satisfy F-1 attendance requirements.','Sí. Atlantis está autorizada por SEVP para emitir el I-20. El formato híbrido incluye sesiones presenciales en Doral que cumplen con los requisitos F-1.') },
    { q: t('Are classes offered in the evening?','¿Hay clases nocturnas?'),
      a: t('Yes. Core courses are scheduled in the evening on the Doral campus, combined with online coursework, so you can keep working full-time.','Sí. Los cursos centrales son nocturnos en Doral, combinados con cursos en línea, para mantener un trabajo de tiempo completo.') },
    { q: t('Is the program bilingual?','¿Es bilingüe el programa?'),
      a: t('Courses are taught in English, but faculty and student services include bilingual English/Spanish staff for students from Latin America and the Caribbean.','Los cursos son en inglés, pero los docentes y servicios incluyen personal bilingüe inglés/español.') },
    { q: t('Can I transfer credits from another program?','¿Puedo transferir créditos?'),
      a: t('Atlantis University evaluates transfer credit case-by-case. Eligible students may transfer in qualifying coursework from accredited institutions.','Atlantis evalúa cada caso. Pueden transferirse créditos elegibles de instituciones acreditadas.') },
    { q: t(`How much does the ${p.title} cost?`, `¿Cuánto cuesta el ${p.title}?`),
      a: t(`Tuition for the ${p.title} is published per credit hour with a total of ${p.tuition} as the published estimate. Final cost depends on transfer credits, scholarships, and modality.`,`La matrícula del ${p.title} se publica por crédito con un estimado total de ${p.tuition}. El costo final depende de transferencias, becas y modalidad.`) },
  ];

  return { curr, careers, why, whyMiami, faqs };
}

function ProgramPage({ slug, go, lang }) {
  const t = (en, es) => lang === 'es' ? es : en;
  const { Photo, RedCTA } = window.AU;
  const { PROGRAMS, SCHOOLS } = window.AU_DATA;
  const p = PROGRAMS.find(x => x.slug === slug) || PROGRAMS[0];
  const s = SCHOOLS.find(x => x.id === p.school);
  const { curr, careers, why, whyMiami, faqs } = getProgramDetail(p, t);

  const [openFaq, setOpenFaq] = useStateP5(0);

  const related = PROGRAMS.filter(x => x.school === p.school && x.slug !== p.slug).slice(0, 3);

  const factRows = [
    [t('Degree','Título'), p.title],
    [t('Credits','Créditos'), p.credits],
    [t('Duration','Duración'), p.length],
    [t('Format','Formato'), p.modality],
    [t('Location','Ubicación'), 'Doral, Miami, FL'],
    [t('Language','Idioma'), t('English (bilingual support)','Inglés (soporte bilingüe)')],
    [t('Start dates','Inicios'), t('January · May · September','Enero · Mayo · Septiembre')],
    [t('Accreditation','Acreditación'), 'ACCSC · FL CIE 3009'],
  ];

  const highlights = [
    { l: t('Hybrid format','Formato híbrido'), d: t('Evening classes in Doral combined with online coursework.','Clases nocturnas en Doral combinadas con cursos en línea.') },
    { l: t('Built for professionals','Para profesionales'), d: t('Keep working full-time while you complete the degree.','Mantén tu trabajo mientras completas el título.') },
    { l: t('Bilingual support','Soporte bilingüe'), d: t('Faculty and advisors fluent in English and Spanish.','Docentes y asesores fluidos en inglés y español.') },
    { l: t('Latin America focus','Enfoque en Latinoamérica'), d: t("Curriculum tuned to Miami's role as the U.S. gateway to LATAM.","Currículo enfocado en Miami como puerta de entrada a LATAM.") },
  ];

  // Next start date helpers
  const nextStarts = { en: ['January 13, 2027', 'May 12, 2027', 'September 8, 2027'], es: ['13 de enero de 2027', '12 de mayo de 2027', '8 de septiembre de 2027'] };
  const nextStart = (lang === 'es' ? nextStarts.es : nextStarts.en)[0];

  return (
    <div data-screen-label={'Program: '+p.title}>
      {/* TOP ANNOUNCEMENT BANNER */}
      <div style={{ ...tb.wrap, borderBottom: `3px solid ${s.color}` }}>
        <div className="au-container" style={tb.inner}>
          <div style={tb.left}>
            <span style={{ ...tb.pill, background: s.color }}>{t('Now enrolling','Inscripciones abiertas')}</span>
            <div style={tb.facts}>
              <div style={tb.fact}>
                <span style={tb.factLabel}>{t('Next start','Próximo inicio')}</span>
                <span style={tb.factValue}>{nextStart}</span>
              </div>
              <span style={tb.divider} />
              <div style={tb.fact}>
                <span style={tb.factLabel}>{t('Format','Formato')}</span>
                <span style={tb.factValue}>{p.modality} · {p.length}</span>
              </div>
              <span style={tb.divider} />
              <div style={tb.fact}>
                <span style={tb.factLabel}>{t('Tuition','Matrícula')}</span>
                <span style={tb.factValue}>{p.tuition}</span>
              </div>
            </div>
          </div>
          <div style={tb.actions}>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/admissions');}} style={tb.linkAction}>{t('Request info','Solicita info')}</a>
            <button style={{ ...tb.cta, background: s.color }} onClick={()=>go('/admissions/apply')}>
              <span>{t('Apply now','Postula ya')}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>

      {/* HERO */}
      {(() => {
        const photoKey = (window.AU_SCHOOL_PHOTO && window.AU_SCHOOL_PHOTO[s.id]) || 'student-skyline';
        const photoUrl = (window.AU_PHOTOS && window.AU_PHOTOS[photoKey]) || '';
        const c = s.color;
        return (
      <section style={{ ...ph.hero, position: 'relative', overflow: 'hidden' }}>
        {/* Background image */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("${photoUrl}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          filter: 'grayscale(.25)',
        }} />
        {/* School-color overlay (left-heavy gradient for text legibility) */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(100deg, ${c} 0%, ${c}E6 38%, ${c}99 62%, ${c}40 100%)`,
        }} />
        {/* Subtle dark vignette at bottom */}
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(35,31,32,0) 60%, rgba(35,31,32,.35) 100%)',
        }} />
        {/* Diagonal accent stripe */}
        <div aria-hidden="true" style={{
          position: 'absolute', top: 0, right: '-10%', width: '55%', height: '100%',
          background: 'linear-gradient(115deg, transparent 0%, transparent 45%, rgba(255,255,255,.06) 45%, rgba(255,255,255,.06) 47%, transparent 47%)',
        }} />

        <div className="au-container" style={{ position: 'relative', zIndex: 2 }}>
          <window.AU.Crumbs trail={[{label: t('Home','Inicio'), route: '/'}, {label: t('Programs','Programas'), route: '/programs'}, {label: p.title}]} go={go} onDark />
          <div style={ph.heroGrid}>
            <div>
              <div style={{ ...ph.bar, background: '#fff' }} />
              <a href="#" onClick={(e)=>{e.preventDefault();go('/schools/'+s.id);}} style={{ ...ph.schoolLink, color: 'rgba(255,255,255,.92)' }}>{lang==='es'?s.name_es:s.name}</a>
              <h1 style={{ ...ph.title, color: '#fff' }}>{p.title}</h1>
              <p style={{ ...ph.lede, color: 'rgba(255,255,255,.92)' }}>{p.blurb}</p>
              <ul style={ph.highlights}>
                {highlights.map((h, i) => (
                  <li key={i} style={{ ...ph.highlightCard, background: 'rgba(255,255,255,.12)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.22)' }}>
                    <div style={{ ...ph.highlightLabel, color: '#fff' }}>{h.l}</div>
                    <div style={{ ...ph.highlightDesc, color: 'rgba(255,255,255,.85)' }}>{h.d}</div>
                  </li>
                ))}
              </ul>
              <div style={ph.ctaRow}>
                <button className="au-btn" style={{ background: '#fff', color: c, border: 0 }} onClick={()=>go('/admissions/apply')}>{t('Apply now','Postula ya')} →</button>
                <button className="au-btn" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,.6)' }} onClick={()=>go('/admissions')}>{t('Request information','Solicita información')}</button>
              </div>
              <p style={{ ...ph.authority, color: 'rgba(255,255,255,.78)', borderTop: '1px solid rgba(255,255,255,.18)' }}>{t('ACCSC-accredited · Florida CIE License No. 3009 · F-1 visa support · No GMAT or GRE required.','Acreditada por ACCSC · Licencia FL CIE No. 3009 · Soporte para visa F-1 · Sin GMAT ni GRE.')}</p>
            </div>
            <aside style={{ ...ph.factCard, background: '#fff', boxShadow: '0 30px 60px rgba(35,31,32,.25)' }}>
              <div style={{ ...ph.factTitle, color: c }}>{t('Program facts','Datos del programa')}</div>
              <dl style={{ margin: 0 }}>
                {factRows.map(([k, v], i) => (
                  <div key={i} style={ph.factRow}>
                    <dt style={ph.factDt}>{k}</dt>
                    <dd style={ph.factDd}>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>
        );
      })()}

      {/* WHY + OVERVIEW (two-col) */}
      <section style={{ background: '#fff', padding: '90px 0', borderBottom: '1px solid #ececec' }}>
        <div className="au-container">
          <div style={{ ...twocol.grid, marginBottom: 64 }}>
            <div>
              <div className="au-eyebrow" style={{ color: s.color }}>{t('Why this program','Por qué este programa')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Why choose the','Por qué elegir el')} {p.title}?</h2>
            </div>
            <div style={twocol.body}>
              <p>{t(`If you are looking for a ${p.level.toLowerCase()} program in Miami designed for international students or working professionals, Atlantis University delivers a flexible ${p.modality.toLowerCase()} format with bilingual support.`, `Si buscas un programa de ${p.level.toLowerCase()} en Miami para estudiantes internacionales o profesionales, Atlantis University ofrece un formato ${p.modality.toLowerCase()} flexible con soporte bilingüe.`)}</p>
              <p>{p.blurb}</p>
            </div>
          </div>

          <div style={twocol.grid}>
            <div>
              <div className="au-eyebrow" style={{ color: s.color }}>{t('Program overview','Resumen del programa')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{t(`A practical ${p.title} built around Miami's economy.`, `Un ${p.title} práctico construido en torno a la economía de Miami.`)}</h2>
            </div>
            <div style={twocol.body}>
              <p>{t(`The ${p.title} is a ${p.credits} ${p.level.toLowerCase()} program accredited by the Accrediting Commission of Career Schools and Colleges (ACCSC). It is delivered in a ${p.modality.toLowerCase()} format from our Doral campus, with evening sessions that fit around a full-time job.`, `El ${p.title} es un programa de ${p.credits} acreditado por ACCSC. Se imparte en formato ${p.modality.toLowerCase()} desde nuestra sede de Doral, con sesiones nocturnas que se ajustan a un trabajo de tiempo completo.`)}</p>
              <p>{t(`The curriculum combines core graduate coursework with concentration electives and a capstone project that applies what you learn to a real Miami-area organization.`, `El currículo combina cursos centrales con electivas de concentración y un proyecto capstone aplicado a una organización real del área de Miami.`)}</p>
              <p>{t('Faculty include practitioners with U.S. and Latin American industry experience. Cohorts include working professionals, recent graduates, and international students on F-1 visas — creating a bilingual, cross-border learning environment specific to South Florida.', 'Los docentes son profesionales con experiencia en EE.UU. y Latinoamérica. Las cohortes incluyen profesionales, recién graduados y estudiantes internacionales con visa F-1.')}</p>
            </div>
          </div>

          {/* Key details grid */}
          <div style={kd.wrap}>
            {factRows.map(([k, v], i) => (
              <div key={i} style={kd.row}>
                <dt style={kd.dt}>{k}</dt>
                <dd style={kd.dd}>{v}</dd>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ATLANTIS */}
      <section className="au-section" style={{ background: '#f8f7f5' }}>
        <div className="au-container">
          <div className="au-eyebrow" style={{ color: s.color }}>{t('Why Atlantis University','Por qué Atlantis University')}</div>
          <h2 className="au-h2" style={{ marginTop: 8, maxWidth: 720 }}>{t('Why choose Atlantis University for your',`Por qué elegir Atlantis University para tu`)} {p.title}?</h2>
          <p className="au-lede" style={{ marginTop: 16, maxWidth: 720, color: '#5a5659' }}>{t('Atlantis University is a Miami-based institution focused on practical, career-aligned education for working professionals and international students. Here is what makes this program different.','Atlantis University es una institución de Miami enfocada en educación práctica para profesionales y estudiantes internacionales. Esto es lo que hace diferente este programa.')}</p>
          <ul style={whyG.grid}>
            {why.map((w, i) => (
              <li key={i} style={whyG.card}>
                <div style={{ ...whyG.num, color: s.color }}>{String(i+1).padStart(2,'0')}</div>
                <h3 style={whyG.h}>{w.h}</h3>
                <p style={whyG.p}>{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MID CTA */}
      <section style={{ background: '#231f20', color: '#fff', padding: '60px 0' }}>
        <div className="au-container" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <h3 style={{ fontFamily: 'Oswald', fontWeight: 700, fontStyle: 'italic', textTransform: 'uppercase', fontSize: 32, color: '#fff', margin: 0 }}>{t('Get a personalized plan','Obtén un plan personalizado')}</h3>
            <p style={{ marginTop: 12, fontSize: 16, color: '#d9d9d9', maxWidth: 640, lineHeight: 1.6 }}>{t('Talk to a bilingual advisor about start dates, transfer credits, scholarships, and F-1 visa support tailored to your background.','Habla con un asesor bilingüe sobre fechas de inicio, transferencia de créditos, becas y visa F-1 a la medida de tu perfil.')}</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-end' }}>
            <button className="au-btn" style={{ background: '#fff', color: '#231f20' }} onClick={()=>go('/admissions')}>{t('Talk to an advisor','Habla con un asesor')} →</button>
            <button className="au-btn" style={{ background: 'transparent', color: '#fff', border: '1.5px solid #fff' }} onClick={()=>go('/admissions/apply')}>{t('Apply now','Postula ya')}</button>
          </div>
        </div>
      </section>

      {/* CAREER OUTCOMES */}
      <section className="au-section">
        <div className="au-container">
          <div className="au-eyebrow" style={{ color: s.color }}>{t('Career outcomes','Resultados profesionales')}</div>
          <h2 className="au-h2" style={{ marginTop: 8, maxWidth: 720 }}>{t('Where graduates work.','Dónde trabajan los graduados.')}</h2>
          <p className="au-lede" style={{ marginTop: 16, maxWidth: 720, color: '#5a5659' }}>{t('Roles graduates pursue, with typical employer contexts in Miami and across the U.S.','Roles que persiguen los graduados, con empleadores típicos en Miami y EE.UU.')}</p>
          <div style={careersG.grid}>
            {careers.map((c, i) => (
              <div key={i} style={{ ...careersG.card, borderTopColor: s.color }}>
                <div style={careersG.label}>{t('Role','Rol')}</div>
                <h3 style={careersG.h}>{c.role}</h3>
                <p style={careersG.p}>{c.ctx}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section style={{ background: '#f8f7f5', padding: '90px 0' }}>
        <div className="au-container">
          <div style={twocol.grid}>
            <div>
              <div className="au-eyebrow" style={{ color: s.color }}>{t('Curriculum overview','Resumen del currículo')}</div>
              <h2 className="au-h2" style={{ marginTop: 8 }}>{p.credits}, {t('three components','tres componentes')}</h2>
              <p className="au-lede" style={{ marginTop: 16, color: '#5a5659' }}>{t('Structured into core coursework, concentration electives, and a capstone. Specific course offerings vary by term.','Estructurado en cursos centrales, electivas de concentración y un capstone. La oferta varía por término.')}</p>
            </div>
            <div>
              {[
                { label: curr.coreLabel, credits: curr.coreCredits, desc: curr.coreDesc, items: curr.core },
                { label: curr.elecLabel, credits: curr.elecCredits, desc: curr.elecDesc, items: curr.elec },
                { label: curr.capLabel, credits: curr.capCredits, desc: curr.capDesc, items: curr.cap },
              ].map((block, i) => (
                <div key={i} style={cb.block}>
                  <div style={cb.head}>
                    <h3 style={cb.h}>{block.label}</h3>
                    <span style={{ ...cb.credits, color: s.color, borderColor: s.color }}>{block.credits}</span>
                  </div>
                  <p style={cb.desc}>{block.desc}</p>
                  <ul style={cb.list}>
                    {block.items.map((it, j) => (
                      <li key={j} style={cb.pill}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY MIAMI */}
      <section className="au-section">
        <div className="au-container">
          <div className="au-eyebrow" style={{ color: s.color }}>{t('Why study in Miami','Por qué estudiar en Miami')}</div>
          <h2 className="au-h2" style={{ marginTop: 8, maxWidth: 720 }}>{t('The city is part of the curriculum.','La ciudad es parte del currículo.')}</h2>
          <p className="au-lede" style={{ marginTop: 16, maxWidth: 720, color: '#5a5659' }}>{t('Miami is one of the most internationally connected business markets in the United States. Studying here gives students direct access to multinational employers, cross-border opportunities, and a bilingual workforce.','Miami es uno de los mercados más conectados internacionalmente en EE.UU. Estudiar aquí da acceso directo a empleadores multinacionales y una fuerza laboral bilingüe.')}</p>
          <div style={miamiG.grid}>
            {whyMiami.map((w, i) => (
              <div key={i} style={miamiG.card}>
                <div style={{ ...miamiG.num, color: s.color }}>0{i+1}</div>
                <h3 style={miamiG.h}>{w.h}</h3>
                <p style={miamiG.p}>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNATIONAL STUDENTS */}
      <section style={{ background: '#f8f7f5', padding: '90px 0' }}>
        <div className="au-container" style={twocol.grid}>
          <div>
            <div className="au-eyebrow" style={{ color: s.color }}>{t('International students','Estudiantes internacionales')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('F-1 visa support, end to end.','Soporte F-1 de principio a fin.')}</h2>
            <p className="au-lede" style={{ marginTop: 16, color: '#5a5659' }}>{t('Atlantis University is SEVP-authorized and supports international applicants from first inquiry through graduation. The hybrid format satisfies F-1 in-person attendance requirements.','Atlantis está autorizada por SEVP y apoya a candidatos internacionales desde la primera consulta hasta la graduación.')}</p>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/international/visa-guide');}} style={{ display: 'inline-block', marginTop: 18, color: s.color, fontWeight: 700, fontSize: 14, letterSpacing: '.06em', textTransform: 'uppercase' }}>{t('F-1 visa & I-20 process','Proceso de visa F-1 y I-20')} →</a>
          </div>
          <ul style={intl.list}>
            {[
              t('SEVP-authorized to issue Form I-20 for F-1 student visa applicants.','Autorizada por SEVP para emitir el Formulario I-20.'),
              t('Designated School Officials (DSOs) on staff to guide visa, transfer, and reinstatement cases.','DSOs en plantilla para guiar visa, transferencia y reincorporación.'),
              t('Bilingual admissions advisors for students from Latin America and the Caribbean.','Asesores de admisión bilingües para estudiantes de Latinoamérica y el Caribe.'),
              t('English proficiency accepted via TOEFL, IELTS, Duolingo, or Atlantis IEP placement.','Inglés aceptado vía TOEFL, IELTS, Duolingo o IEP de Atlantis.'),
              t('Credential evaluation guidance for international transcripts (WES, ECE, etc.).','Guía de evaluación de credenciales internacionales (WES, ECE, etc.).'),
              t('Hybrid attendance is compatible with F-1 in-person attendance requirements.','La asistencia híbrida cumple con los requisitos F-1 presenciales.'),
            ].map((it, i) => (
              <li key={i} style={intl.item}>
                <span style={{ ...intl.dot, background: s.color }} />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TUITION */}
      <section className="au-section">
        <div className="au-container" style={twocol.grid}>
          <div>
            <div className="au-eyebrow" style={{ color: s.color }}>{t('Tuition & affordability','Matrícula y accesibilidad')}</div>
            <h2 className="au-h2" style={{ marginTop: 8 }}>{t('Designed to be financeable.','Diseñado para ser financiable.')}</h2>
            <p className="au-lede" style={{ marginTop: 16, color: '#5a5659' }}>{t(`Atlantis University publishes per-credit tuition rates and offers multiple paths to make the ${p.title} affordable for working professionals and international students. The current published estimate is ${p.tuition}.`, `Atlantis publica tarifas por crédito y ofrece varias vías para hacer accesible el ${p.title}. El estimado actual es ${p.tuition}.`)}</p>
            <a href="#" onClick={(e)=>{e.preventDefault();go('/tuition');}} style={{ display: 'inline-block', marginTop: 18, color: s.color, fontWeight: 700, fontSize: 14, letterSpacing: '.06em', textTransform: 'uppercase' }}>{t('Request a personalized cost estimate','Solicita un estimado personalizado')} →</a>
          </div>
          <ul style={intl.list}>
            {[
              t('Tuition is published per credit hour. Final cost depends on transfer credits, scholarships, and your term schedule.','Matrícula publicada por crédito. El costo final depende de transferencias, becas y calendario.'),
              t('Institutional scholarships are available each term for qualifying students based on academic record and professional experience.','Becas institucionales disponibles cada término según expediente y experiencia.'),
              t('Federal financial aid (Title IV) is available to eligible U.S. citizens and permanent residents.','Ayuda federal (Title IV) disponible para ciudadanos y residentes elegibles.'),
              t('Interest-free monthly payment plans help spread the cost across each term.','Planes de pago mensuales sin intereses para distribuir el costo.'),
              t('Employer tuition reimbursement is accepted — many Miami employers reimburse up to a fixed annual amount.','Se acepta reembolso por parte del empleador — muchos en Miami reembolsan hasta un monto anual.'),
              t('Application fee waived. Registration and technology fees apply per term.','Sin cuota de aplicación. Aplican cargos de registro y tecnología por término.'),
            ].map((it, i) => (
              <li key={i} style={intl.item}>
                <span style={{ ...intl.dot, background: s.color }} />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: '#f8f7f5', padding: '90px 0' }}>
        <div className="au-container" style={{ maxWidth: 920 }}>
          <h2 className="au-h2" style={{ textAlign: 'center' }}>{p.title} — {t('Frequently asked questions','Preguntas frecuentes')}</h2>
          <hr className="au-rule" style={{ background: s.color, margin: '20px auto' }} />
          <div style={{ marginTop: 40 }}>
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={i} style={faq.item}>
                  <button onClick={()=>setOpenFaq(open ? -1 : i)} style={faq.q}>
                    <span>{f.q}</span>
                    <span style={{ ...faq.toggle, color: s.color, transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                  </button>
                  {open && <p style={faq.a}>{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RELATED PROGRAMS */}
      {related.length > 0 && (
        <section className="au-section">
          <div className="au-container">
            <div className="au-eyebrow" style={{ color: s.color }}>{t('Explore more','Explora más')}</div>
            <h2 className="au-h2" style={{ marginTop: 8, maxWidth: 720 }}>{t('Explore related programs.','Explora programas relacionados.')}</h2>
            <p className="au-lede" style={{ marginTop: 16, maxWidth: 720, color: '#5a5659' }}>{t('Compare with other programs at Atlantis University, or jump straight to admissions.','Compara con otros programas o ve directo a admisiones.')}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 40 }}>
              {related.map(r => {
                const rs = SCHOOLS.find(x => x.id === r.school);
                return (
                  <a key={r.slug} href="#" onClick={(e)=>{e.preventDefault();go('/programs/'+r.slug);}} style={{ display: 'block', padding: 28, background: '#fff', border: '1px solid #ececec', borderTop: `4px solid ${rs.color}`, textDecoration: 'none', color: '#231f20', transition: 'all 200ms' }}
                    onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 14px 30px rgba(0,0,0,.08)';}}
                    onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none';}}
                  >
                    <div className="au-eyebrow" style={{ color: rs.color, fontSize: 11 }}>{r.level}</div>
                    <h3 className="au-h3" style={{ fontSize: 18, marginTop: 8 }}>{r.title}</h3>
                    <span style={{ display: 'inline-block', marginTop: 14, fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: rs.color }}>{t('View program','Ver programa')} →</span>
                  </a>
                );
              })}
              <a href="#" onClick={(e)=>{e.preventDefault();go('/admissions');}} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 28, background: '#231f20', color: '#fff', textDecoration: 'none', minHeight: 180, transition: 'all 200ms' }}
                onMouseEnter={(e)=>{e.currentTarget.style.background='#ea1c24';}}
                onMouseLeave={(e)=>{e.currentTarget.style.background='#231f20';}}
              >
                <div>
                  <div className="au-eyebrow" style={{ color: '#fff', opacity: .8, fontSize: 11 }}>{t('Admissions','Admisiones')}</div>
                  <h3 className="au-h3" style={{ fontSize: 18, marginTop: 8, color: '#fff' }}>{t('Requirements & deadlines','Requisitos y fechas')}</h3>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#fff', marginTop: 14 }}>{t('Visit admissions','Visita admisiones')} →</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* FINAL RED CTA */}
      <RedCTA
        headline={t(`Start your ${p.title} in Miami today.`, `Comienza tu ${p.title} en Miami hoy.`)}
        sub={t('No application fee. No GMAT required. Flexible schedule for working professionals. ACCSC-accredited and F-1 visa support for international students.','Sin costo de postulación. Sin GMAT. Calendario flexible. Acreditada por ACCSC y soporte F-1.')}
        cta={t('Apply now','Postula ya')}
        onClick={()=>go('/admissions/apply')}
        lang={lang}
        quote={false}
      />
    </div>
  );
}

// ---------- Styles ----------
const tb = {
  wrap: { background: '#231f20', color: '#fff', position: 'sticky', top: 0, zIndex: 50 },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: '14px 40px', flexWrap: 'wrap' },
  left: { display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' },
  pill: { display: 'inline-block', padding: '6px 12px', fontFamily: "'Open Sans', sans-serif", fontSize: 11, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase', color: '#fff', borderRadius: 2 },
  facts: { display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' },
  fact: { display: 'flex', flexDirection: 'column', gap: 1, lineHeight: 1.2 },
  factLabel: { fontFamily: "'Open Sans', sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)' },
  factValue: { fontFamily: "'Open Sans', sans-serif", fontSize: 13, fontWeight: 700, color: '#fff' },
  divider: { width: 1, height: 26, background: 'rgba(255,255,255,.18)' },
  actions: { display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' },
  linkAction: { color: '#fff', fontFamily: "'Open Sans', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,.4)', textUnderlineOffset: 4 },
  cta: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 18px', border: 0, color: '#fff', fontFamily: "'Open Sans', sans-serif", fontSize: 12, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', cursor: 'pointer' },
};
const ph = {
  hero: { background: '#231f20', padding: '60px 0 90px', borderBottom: 0 },
  heroGrid: { display: 'grid', gridTemplateColumns: '8fr 4fr', gap: 60, marginTop: 24, alignItems: 'flex-start' },
  bar: { width: 48, height: 3, marginBottom: 16 },
  schoolLink: { fontFamily: "'Open Sans', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', textDecoration: 'none' },
  title: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'italic', textTransform: 'uppercase', fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.0, letterSpacing: '.005em', color: '#231f20', margin: '14px 0 0 0' },
  lede: { marginTop: 24, fontSize: 19, lineHeight: 1.6, color: '#5a5659', maxWidth: 600 },
  highlights: { listStyle: 'none', padding: 0, margin: '32px 0 0 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  highlightCard: { padding: '16px 18px', background: '#f8f7f5', borderLeft: '3px solid #231f20' },
  highlightLabel: { fontFamily: "'Open Sans', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 6 },
  highlightDesc: { fontSize: 14, lineHeight: 1.5, color: '#5a5659' },
  ctaRow: { display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 },
  authority: { marginTop: 20, fontSize: 12, color: '#8a8589', letterSpacing: '.04em' },
  factCard: { background: '#f8f7f5', border: '1px solid #ececec', padding: 28, position: 'sticky', top: 120 },
  factTitle: { fontFamily: "'Open Sans', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: 18, paddingBottom: 12, borderBottom: '1px solid #ececec' },
  factRow: { display: 'flex', justifyContent: 'space-between', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(35,31,32,.08)' },
  factDt: { fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#5a5659', margin: 0, flexShrink: 0 },
  factDd: { fontSize: 13, fontWeight: 500, color: '#231f20', margin: 0, textAlign: 'right' },
};
const twocol = {
  grid: { display: 'grid', gridTemplateColumns: '4fr 8fr', gap: 64 },
  body: { fontSize: 16, lineHeight: 1.7, color: '#5a5659' },
};
const kd = {
  wrap: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, marginTop: 60, border: '1px solid #ececec' },
  row: { padding: '20px 22px', borderRight: '1px solid #ececec', borderBottom: '1px solid #ececec', margin: 0 },
  dt: { fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#8a8589', margin: 0 },
  dd: { fontSize: 15, fontWeight: 600, color: '#231f20', margin: '6px 0 0 0' },
};
const whyG = {
  grid: { listStyle: 'none', padding: 0, margin: '40px 0 0 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  card: { padding: '28px 26px', background: '#fff', border: '1px solid #ececec', position: 'relative' },
  num: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 40, fontStyle: 'italic', lineHeight: 1, opacity: 0.85 },
  h: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 18, color: '#231f20', margin: '12px 0 10px 0', lineHeight: 1.2 },
  p: { fontSize: 14, lineHeight: 1.6, color: '#5a5659', margin: 0 },
};
const careersG = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 40 },
  card: { padding: 26, background: '#fff', border: '1px solid #ececec', borderTop: '4px solid' },
  label: { fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#8a8589', marginBottom: 10 },
  h: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 20, color: '#231f20', margin: 0, lineHeight: 1.2 },
  p: { fontSize: 14, lineHeight: 1.6, color: '#5a5659', margin: '12px 0 0 0' },
};
const cb = {
  block: { padding: '28px 0', borderBottom: '1px solid #ececec' },
  head: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16, marginBottom: 8 },
  h: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 22, color: '#231f20', margin: 0 },
  credits: { fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', padding: '4px 10px', border: '1px solid', borderRadius: 999 },
  desc: { fontSize: 14, color: '#5a5659', margin: '6px 0 16px 0', lineHeight: 1.6 },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: 8 },
  pill: { padding: '8px 14px', background: '#fff', border: '1px solid #d9d9d9', fontSize: 13, color: '#231f20', borderRadius: 4 },
};
const miamiG = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 40 },
  card: { padding: 28, background: '#fff', border: '1px solid #ececec', borderTop: '1px solid #ececec' },
  num: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontStyle: 'italic', fontSize: 32, lineHeight: 1, marginBottom: 12 },
  h: { fontFamily: "'Oswald', sans-serif", fontWeight: 700, textTransform: 'uppercase', fontSize: 17, color: '#231f20', margin: '0 0 10px 0', lineHeight: 1.2 },
  p: { fontSize: 14, lineHeight: 1.6, color: '#5a5659', margin: 0 },
};
const intl = {
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 },
  item: { display: 'flex', alignItems: 'flex-start', gap: 14, fontSize: 15, lineHeight: 1.6, color: '#231f20' },
  dot: { display: 'inline-block', width: 8, height: 8, borderRadius: '50%', marginTop: 8, flexShrink: 0 },
};
const faq = {
  item: { borderBottom: '1px solid #d9d9d9', padding: 0 },
  q: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '22px 0', background: 'transparent', border: 0, cursor: 'pointer', textAlign: 'left', fontFamily: "'Open Sans', sans-serif", fontSize: 17, fontWeight: 700, color: '#231f20' },
  toggle: { fontFamily: "'Oswald', sans-serif", fontSize: 26, fontWeight: 700, transition: 'transform 200ms', flexShrink: 0 },
  a: { fontSize: 15, lineHeight: 1.7, color: '#5a5659', margin: '0 0 22px 0', maxWidth: '92%' },
};

window.ProgramsIndex = ProgramsIndex;
window.ProgramPage = ProgramPage;
