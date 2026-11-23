'use client';

import { useState } from 'react';
import { categories, projects } from './projects';

const palette = [
  { name: 'Blanc Coco', hex: '#FFFFFF', text: '#86313F', border: true },
  { name: "Crème d'Avoine", hex: '#FFF8E8', text: '#86313F', border: true },
  { name: "Bouillon d'Or", hex: '#FCD581', text: '#86313F' },
  { name: 'Rouge Betterave', hex: '#86313F', text: '#FFFFFF' },
  { name: 'Vert Kale', hex: '#315659', text: '#FFFFFF' },
];

function Envelope({ n }) {
  return (
    <div className="env">
      <svg width="24" height="18" viewBox="0 0 24 18" aria-hidden="true">
        <rect x="1" y="1" width="22" height="16" rx="2" fill="#FFFFFF" stroke="var(--blue)" strokeWidth="1.6" />
        <path d="M1.5 2.5l10.5 7 10.5-7" fill="none" stroke="var(--blue)" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span>{n}</span>
    </div>
  );
}

function Visual({ p }) {
  if (p.visual === 'two') {
    return (
      <div className="vis vis-two">
        <img src={p.img2} alt={p.alt2} loading="lazy" style={{ objectPosition: 'center 35%' }} />
        <img src={p.img} alt={p.title} loading="lazy" />
      </div>
    );
  }
  if (p.visual === 'mail') {
    return (
      <div className="vis vis-soft vis-mail">
        <div className="mail">
          <div className="mail-head">
            <span className="mail-av" aria-hidden="true">WF</span>
            <span className="mail-from">WeshFood</span>
            <span className="mail-tag">Newsletter</span>
          </div>
          <p className="mail-subject">🥛 Lait cru : le come-back le plus stylé depuis les Spice Girls</p>
          <p className="mail-pre">Un sujet sérieux, un ton qui donne envie d'ouvrir…</p>
        </div>
      </div>
    );
  }
  if (p.visual === 'palette') {
    return (
      <div className="vis vis-soft vis-palette" role="img" aria-label="Palette de 5 couleurs de Je Clic Naturel">
        {palette.map((c) => (
          <div key={c.name} className="swatch" style={{ background: c.hex, color: c.text, border: c.border ? '1px solid var(--line)' : 'none' }}>
            <span className="swatch-name">{c.name}</span>
            <span className="swatch-hex">{c.hex}</span>
          </div>
        ))}
      </div>
    );
  }
  if (p.visual === 'funnel') {
    const steps = ["Page d'accueil", 'Inscription', 'Vidéo', 'Réservation', 'Confirmation'];
    return (
      <div className="vis vis-soft vis-funnel">
        <div className="steps">
          <div className="steps-line" aria-hidden="true" />
          {steps.map((s, i) => (
            <div className="step" key={s}>
              <span className="step-n">{i + 1}</span>
              <span className="step-label">{s}</span>
            </div>
          ))}
        </div>
        <div className="mails" role="img" aria-label="Après l'inscription, la personne reçoit une série de 5 emails automatiques">
          <div className="mails-line" aria-hidden="true" />
          <svg className="mails-arrow" width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true">
            <path d="M2 1l6 6-6 6" stroke="var(--blue-35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="mails-row" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => <Envelope key={n} n={n} />)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="vis">
      <img src={p.img} alt={p.title} loading="lazy" style={{ objectPosition: p.pos || 'center' }} />
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('Tout');
  const shown = projects.filter((p) => filter === 'Tout' || p.cat === filter);

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrer les réalisations">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={c === filter ? 'filter on' : 'filter'}
            aria-pressed={c === filter}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="cards">
        {shown.map((p) => (
          <article className="card" key={p.title}>
            <Visual p={p} />
            <div className="card-body">
              <div className="tags">
                <span className="tag">{p.cat}</span>
                {p.isNew && <span className="tag tag-new">Nouveau</span>}
              </div>
              <h3>{p.title}</h3>
              <p className="card-what">{p.what}</p>
              <p className="card-desc">{p.desc}</p>
              {p.url && (
                <a className="card-link" href={p.url} target="_blank" rel="noopener noreferrer">
                  {p.linkLabel || 'Voir le site'} →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
