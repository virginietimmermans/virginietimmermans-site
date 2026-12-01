import Gallery from '../components/Gallery';
import { WaveSurfer, TimelineTrail } from '../components/ScrollTrail';

const method = [
  { n: '01', t: "Je m'intègre", d: 'Je prends le temps de comprendre votre activité, votre univers et vos priorités. Je travaille avec vous et votre équipe, pas à côté.' },
  { n: '02', t: 'Je propose', d: "J'apporte des idées de contenus, de visuels et d'actions. Vous gardez la vision, je vous aide à choisir ce qui fera avancer les choses." },
  { n: '03', t: 'Je crée et je mets en place', d: 'Textes, visuels, pages web, emails : je réalise, je publie et je coordonne. Vos idées deviennent concrètes, sans que vous ayez à tout porter.' },
];

const services = [
  { t: 'Univers & positionnement', d: 'Définition de votre univers : clients idéaux, offres, prix, ton de voix.', b: 'Pour poser des bases solides et y voir clair.' },
  { t: 'Identité visuelle', d: 'Logo, palette de couleurs, typographies, charte graphique, enseigne.', b: 'Pour une marque cohérente et immédiatement reconnaissable.' },
  { t: 'Site web', d: 'Site vitrine, réservation en ligne, espace membre, plateforme de programmes.', b: 'Pour présenter vos offres avec impact et rassurer dès le premier regard.' },
  { t: 'Tunnel de vente', d: "Parcours de vente, de réservation ou d'inscription et emails automatiques qui accompagnent vos clients à chaque étape.", b: "Pour que vos clients achètent, réservent ou s'inscrivent, même quand vous ne travaillez pas." },
  { t: 'Supports print & digitaux', d: 'Cartes de visite, flyers, brochures, menus, templates, fiches recettes, ebooks, livres.', b: 'Pour des outils beaux, pratiques et à votre image.' },
  { t: 'Rédaction de contenus', d: 'Newsletters, articles, pages web, emails, storytelling.', b: 'Pour communiquer efficacement, sans y passer des heures.' },
  { t: 'Plan de communication', d: 'Un plan simple et réaliste, avec des actions concrètes dans le bon ordre.', b: 'Pour savoir quoi faire, quand, et pourquoi.' },
  { t: 'Réseaux sociaux', d: 'Planification éditoriale, création visuelle, rédaction, publication et publicités Meta.', b: 'Pour gagner en visibilité et créer une communauté engagée.' },
  { t: 'Photos & vidéos', d: 'Retouche photo et montage vidéo.', b: 'Pour valoriser votre lieu et votre travail avec des images qui donnent envie.' },
];

// Témoignages : r: true = mis en avant en bleu (résultats concrets)
const testimonials = [
  { q: "Un superbe travail qui dépasse largement ce que j'espérais en termes de qualité ! Tout y est : l'esthétisme, la fluidité de l'information, la clarté, la qualité des informations. Je suis absolument ravie !", t: "Site web", r: true },
  { q: "On m'a demandé si j'avais pris quelqu'un pour gérer mon Insta, parce que mon post d'aujourd'hui était vraiment bien fait !", t: "Réseaux sociaux" },
  { q: "Les guides sont supers ! Le format, la présentation, tout est génial. Bravo !", t: "Ebooks & guides" },
  { q: "Tu fais un boulot magnifique. Le site s'affiche clairement sur mon téléphone et tous les boutons s'activent.", t: "Site web" },
  { q: "5 vendus, merci pour ton accompagnement ! Avec toi, on va tout déchirer.", t: "Lancement d'offre", r: true },
  { q: "WoW, c'est archi propre !", t: "Site web" },
  { q: "Les retours du travail que nous avons effectué toi et moi sont dithyrambiques. Merci Virginie !", t: "Collaboration" },
  { q: "J'ai plus de messages WhatsApp de personnes qui ne m'avaient jamais écrit avant.", t: "Visibilité" },
  { q: "J'ai vraiment plein plein de retours très enthousiastes pour mon nouveau site. Merci encore pour ce travail incroyablement pro !", t: "Site web", r: true },
  { q: "Un immense merci pour ton aide précieuse avec les ventes en ligne sur Wix.", t: "Boutique en ligne" },
  { q: "Topissime, les plaquettes !", t: "Print" },
  { q: "La vidéo est top, franchement ça donne trop bien ! Merci pour ton travail, ça me fait trop plaisir.", t: "Vidéo" },
  { q: "Merci pour la qualité des newsletters et des premières campagnes que nous avons mises en place ensemble. Les résultats sont très bons !", t: "Newsletters & campagnes", r: true },
  { q: "Tu es la boss.", t: "Collaboration" },
  { q: "Je viens de faire la revue complète du site. Mille mercis pour votre formidable travail et votre coordination : la qualité dépasse largement mes espérances !", t: "Site web" },
  { q: "Merci pour ta compréhension et surtout pour croire en mon projet, ça compte énormément pour moi.", t: "Accompagnement" },
  { q: "Merci encore pour la séance d'hier. C'est trop chouette de collaborer et d'avancer ensemble sur mon projet : je ressens une réelle valeur ajoutée et un gros boost de motivation.", t: "Accompagnement", r: true },
  { q: "Bravo, bravo et BRAVO ! Le site est magnifique.", t: "Site web" },
  { q: "Appel découverte converti avec le nouveau tarif. Merci encore Virginie !", t: "Positionnement & tarifs", r: true },
  { q: "Toujours chouette de bosser avec toi !", t: "Collaboration" },
];

const timeline = [
  {
    date: "2019 · aujourd'hui",
    t: 'Fondatrice de Wesh Studio',
    d: 'Communication, identités visuelles (logos, chartes graphiques, rebranding), sites web du site vitrine à la plateforme avec paiement, espace membre ou réservation, tunnels de vente et emails automatiques, supports imprimés, réseaux sociaux, rédaction, photo et vidéo.',
    extra: [['Clients', "CFE Group, First Smile Clinic, Ferme d'Hacquedeau, Green Glisse, Yoga entre ciel et terre, Act & Fit, Hello Julienne, Muse of Sweat…"]],
  },
  {
    date: "2017 · aujourd'hui",
    t: 'Fondatrice de Wesh Food',
    d: 'Une marque construite de A à Z : plateforme en ligne, restaurant éphémère de 6 mois à Bruxelles, conférences (600+ participants) et ateliers en entreprise, retraites food, yoga et surf (80+ participants), livre auto-édité (1 000+ exemplaires), vente de vaisselle artisanale portugaise.',
    extra: [
      ['En chiffres', '1 000+ clients · 10K+ abonnés newsletter · 10K+ abonnés Instagram'],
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
    d: 'Chaîne belge de restauration rapide haut de gamme, présente dans 5 pays : communication en point de vente, lancements produits, campagnes, innovation produits, refonte des packagings.',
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
            <a href="#services">Services</a>
            <a href="#realisations">Réalisations</a>
            <a href="#parcours">Parcours</a>
            <a href="#contact" className="btn btn-blue btn-sm">Me contacter</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="hero wrap">
          <div className="hero-text">
            <p className="kicker">Communication · Création · Digital</p>
            <h1>Votre bras droit en communication.</h1>
            <p className="lead">Contenus, visuels, site web, newsletters : une seule personne pour faire avancer votre communication, à vos côtés.</p>
            <p className="muted">Vous avez des idées, des projets et des envies pour votre activité, mais pas toujours le temps de tout concrétiser ? Je deviens votre partenaire au quotidien et je transforme vos idées en actions concrètes.</p>
            <div className="btns">
              <a href="#realisations" className="btn btn-blue">Voir mes réalisations</a>
              <a href="#contact" className="btn btn-outline">Discutons de votre projet</a>
            </div>
            <p className="universes">Food · Hôtellerie · Bien-être · Sport &amp; outdoor</p>
          </div>
          <div className="hero-photo">
            <div className="hero-bg" aria-hidden="true" />
            <img src="/images/portrait-casquette.jpg" alt="Virginie Timmermans souriante, casquette en velours et sweat gris, en extérieur à la tombée du jour" />
          </div>
        </section>

        <section className="white-band rounded-top">
          <div className="wrap section">
          <div className="intro">
            <p className="kicker">Ma façon de travailler</p>
            <h2>Une seule personne, plusieurs casquettes.</h2>
            <p className="lead-sm">Vous connaissez votre métier et vos clients. Moi, je connais la communication sous toutes ses formes : je rédige, je crée des visuels, je construis des sites, j'envoie des newsletters. Plutôt que de jongler entre plusieurs prestataires, vous avez une partenaire polyvalente qui comprend votre projet dans son ensemble.</p>
          </div>
          <WaveSurfer />
          <div className="grid3">
            {method.map((m) => (
              <div className="box box-cream" key={m.n}>
                <span className="num">{m.n}</span>
                <h3>{m.t}</h3>
                <p className="muted">{m.d}</p>
              </div>
            ))}
          </div>
          </div>
        </section>

        <section id="services" className="dark">
          <div className="wrap section">
            <div className="intro">
              <p className="kicker kicker-yellow">Ce que je fais</p>
              <h2 className="on-dark">Neuf savoir-faire, un seul interlocuteur.</h2>
              <p className="on-dark-muted wide">Pour les restaurants, les hôtels et hébergements, le bien-être, le sport et l'outdoor. Vous choisissez ce dont vous avez besoin, ponctuellement ou au fil des saisons, sur place ou à distance : j'accompagne des clients aux quatre coins de l'Europe.</p>
            </div>
            <div className="grid3 grid-services">
              {services.map((s, i) => (
                <div className="box-dark" key={s.t}>
                  <span className="svc-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <p className="svc-b">{s.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="realisations" className="wrap section">
          <div className="intro">
            <p className="kicker">Réalisations</p>
            <h2>Quelques exemples de projets.</h2>
          </div>
          <Gallery />
          <p className="note">Les sites sont livrés avec une courte formation pour que chaque client reste autonome sur ses mises à jour (horaires, photos, textes). Certains sites ont donc évolué depuis leur livraison.</p>
        </section>

        <section id="temoignages" className="white-band rounded">
          <div className="wrap section">
            <div className="testi-head">
              <div className="intro">
                <p className="kicker">Témoignages</p>
                <h2>Ce qu'en disent mes clients.</h2>
                <p className="lead-sm">Des messages reçus après un site livré, une campagne lancée ou une séance de travail. Je les ai simplement retranscrits.</p>
              </div>
            </div>
            <div className="featured">
              <span className="featured-mark" aria-hidden="true">“</span>
              <div className="featured-text">
                <p className="featured-quote">Elle est méga créative, a mille idées à la seconde et une super chouette manière de transmettre ses idées, avec humour et de manière très claire et ludique. Elle est capable de gérer la comm et le marketing toute seule, dans tous ses aspects.</p>
                <p className="muted">Hyper loyale et fiable, engagée, responsable, jusqu'au-boutiste, avec un méga sens du détail et toujours prête à faire l'extra mile. Toujours positive et orientée solutions, à l'écoute des avis différents des siens : une peace maker super agréable dans une équipe.</p>
                <p className="bubble-tag">Recommandation</p>
              </div>
            </div>
            <div className="bubbles">
              {testimonials.map((b) => (
                <figure className={b.r ? 'bubble bubble-blue' : 'bubble'} key={b.q}>
                  <blockquote>« {b.q} »</blockquote>
                  <figcaption className="bubble-tag">{b.t}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section split">
            <div className="events-photos">
              <img className="ev-tall" src="/images/conference-salle.jpg" alt="Virginie Timmermans au micro devant une salle comble" loading="lazy" />
              <img className="ev-small" src="/images/atelier.jpg" alt="Virginie Timmermans présentant lors d'un atelier" loading="lazy" style={{ objectPosition: 'center 30%' }} />
              <img className="ev-small" src="/images/conference.jpg" alt="Virginie Timmermans animant une conférence dans une salle lumineuse" loading="lazy" style={{ objectPosition: '35% center' }} />
              <img src="/images/cheffe.jpg" alt="Virginie Timmermans en tenue de cheffe au restaurant éphémère, présentant une assiette" loading="lazy" style={{ objectPosition: 'center 30%' }} />
              <img src="/images/retraite-atelier.jpg" alt="Virginie Timmermans animant un atelier en extérieur lors d'une retraite" loading="lazy" style={{ objectPosition: '60% center' }} />
            </div>
            <div className="split-text">
              <p className="kicker">Événements &amp; expériences</p>
              <h2>J'ai aussi été à votre place.</h2>
              <p className="lead-sm">Restaurant éphémère, retraites, conférences, ateliers en entreprise : je sais ce que c'est d'accueillir du public, de remplir une salle et de faire vivre un lieu. Je connais vos défis de l'intérieur, et c'est ce qui rend ma communication juste.</p>
              <div className="stats">
                <div><span className="stat">600+</span><span>participants à mes conférences</span></div>
                <div><span className="stat">80+</span><span>participants à mes retraites food, yoga et surf</span></div>
                <div><span className="stat">6 mois</span><span>de restaurant éphémère à Bruxelles</span></div>
                <div><span className="stat">10K+</span><span>abonnés <a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer">Instagram</a> et 10K+ abonnés newsletter</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="parcours" className="white-band">
          <div className="wrap section split split-top">
          <div className="split-text grow">
            <p className="kicker">Parcours</p>
            <h2>15 ans entre communication, création et entrepreneuriat.</h2>
            <p className="lead-sm">Diplômée en communication commerciale et publicité, j'ai commencé dans une grande chaîne de restauration, avant d'accompagner des marques food et des restaurateurs en agence. J'ai ensuite créé ma propre marque, Wesh Food, que j'ai développée de A à Z : site, contenus, communauté, livre, événements. Aujourd'hui, avec Wesh Studio, je mets cette expérience au service d'autres entrepreneurs.</p>
            <TimelineTrail>
            <ol className="timeline">
              {timeline.map((e) => (
                <li key={e.t}>
                  <span className="dot" aria-hidden="true" />
                  <span className="date">{e.date}</span>
                  <h3>{e.t}</h3>
                  <p className="muted">{e.d}</p>
                  {e.extra.map(([k, v]) => (
                    <p className="small" key={k}><strong>{k} :</strong> {v}</p>
                  ))}
                </li>
              ))}
            </ol>
            </TimelineTrail>
            <a href="/cv-virginie-timmermans.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline self-start">Télécharger mon CV (PDF)</a>
          </div>
          <div className="side">
            <img className="side-photo" src="/images/au-travail.jpg" alt="Virginie Timmermans au travail, prenant des notes à côté de son ordinateur" loading="lazy" />
            <div className="box box-cream facts">
              <p className="fact-t">Formation</p>
              <p className="muted">Master en communication commerciale et publicité, IHECS Bruxelles · Formation culinaire intensive, PlantLab (Los Angeles) · Formation en Profilage Alimentaire©</p>
              <p className="fact-t">Outils</p>
              <p className="muted">Illustrator, InDesign, Photoshop, Lightroom, Canva · Final Cut Pro, CapCut · Wix, Squarespace, sites sur mesure · ClickFunnels, ActiveCampaign, Mailchimp · Meta Ads · IA : Claude (Cowork, Claude Code)</p>
              <p className="fact-t">Langues</p>
              <p className="muted">Français (langue maternelle) · Anglais (avancé) · Néerlandais et espagnol (intermédiaire)</p>
              <p className="fact-t">En dehors du travail</p>
              <p className="muted">Ski, surf, course à pied, randonnée et bivouac. J'aime la montagne et l'océan autant que les belles tables.</p>
            </div>
          </div>
          </div>
        </section>

        <section className="wrap coach-wrap">
          <div className="coach">
            <div className="coach-text">
              <p className="coach-title">Vous êtes coach food ou bien-être ?</p>
              <p className="muted">J'ai un accompagnement pensé spécialement pour vous.</p>
            </div>
            <a href="https://www.weshfood.com/accompagnement-marketing" className="btn btn-outline" target="_blank" rel="noopener noreferrer">Découvrir l'accompagnement</a>
          </div>
        </section>

        <section id="contact" className="dark">
          <div className="wrap section split">
            <div className="split-text grow">
              <p className="kicker kicker-yellow">Contact</p>
              <h2 className="on-dark big">Discutons de votre projet.</h2>
              <p className="on-dark-muted">Mission ponctuelle ou collaboration régulière, sur place ou à distance, en français ou en anglais. J'accompagne des clients aux quatre coins de l'Europe. Écrivez-moi, et prenons le temps d'en parler lors d'un appel ou autour d'un café.</p>
              <p className="places">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                Biarritz · Bruxelles · Verbier · et partout en Europe, à distance
              </p>
              <div className="btns">
                <a href="mailto:virginie.timmermans@gmail.com" className="btn btn-yellow">virginie.timmermans@gmail.com</a>
                <a href="https://wa.me/32473699578" target="_blank" rel="noopener noreferrer" className="btn btn-line-yellow btn-icon" aria-label="Écrire sur WhatsApp au +32 473 69 95 78">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.2-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>
                  WhatsApp
                </a>
                <a href="https://www.linkedin.com/in/virginie-timmermans/" target="_blank" rel="noopener noreferrer" className="btn btn-line">LinkedIn</a>
                <a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer" className="btn btn-line">Instagram</a>
              </div>
            </div>
            <div className="contact-photo">
              <img src="/images/portrait-balancoire.jpg" alt="Virginie Timmermans souriante dans un fauteuil suspendu" loading="lazy" style={{ objectPosition: 'center 25%' }} />
            </div>
          </div>
          <footer className="footer">
            <p className="wrap">Ce site a été conçu, rédigé et développé par Virginie Timmermans</p>
          </footer>
        </section>
      </main>
    </>
  );
}
