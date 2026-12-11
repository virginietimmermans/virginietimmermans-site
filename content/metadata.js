import { home } from './home';

// Titre, description et aperçu de partage (Facebook, WhatsApp, LinkedIn) pour chaque langue.
// Les balises "alternates" indiquent à Google que / et /en sont la même page en deux langues.
export function siteMetadata(lang) {
  const m = home[lang].meta;
  const path = lang === 'en' ? '/en' : '/';
  return {
    metadataBase: new URL('https://virginietimmermans.com'),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: path,
      languages: { fr: '/', en: '/en', 'x-default': '/' },
    },
    openGraph: {
      title: m.title,
      description: m.ogDescription,
      url: path,
      siteName: 'Virginie Timmermans',
      locale: m.locale,
      alternateLocale: lang === 'en' ? ['fr_FR'] : ['en_GB'],
      type: 'website',
      images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
    },
  };
}
