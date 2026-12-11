import { Fragment } from 'react';
import Gallery from './Gallery';
import LangSwitch from './LangSwitch';
import { WaveSurfer, TimelineTrail } from './ScrollTrail';
import { home } from '../content/home';

// Page d'accueil, affichée en français (/) ou en anglais (/en).
// Les textes sont dans content/home.js.
export default function Home({ lang = 'fr' }) {
  const t = home[lang];
  const [qo, qc] = t.quote;

  return (
    <>
      <header className="header">
        <nav className="nav wrap">
          <a href="#top" className="brand">Virginie Timmermans</a>
          <div className="nav-links">
            <a href="#services">{t.nav.services}</a>
            <a href="#realisations">{t.nav.work}</a>
            <a href="#parcours">{t.nav.background}</a>
            <LangSwitch lang={lang} />
            <a href="#contact" className="btn btn-blue btn-sm">{t.nav.contact}</a>
          </div>
        </nav>
      </header>

      <main>
        <section id="top" className="hero wrap">
          <div className="hero-text">
            <p className="kicker">{t.hero.kicker}</p>
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <p className="muted">{t.hero.text}</p>
            <div className="btns">
              <a href="#realisations" className="btn btn-blue">{t.hero.ctaWork}</a>
              <a href="#contact" className="btn btn-outline">{t.hero.ctaContact}</a>
            </div>
            <p className="universes">{t.hero.universes}</p>
          </div>
          <div className="hero-photo">
            <div className="hero-bg" aria-hidden="true" />
            <img src="/images/portrait-casquette.jpg" alt={t.hero.alt} />
          </div>
        </section>

        <section className="white-band rounded-top">
          <div className="wrap section">
          <div className="intro">
            <p className="kicker">{t.how.kicker}</p>
            <h2>{t.how.title}</h2>
            <p className="lead-sm">{t.how.text}</p>
          </div>
          <WaveSurfer />
          <div className="grid3">
            {t.how.steps.map((m) => (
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
              <p className="kicker kicker-yellow">{t.services.kicker}</p>
              <h2 className="on-dark">{t.services.title}</h2>
              <p className="on-dark-muted wide">{t.services.text}</p>
            </div>
            <div className="grid3 grid-services">
              {t.services.items.map((s, i) => (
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
            <p className="kicker">{t.work.kicker}</p>
            <h2>{t.work.title}</h2>
          </div>
          <Gallery lang={lang} />
          <p className="note">{t.work.note}</p>
        </section>

        <section id="temoignages" className="white-band rounded">
          <div className="wrap section">
            <div className="testi-head">
              <div className="intro">
                <p className="kicker">{t.testimonials.kicker}</p>
                <h2>{t.testimonials.title}</h2>
                <p className="lead-sm">{t.testimonials.text}</p>
              </div>
            </div>
            <div className="featured">
              <span className="featured-mark" aria-hidden="true">“</span>
              <div className="featured-text">
                <p className="featured-quote">{t.testimonials.featured}</p>
                <p className="muted">{t.testimonials.featuredMore}</p>
                <p className="bubble-tag">{t.testimonials.featuredTag}</p>
              </div>
            </div>
            <div className="bubbles">
              {t.testimonials.items.map((b) => (
                <figure className={b.r ? 'bubble bubble-blue' : 'bubble'} key={b.q}>
                  <blockquote>{qo}{b.q}{qc}</blockquote>
                  <figcaption className="bubble-tag">{b.t}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap section split">
            <div className="events-photos">
              <img className="ev-tall" src="/images/conference-salle.jpg" alt={t.events.alts.stage} loading="lazy" />
              <img className="ev-small" src="/images/atelier.jpg" alt={t.events.alts.workshop} loading="lazy" style={{ objectPosition: 'center 30%' }} />
              <img className="ev-small" src="/images/conference.jpg" alt={t.events.alts.talk} loading="lazy" style={{ objectPosition: '35% center' }} />
              <img src="/images/cheffe.jpg" alt={t.events.alts.chef} loading="lazy" style={{ objectPosition: 'center 30%' }} />
              <img src="/images/retraite-atelier.jpg" alt={t.events.alts.retreat} loading="lazy" style={{ objectPosition: '60% center' }} />
            </div>
            <div className="split-text">
              <p className="kicker">{t.events.kicker}</p>
              <h2>{t.events.title}</h2>
              <p className="lead-sm">{t.events.text}</p>
              <div className="stats">
                {t.events.stats.map(([n, l]) => (
                  <div key={n}><span className="stat">{n}</span><span>{l}</span></div>
                ))}
                <div><span className="stat">10K+</span><span>{t.events.instaStat[0]}<a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer">Instagram</a>{t.events.instaStat[1]}</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="parcours" className="white-band">
          <div className="wrap section split split-top">
          <div className="split-text grow">
            <p className="kicker">{t.background.kicker}</p>
            <h2>{t.background.title}</h2>
            <p className="lead-sm">{t.background.text}</p>
            <TimelineTrail>
            <ol className="timeline">
              {t.background.timeline.map((e) => (
                <li key={e.t}>
                  <span className="dot" aria-hidden="true" />
                  <span className="date">{e.date}</span>
                  <h3>{e.t}</h3>
                  <p className="muted">{e.d}</p>
                  {e.extra.map(([k, v]) => (
                    <p className="small" key={k}><strong>{k}{lang === 'fr' ? ' :' : ':'}</strong> {v}</p>
                  ))}
                </li>
              ))}
            </ol>
            </TimelineTrail>
            <a href="/cv-virginie-timmermans.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline self-start" hrefLang="fr">{t.background.cv}</a>
          </div>
          <div className="side">
            <img className="side-photo" src="/images/au-travail.jpg" alt={t.background.sideAlt} loading="lazy" />
            <div className="box box-cream facts">
              {t.background.facts.map(([k, v]) => (
                <Fragment key={k}>
                  <p className="fact-t">{k}</p>
                  <p className="muted">{v}</p>
                </Fragment>
              ))}
            </div>
          </div>
          </div>
        </section>

        <section className="wrap coach-wrap">
          <div className="coach">
            <div className="coach-text">
              <p className="coach-title">{t.coach.title}</p>
              <p className="muted">{t.coach.text}</p>
            </div>
            <a href="https://www.weshfood.com/accompagnement-marketing" className="btn btn-outline" target="_blank" rel="noopener noreferrer">{t.coach.cta}</a>
          </div>
        </section>

        <section id="contact" className="dark">
          <div className="wrap section split">
            <div className="split-text grow">
              <p className="kicker kicker-yellow">{t.contact.kicker}</p>
              <h2 className="on-dark big">{t.contact.title}</h2>
              <p className="on-dark-muted">{t.contact.text}</p>
              <p className="places">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                {t.contact.places}
              </p>
              <div className="btns">
                <a href="mailto:virginie.timmermans@gmail.com" className="btn btn-yellow">virginie.timmermans@gmail.com</a>
                <a href="https://wa.me/32473699578" target="_blank" rel="noopener noreferrer" className="btn btn-line-yellow btn-icon" aria-label={t.contact.whatsappLabel}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.2-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>
                  WhatsApp
                </a>
                <a href="https://www.linkedin.com/in/virginie-timmermans/" target="_blank" rel="noopener noreferrer" className="btn btn-line">LinkedIn</a>
                <a href="https://www.instagram.com/weshfood/" target="_blank" rel="noopener noreferrer" className="btn btn-line">Instagram</a>
              </div>
            </div>
            <div className="contact-photo">
              <img src="/images/portrait-balancoire.jpg" alt={t.contact.alt} loading="lazy" style={{ objectPosition: 'center 25%' }} />
            </div>
          </div>
          <footer className="footer">
            <p className="wrap">{t.contact.footer}</p>
          </footer>
        </section>
      </main>
    </>
  );
}
