// data.jsx — All site content (EN/ES) and shared data structures.

const SCHOOLS = [
  { id: 'business',    name: 'Business',           name_es: 'Negocios',           color: '#00abe9', tagline: 'Lead markets. Build companies.', tagline_es: 'Lidera mercados. Construye empresas.' },
  { id: 'health-nursing', name: 'Health & Nursing', name_es: 'Salud y Enfermería', color: '#30a049', tagline: 'Clinic-ready from day one.', tagline_es: 'Listos para la clínica desde el día uno.' },
  { id: 'ai-engineering', name: 'AI & Engineering', name_es: 'IA e Ingeniería',  color: '#ea7924', tagline: 'Design the systems that move cities.', tagline_es: 'Diseña los sistemas que mueven ciudades.' },
  { id: 'education',   name: 'Education',          name_es: 'Educación',          color: '#fcb62b', tagline: 'Teach like a non-conformist.', tagline_es: 'Enseña como un inconformista.' },
  { id: 'continuing-ed', name: 'Continuing Education', name_es: 'Educación Continua', color: '#ea1c24', tagline: 'Upskill on your schedule.', tagline_es: 'Avanza a tu propio ritmo.' },
  { id: 'language-institute', name: 'Language Institute', name_es: 'Instituto de Idiomas', color: '#702e84', tagline: 'Bilingual by design.', tagline_es: 'Bilingüe por diseño.' },
];

const PROGRAMS = [
  // Master's
  { slug: 'stem-mba', level: 'Masters', school: 'business', title: 'STEM MBA', length: '18 months', credits: '36 credits', modality: 'Hybrid', tuition: '$28,400', accel: true, blurb: 'A STEM-designated MBA built for technical leaders moving into the executive lane.' },
  { slug: 'ms-healthcare-management', level: 'Masters', school: 'health-nursing', title: 'MS in Healthcare Management', length: '18 months', credits: '36 credits', modality: 'Online', tuition: '$24,900', accel: true, blurb: 'Run hospitals, clinics, and digital health companies. Built with Miami\'s health system.' },
  { slug: 'ms-information-technology', level: 'Masters', school: 'ai-engineering', title: 'MS in Information Technology', length: '18 months', credits: '36 credits', modality: 'Hybrid', tuition: '$25,600', accel: false, blurb: 'Architect the cloud, secure the network, lead the IT org.' },
  { slug: 'ms-cybersecurity', level: 'Masters', school: 'ai-engineering', title: 'MS in Cybersecurity', length: '18 months', credits: '36 credits', modality: 'Hybrid', tuition: '$27,200', accel: false, blurb: 'Hands-on red/blue team labs. Industry certs baked into the curriculum.' },
  { slug: 'ms-artificial-intelligence', level: 'Masters', school: 'ai-engineering', title: 'MS in Artificial Intelligence', length: '20 months', credits: '40 credits', modality: 'Hybrid', tuition: '$29,800', accel: false, blurb: 'Build, deploy, and govern modern AI systems. Capstone with a real Miami employer.' },
  { slug: 'ms-computer-engineering', level: 'Masters', school: 'ai-engineering', title: 'MS in Computer Engineering', length: '20 months', credits: '40 credits', modality: 'On campus', tuition: '$28,000', accel: false, blurb: 'Hardware/software co-design from sensors to systems.' },
  { slug: 'ms-elementary-education', level: 'Masters', school: 'education', title: 'MS in Elementary Education', length: '18 months', credits: '36 credits', modality: 'Online', tuition: '$22,400', accel: true, blurb: 'Florida-aligned licensure track. Practicum in Miami-Dade schools.' },
  { slug: 'ms-hospitality-management', level: 'Masters', school: 'business', title: 'MS in Hospitality Management', length: '18 months', credits: '36 credits', modality: 'Hybrid', tuition: '$24,000', accel: true, blurb: 'Run resorts, restaurants, and experiences in the world\'s hospitality capital.' },
  // Bachelor's
  { slug: 'bs-business-administration', level: 'Bachelors', school: 'business', title: 'BS in Business Administration', length: '36 months', credits: '120 credits', modality: 'On campus', tuition: '$58,800', accel: false, blurb: 'A modern, data-fluent business core. Concentrations in finance, marketing, and ops.' },
  { slug: 'bs-information-technology', level: 'Bachelors', school: 'ai-engineering', title: 'BS in Information Technology', length: '36 months', credits: '120 credits', modality: 'Hybrid', tuition: '$60,200', accel: false, blurb: 'Networks, cloud, and security — the practical IT degree employers ask for.' },
  { slug: 'bs-computer-engineering', level: 'Bachelors', school: 'ai-engineering', title: 'BS in Computer Engineering', length: '48 months', credits: '128 credits', modality: 'On campus', tuition: '$62,400', accel: false, blurb: 'Hardware-meets-software. Embedded systems, robotics, and modern computing.' },
  { slug: 'bs-sports-management', level: 'Bachelors', school: 'business', title: 'BS in Sports Management', length: '36 months', credits: '120 credits', modality: 'On campus', tuition: '$57,600', accel: false, blurb: 'Sports, esports, entertainment — Miami is the front row.' },
  // Associate
  { slug: 'as-business-administration', level: 'Associate', school: 'business', title: 'AS in Business Administration', length: '24 months', credits: '60 credits', modality: 'On campus', tuition: '$28,800', accel: true, blurb: 'A business foundation that stacks straight into the BS.' },
  { slug: 'as-international-business', level: 'Associate', school: 'business', title: 'AS in International Business', length: '24 months', credits: '60 credits', modality: 'Hybrid', tuition: '$29,400', accel: true, blurb: 'Bilingual coursework. Latin-American business in a Latin-American city.' },
];

const FACULTY = [
  { name: 'Dr. Elena Ruiz', role: 'Chair, School of Health & Nursing', quote: "I bring the clinic into the classroom. My students leave ready to work, not just ready to test.", school: 'health-nursing' },
  { name: 'Marco Velásquez', role: 'Director, AI & Engineering', quote: "We don't teach frameworks. We teach engineers who can pick up any framework and ship.", school: 'ai-engineering' },
  { name: 'Prof. Ana Delgado', role: 'Director, Language Institute', quote: "Bilingual isn't a skill we add on. It's how we think.", school: 'language-institute' },
  { name: 'Dr. James Okafor', role: 'Dean, School of Business', quote: "Miami is a market, not a metaphor. Our MBA students close deals before they graduate.", school: 'business' },
];

const POSTS = [
  { slug: 'why-miami-tech', title: 'Why every AU student should know Miami\'s tech scene', date: 'Apr 22, 2026', author: 'Editorial Team', cat: 'Miami', read: '6 min', excerpt: 'A tour of the venture firms, accelerators, and big-tech outposts that have planted flags within walking distance of campus.' },
  { slug: 'opt-cpt-2026', title: 'OPT and CPT in 2026: what changed and what didn\'t', date: 'Apr 14, 2026', author: 'Office of International Affairs', cat: 'International', read: '8 min', excerpt: 'A plain-English explainer of the work-authorization rules that matter most to F-1 students at AU.' },
  { slug: 'ai-program-launch', title: 'The MS in AI is here — and it was built with industry', date: 'Mar 30, 2026', author: 'Marco Velásquez', cat: 'Programs', read: '5 min', excerpt: 'How AU\'s newest master\'s program was designed in the open with practitioners from three Miami AI companies.' },
  { slug: 'non-conformist-faculty', title: 'Six faculty who chose teaching over a corner office', date: 'Mar 18, 2026', author: 'Editorial Team', cat: 'People', read: '7 min', excerpt: 'Why these six left top jobs in industry to teach the next generation at Atlantis.' },
  { slug: 'health-district-partnership', title: 'Inside our partnership with the Health District', date: 'Mar 04, 2026', author: 'Dr. Elena Ruiz', cat: 'Partnerships', read: '6 min', excerpt: 'Two miles, three hospitals, and a clinical placement pipeline you won\'t find anywhere else.' },
  { slug: 'graduation-2026', title: '2026 Commencement: a record class of non-conformists', date: 'Feb 22, 2026', author: 'Editorial Team', cat: 'Campus', read: '4 min', excerpt: 'Inside the most international graduating class in AU\'s history.' },
];

const NEIGHBORHOODS = [
  { id: 'health-district', name: 'Health District', blurb: 'Home of the campus. Three major hospital systems within walking distance.', accent: '#30a049' },
  { id: 'brickell', name: 'Brickell', blurb: 'Miami\'s financial core. Banks, fintech, family offices.', accent: '#00abe9' },
  { id: 'wynwood', name: 'Wynwood', blurb: 'Arts, music, and the studios where the city makes culture.', accent: '#ea7924' },
  { id: 'miami-beach', name: 'Miami Beach', blurb: 'The hospitality classroom that never closes.', accent: '#fcb62b' },
];

const PARTNERS = [
  'Jackson Health', 'Baptist Health', 'University of Miami Health', 'Royal Caribbean', 'Ryder', 'Visa', 'Carnival', 'Norwegian Cruise Line', 'NextEra', 'Lennar', 'Bacardi', 'Telemundo', 'Univision', 'Florida Power & Light', 'Magic Leap', 'Reef', 'Papa John\'s', 'Burger King',
];

window.AU_DATA = { SCHOOLS, PROGRAMS, FACULTY, POSTS, NEIGHBORHOODS, PARTNERS };
