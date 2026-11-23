import Gallery from '../components/Gallery';

const clients = ['EXKi', 'Sodexo', 'Kenwood', "De'Longhi", 'Deliveroo', 'Brussels South Charleroi Airport', 'Ogilvy SocialLab', 'BeBurger'];

const method = [
  { n: '01', t: "Je m'intègre", d: 'Je prends le temps de comprendre votre activité, votre univers et vos priorités. Je travaille avec vous et votre équipe, pas à côté.' },
  { n: '02', t: 'Je propose', d: "J'apporte des idées de contenus, de visuels et d'actions. Vous gardez la vision, je vous aide à choisir ce qui fera avancer les choses." },
  { n: '03', t: 'Je crée et je mets en place', d: 'Textes, visuels, pages web, emails : je réalise, je publie et je coordonne. Vos idées deviennent concrètes, sans que vous ayez à tout porter.' },
];

const services = [
  { t: 'Communication & contenus', items: ['Réseaux sociaux et calendrier éditorial', 'Rédaction et storytelling', 'Newsletters et emails', 'Campagnes et temps forts de la saison', 'Photos et vidéos'] },
  { t: 'Création & design', items: ['Identité visuelle et déclinaisons', 'Brochures, cartes, flyers, menus', 'Ebooks, livrets et mise en page', 'Présentations et supports de vente', 'Coordination avec photographes et imprimeurs'] },
  { t: 'Digital & web', items: ['Création et refonte de sites', 'Pages de réservation et landing pages', 'Emails automatiques et parcours client', 'Publicités Meta (Instagram, Facebook)', 'Mises à jour et formation pour rester autonome'] },
];

const timeline = [
  {
    date: "2019 · aujourd'hui",
    t: 'Fondatrice de Wesh Studio',
    d: 'Communication, identités visuelles (logos, chartes graphiques, rebranding), sites web du site vitrine à la plateforme avec paiement, espace membre ou réservation, tunnels de vente et emails automatiques, supports imprimés, réseaux sociaux, rédaction, photo et vidéo.',
    extra: [['Clients', "CFE Group, First Smile Clinic, Ferme d'Hacquedeau, Green Glisse, Yoga entre ciel et terre, Act & Fit, Hello Julienne…"]],
  },
  {
    date: "2017 · aujourd'hui",
    t: 'Fondatrice de WeshFood',
    d: 'Une marque construite de A à Z : plateforme en ligne, restaurant éphémère de 6 mois à Bruxelles, conférences (600+ participants) et ateliers en entreprise, retraites food, yoga et surf (80+ participants), livre auto-édité (1 000+ exemplaires), vente de vaisselle artisanale portugaise.',
    extra: [
      ['En chiffres', '1 000+ clients · 9K+ abonnés newsletter · 10K+ abonnés Instagram'],
      ['Partenariats et ateliers', "Kenwood, De'Longhi, Colruyt, Bio-Planet, The Barn, Deliveroo, Ogilvy SocialLab, Kingsley & Partners"],
    ],
  },
  {
    date: '2019 · 2020',
    t: 'Cheffe de projet, Eureka Food Agency',
    d: "Partenaire créatif de marques food et de restaurateurs, de l'idée au lancement et au-delà (temps partiel).",
    extra: [['Clients', 'Brussels South Charleroi Airport, Sodexo, BeBurger, Woké, Otomat, Au Croquant, Tadao']],
  },
  {
    date: '2012 · 2017',
    t: 'Assistante marketing, EXKi',
    d: 'Chaîne belge de restauration rapide haut de gamme, présente dans 5 pays : communication en point de vente, lancements produits, campagnes, innovation produits, refonte des packagings.',
    extra: [],
  },
];

export default function Home() {
  return (
    <>
      <header className="header">
        <nav className="nav wrap">
          <a href="#top" className="brand">Virginie Timmermans</a>
          <div className="nav-links">
            <a href="#realisations">Réalisations</a>
            <a href="#services">Services</a>
            <a href="#parcours">Parcours</a>
            <a href="#contact" className="btn btn-yellow btn-sm">Me contacter</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="hero wrap">
          <div className="hero-text">
            <p className="kicker">Communication · Création · Digital</p>
            <h1>Votre bras droit en communication.</h1>
            <p className="lead">Contenus, visuels, site web, newsletters : une seule personne pour faire avancer votre communication, à vos côtés.</p>
            <p className="muted">Vous avez des idées, des projets et des envies pour votre activité, mais pas toujours le temps de tout concrétiser ? Je deviens votre partenaire au quotidien et je transforme vos idées en actions concrètes.</p>
            <div className="btns">
              <a href="#realisations" className="btn btn-blue">Voir mes réalisations</a>
              <a href="#contact" className="btn btn-outline">Discutons de votre projet</a>
            </div>
            <p className="universes">Food · Hôtellerie · Bien-être · Sport &amp; outdoor</p>
          </div>
          <div className="hero-photo">
            <div className="hero-bg" aria-hidden="true" />
            <img src="/images/portrait-balancoire.jpg" alt="Virginie Timmermans souriante dans un fauteuil suspendu" />
          </div>
        </section>

        <section className="band">
          <div className="wrap band-inner">
            <p className="band-title">Ils m'ont fait confiance</p>
            <div className="band-names">
              {clients.map((c) => <span key={c}>{c}</span>)}
            </div>
          </div>
        </section>

        <section className="wrap section">
          <div className="intro">
            <p className="kicker">Ma façon de travailler</p>
            <h2>Une seule personne, plusieurs casquettes.</h2>
            <p className="lead-sm">Vous connaissez votre métier et vos clients. Moi, je connais la communication sous toutes ses formes : je rédige, je crée des visuels, je construis des sites, j'envoie des newsletters. Plutôt que de jongler entre plusieurs prestataires, vous avez une partenaire polyvalente qui comprend votre projet dans son ensemble.</p>
          </div>
          <div className="grid3">
            {method.map((m) => (
              <div className="box" key={m.n}>
                <span className="num">{m.n}</span>
                <h3>{m.t}</h3>
                <p className="muted">{m.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="dark">
          <div className="wrap section">
            <div className="intro">
              <p className="kicker kicker-yellow">Ce que je fais</p>
              <h2 className="on-dark">Trois domaines, un seul interlocuteur.</h2>
            </div>
            <div className="grid3">
              {services.map((s) => (
                <div className="box-dark" key={s.t}>
                  <h3>{s.t}</h3>
                  <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="realisations" className="wrap section">
          <div className="intro">
            <p className="kicker">Réalisations</p>
            <h2>Quelques projets choisis.</h2>
          </div>
          <Gallery />
          <p className="note">Les sites sont livrés avec une courte formation pour que chaque client reste autonome sur ses mises à jour (horaires, photos, textes). Certains ont donc évolué depuis leur livraison.</p>
        </section>

        <section className="band">
          <div className="wrap section split">
            <div className="events-photos">
              <img className="ev-tall" src="/images/conference-salle.jpg" alt="Virginie Timmermans au micro devant une salle comble" loading="lazy" />
              <img src="/images/atelier.jpg" alt="Virginie Timmermans présentant lors d'un atelier" loading="lazy" style={{ objectPosition: 'center 30%' }} />
              <img src="/images/conference.jpg" alt="Virginie Timmermans animant une conférence dans une salle lumineuse" loading="lazy" style={{ objectPosition: '35% center' }} />
            </div>
            <div className="split-text">
              <p className="kicker">Événements &amp; expériences</p>
              <h2>J'ai aussi été de l'autre côté du comptoir.</h2>
              <p className="lead-sm">Restaurant éphémère, retraites, conférences, ateliers en entreprise : je sais ce que c'est d'accueillir du public, de remplir une salle et de faire vivre un lieu. Une expérience précieuse pour communiquer sur le vôtre.</p>
              <div className="stats">
                <div><span className="stat">600+</span><span>participants à mes conférences</span></div>
                <div><span className="stat">80+</span><span>participants à mes retraites food, yoga et surf</span></div>
                <div><span className="stat">6 mois</span><span>de restaurant éphémère à Bruxelles</span></div>
                <div><span className="stat">10K+</span><span>abonnés <a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer">Instagram</a> et 9K+ abonnés newsletter</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="parcours" className="wrap section split split-top">
          <div className="split-text grow">
            <p className="kicker">Parcours</p>
            <h2>15 ans entre communication, création et entrepreneuriat.</h2>
            <p className="lead-sm">Diplômée en communication commerciale et publicité, j'ai commencé dans une grande chaîne de restauration, avant d'accompagner des marques food et des restaurateurs en agence. J'ai ensuite créé ma propre marque, WeshFood, que j'ai développée de A à Z : site, contenus, communauté, livre, événements. Aujourd'hui, avec Wesh Studio, je mets cette expérience au service d'autres entrepreneurs.</p>
            <ol className="timeline">
              {timeline.map((e) => (
                <li key={e.t}>
                  <span className="dot" aria-hidden="true" />
                  <span className="date">{e.date}</span>
                  <h3>{e.t}</h3>
                  <p className="muted">{e.d}</p>
                  {e.extra.map(([k, v]) => (
                    <p className="small" key={k}><strong>{k} :</strong> {v}</p>
                  ))}
                </li>
              ))}
            </ol>
            <a href="/cv-virginie-timmermans.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline self-start">Télécharger mon CV (PDF)</a>
          </div>
          <div className="side">
            <img className="side-photo" src="/images/au-travail.jpg" alt="Virginie Timmermans au travail, prenant des notes à côté de son ordinateur" loading="lazy" />
            <div className="box facts">
              <p className="fact-t">Formation</p>
              <p className="muted">Master en communication commerciale et publicité, IHECS Bruxelles · Formation culinaire intensive, PlantLab (Los Angeles) · Formation en profilage alimentaire</p>
              <p className="fact-t">Outils</p>
              <p className="muted">Illustrator, InDesign, Photoshop, Lightroom, Canva · Final Cut Pro, CapCut · Wix, Squarespace, sites sur mesure · ClickFunnels, ActiveCampaign, Mailchimp · Meta Ads · IA : Claude (Cowork, Claude Code)</p>
              <p className="fact-t">Langues</p>
              <p className="muted">Français (langue maternelle) · Anglais (avancé) · Néerlandais et espagnol (intermédiaire)</p>
              <p className="fact-t">En dehors du travail</p>
              <p className="muted">Ski, surf, course à pied, randonnée et bivouac. J'aime la montagne et l'océan autant que les belles tables.</p>
            </div>
          </div>
        </section>

        <section className="wrap coach-wrap">
          <div className="coach">
            <p>Vous êtes coach food ou bien-être ? J'ai un accompagnement pensé spécialement pour vous.</p>
            <a href="https://www.weshfood.com/accompagnement-marketing" className="btn btn-ink" target="_blank" rel="noopener noreferrer">Découvrir l'accompagnement</a>
          </div>
        </section>

        <section id="contact" className="dark">
          <div className="wrap section split">
            <div className="split-text grow">
              <p className="kicker kicker-yellow">Contact</p>
              <h2 className="on-dark big">Discutons de votre projet.</h2>
              <p className="on-dark-muted">Mission ponctuelle ou collaboration régulière, sur place ou à distance, en français ou en anglais. Écrivez-moi, et prenons le temps d'en parler lors d'un appel ou autour d'un café.</p>
              <p className="places">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                Biarritz · Bruxelles · Verbier
              </p>
              <div className="btns">
                <a href="mailto:virginie.timmermans@gmail.com" className="btn btn-yellow">virginie.timmermans@gmail.com</a>
                <a href="tel:+32473699578" className="btn btn-line-yellow">+32 473 69 95 78</a>
                <a href="https://www.linkedin.com/in/virginie-timmermans/" target="_blank" rel="noopener noreferrer" className="btn btn-line">LinkedIn</a>
                <a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer" className="btn btn-line">Instagram</a>
              </div>
            </div>
            <div className="contact-photo">
              <img src="/images/portrait-bol.jpg" alt="Virginie Timmermans souriante, tenant un bol de fruits" loading="lazy" />
            </div>
          </div>
          <footer className="footer">
            <p className="wrap">Ce site a été conçu, rédigé et développé par Virginie Timmermans · Wesh Studio</p>
          </footer>
        </section>
      </main>
    </>
  );
}
