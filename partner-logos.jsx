// partner-logos.jsx — distinctive typographic logo marks for AU partners.
// Original designs (no real corporate logos) — sized to fit a 160x60 cell.

const Logo = ({ children, vb = '0 0 160 60', height = 40 }) => (
  <svg viewBox={vb} height={height} style={{ display: 'block', maxWidth: '100%' }} aria-hidden="true">{children}</svg>
);

const PARTNER_LOGOS = [
  // Jackson Health — bold serif "J" with red dot
  { name: 'Jackson Health', mark: (
    <Logo>
      <text x="0" y="40" fontFamily="Georgia, serif" fontSize="34" fontWeight="700" fill="#231f20" letterSpacing="-1">Jackson</text>
      <circle cx="124" cy="14" r="4" fill="#ea1c24"/>
      <text x="0" y="56" fontFamily="'Open Sans', sans-serif" fontSize="9" fontWeight="600" fill="#5a5659" letterSpacing="3">HEALTH SYSTEM</text>
    </Logo>
  )},
  // Baptist Health — diamond mark + sans
  { name: 'Baptist Health', mark: (
    <Logo>
      <g transform="translate(0,8)">
        <rect x="2" y="14" width="20" height="20" fill="#0a5d8f" transform="rotate(45 12 24)"/>
        <rect x="9" y="21" width="6" height="6" fill="#fff" transform="rotate(45 12 24)"/>
      </g>
      <text x="36" y="38" fontFamily="'Open Sans', sans-serif" fontSize="22" fontWeight="700" fill="#231f20">Baptist</text>
      <text x="36" y="52" fontFamily="'Open Sans', sans-serif" fontSize="10" fontWeight="600" fill="#0a5d8f" letterSpacing="2">HEALTH</text>
    </Logo>
  )},
  // U Miami Health — script "U" with bar
  { name: 'UMiami Health', mark: (
    <Logo>
      <text x="0" y="40" fontFamily="Georgia, serif" fontStyle="italic" fontSize="38" fontWeight="700" fill="#f47321">U</text>
      <rect x="0" y="46" width="28" height="3" fill="#005030"/>
      <text x="36" y="32" fontFamily="'Open Sans', sans-serif" fontSize="14" fontWeight="700" fill="#231f20" letterSpacing="0.5">UMiami</text>
      <text x="36" y="48" fontFamily="'Open Sans', sans-serif" fontSize="10" fontWeight="600" fill="#5a5659" letterSpacing="2">HEALTH</text>
    </Logo>
  )},
  // Royal Caribbean — anchor + crown wedge
  { name: 'Royal Caribbean', mark: (
    <Logo>
      <g transform="translate(2,8)">
        <path d="M12 2L4 16h16L12 2z" fill="#003d7a"/>
        <circle cx="12" cy="28" r="6" fill="none" stroke="#003d7a" strokeWidth="3"/>
        <path d="M6 28h12" stroke="#003d7a" strokeWidth="3"/>
      </g>
      <text x="34" y="32" fontFamily="'Open Sans', sans-serif" fontSize="14" fontWeight="700" fill="#003d7a">ROYAL</text>
      <text x="34" y="48" fontFamily="'Open Sans', sans-serif" fontSize="11" fontWeight="400" fill="#231f20" letterSpacing="1">CARIBBEAN</text>
    </Logo>
  )},
  // Ryder — bold italic + diagonal slash
  { name: 'Ryder', mark: (
    <Logo>
      <rect x="0" y="14" width="120" height="32" fill="#ea1c24" transform="skewX(-12)"/>
      <text x="14" y="38" fontFamily="'Open Sans', sans-serif" fontStyle="italic" fontSize="22" fontWeight="800" fill="#fff" letterSpacing="2">RYDER</text>
    </Logo>
  )},
  // Visa — flagship wordmark with V swoosh
  { name: 'Visa', mark: (
    <Logo>
      <g transform="translate(0,12)">
        <path d="M0 0h140v36H0z" fill="#1a1f71"/>
        <text x="14" y="26" fontFamily="'Open Sans', sans-serif" fontSize="22" fontWeight="700" fill="#fff" fontStyle="italic" letterSpacing="1">VISA</text>
        <rect x="76" y="6" width="3" height="22" fill="#f7b600"/>
        <path d="M82 6 l 12 22" stroke="#f7b600" strokeWidth="3" fill="none"/>
      </g>
    </Logo>
  )},
  // Carnival — wave + dot
  { name: 'Carnival', mark: (
    <Logo>
      <path d="M2 28 Q12 18 22 28 T42 28 T62 28" stroke="#0066b3" strokeWidth="3" fill="none"/>
      <circle cx="62" cy="28" r="4" fill="#ea1c24"/>
      <text x="0" y="50" fontFamily="Georgia, serif" fontSize="16" fontWeight="700" fill="#231f20" letterSpacing="0.5">Carnival</text>
    </Logo>
  )},
  // NCL — tilted "NCL" stack
  { name: 'Norwegian Cruise Line', mark: (
    <Logo>
      <text x="0" y="32" fontFamily="'Open Sans', sans-serif" fontSize="22" fontWeight="800" fill="#003d7a" letterSpacing="-1">NCL</text>
      <rect x="0" y="36" width="58" height="2" fill="#ea1c24"/>
      <text x="0" y="52" fontFamily="'Open Sans', sans-serif" fontSize="8" fontWeight="600" fill="#5a5659" letterSpacing="2">NORWEGIAN</text>
    </Logo>
  )},
  // NextEra — sun arc + stylized "n"
  { name: 'NextEra', mark: (
    <Logo>
      <g transform="translate(2,4)">
        <path d="M2 24 A14 14 0 0 1 30 24" stroke="#0098db" strokeWidth="3" fill="none"/>
        <circle cx="16" cy="24" r="4" fill="#fdb813"/>
      </g>
      <text x="40" y="32" fontFamily="'Open Sans', sans-serif" fontSize="18" fontWeight="700" fill="#231f20">NextEra</text>
      <text x="40" y="48" fontFamily="'Open Sans', sans-serif" fontSize="9" fontWeight="600" fill="#0098db" letterSpacing="2">ENERGY</text>
    </Logo>
  )},
  // Lennar — block "L" architectural
  { name: 'Lennar', mark: (
    <Logo>
      <g transform="translate(0,10)">
        <rect x="0" y="0" width="6" height="36" fill="#0066a4"/>
        <rect x="0" y="30" width="22" height="6" fill="#0066a4"/>
      </g>
      <text x="32" y="38" fontFamily="'Open Sans', sans-serif" fontSize="22" fontWeight="700" fill="#231f20" letterSpacing="-0.5">Lennar</text>
    </Logo>
  )},
  // Bacardi — bat silhouette
  { name: 'Bacardi', mark: (
    <Logo>
      <g transform="translate(2,6)">
        <path d="M14 16 C8 8 2 12 0 16 C4 16 8 14 14 18 C14 22 12 26 14 30 C16 26 14 22 14 18 C20 14 24 16 28 16 C26 12 20 8 14 16Z" fill="#231f20"/>
      </g>
      <text x="36" y="36" fontFamily="Georgia, serif" fontSize="22" fontWeight="700" fill="#231f20" letterSpacing="0.5">BACARDI</text>
    </Logo>
  )},
  // Telemundo — orbit
  { name: 'Telemundo', mark: (
    <Logo>
      <g transform="translate(4,10)">
        <ellipse cx="14" cy="18" rx="14" ry="6" fill="none" stroke="#e60026" strokeWidth="3"/>
        <ellipse cx="14" cy="18" rx="14" ry="6" fill="none" stroke="#0066b3" strokeWidth="3" transform="rotate(60 14 18)"/>
      </g>
      <text x="40" y="32" fontFamily="'Open Sans', sans-serif" fontSize="14" fontWeight="700" fill="#231f20">telemundo</text>
    </Logo>
  )},
  // Univision — rainbow arc
  { name: 'Univision', mark: (
    <Logo>
      <g transform="translate(0,8)">
        <path d="M2 26 A14 14 0 0 1 30 26" stroke="#fdb813" strokeWidth="2.5" fill="none"/>
        <path d="M5 26 A11 11 0 0 1 27 26" stroke="#0098db" strokeWidth="2.5" fill="none"/>
        <path d="M8 26 A8 8 0 0 1 24 26" stroke="#39b54a" strokeWidth="2.5" fill="none"/>
        <path d="M11 26 A5 5 0 0 1 21 26" stroke="#ea1c24" strokeWidth="2.5" fill="none"/>
      </g>
      <text x="40" y="36" fontFamily="'Open Sans', sans-serif" fontSize="16" fontWeight="700" fill="#231f20">univision</text>
    </Logo>
  )},
  // Magic Leap — geometric M
  { name: 'Magic Leap', mark: (
    <Logo>
      <g transform="translate(0,10)">
        <path d="M2 32 L2 4 L14 24 L26 4 L26 32" stroke="#231f20" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      </g>
      <text x="38" y="32" fontFamily="'Open Sans', sans-serif" fontSize="14" fontWeight="700" fill="#231f20">Magic</text>
      <text x="38" y="48" fontFamily="'Open Sans', sans-serif" fontSize="14" fontWeight="700" fill="#5a5659">Leap</text>
    </Logo>
  )},
  // Reef — leaf swirl
  { name: 'Reef', mark: (
    <Logo>
      <g transform="translate(2,8)">
        <path d="M16 4 C8 8 4 16 8 24 C16 28 24 24 24 14 C18 16 14 20 16 4Z" fill="#39b54a"/>
      </g>
      <text x="38" y="36" fontFamily="'Open Sans', sans-serif" fontSize="22" fontWeight="800" fill="#231f20" letterSpacing="2">REEF</text>
    </Logo>
  )},
  // Founders Fund — three pillars
  { name: 'Founders Fund', mark: (
    <Logo>
      <g transform="translate(0,12)">
        <rect x="0" y="0" width="6" height="32" fill="#231f20"/>
        <rect x="10" y="6" width="6" height="26" fill="#231f20"/>
        <rect x="20" y="12" width="6" height="20" fill="#231f20"/>
      </g>
      <text x="36" y="32" fontFamily="Georgia, serif" fontSize="13" fontWeight="700" fill="#231f20">Founders</text>
      <text x="36" y="48" fontFamily="Georgia, serif" fontSize="13" fontWeight="400" fill="#5a5659" fontStyle="italic">Fund</text>
    </Logo>
  )},
];

window.PARTNER_LOGOS = PARTNER_LOGOS;
