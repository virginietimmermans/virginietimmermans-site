import '@fontsource/bricolage-grotesque/500.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://virginietimmermans.com'),
  title: 'Virginie Timmermans · Votre bras droit en communication',
  description:
    "Partenaire communication & marketing : contenus, visuels, sites web et newsletters pour les entrepreneurs de la food, de l'hôtellerie, du bien-être et de l'outdoor. Biarritz, Bruxelles, Verbier.",
  openGraph: {
    title: 'Virginie Timmermans · Votre bras droit en communication',
    description:
      "Contenus, visuels, site web, newsletters : une seule personne pour faire avancer votre communication, à vos côtés.",
    url: 'https://virginietimmermans.com',
    siteName: 'Virginie Timmermans',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
