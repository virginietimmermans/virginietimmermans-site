// Petit drapeau dans le menu pour passer du français à l'anglais (et inversement).
// Sur la page française, il montre le drapeau britannique et mène à /en ;
// sur la page anglaise, il montre le drapeau français et mène à /.

function FlagFR() {
  return (
    <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1" height="2" fill="#002654" />
      <rect x="1" width="1" height="2" fill="#FFFFFF" />
      <rect x="2" width="1" height="2" fill="#CE1126" />
    </svg>
  );
}

function FlagUK() {
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <clipPath id="uk-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

export default function LangSwitch({ lang }) {
  const toEn = lang === 'fr';
  return (
    <a
      href={toEn ? '/en' : '/'}
      hrefLang={toEn ? 'en' : 'fr'}
      lang={toEn ? 'en' : 'fr'}
      className="lang-switch"
      aria-label={toEn ? 'Read this site in English' : 'Lire ce site en français'}
      title={toEn ? 'English' : 'Français'}
    >
      <span className="lang-flag">{toEn ? <FlagUK /> : <FlagFR />}</span>
      <span>{toEn ? 'EN' : 'FR'}</span>
    </a>
  );
}
