'use client';

import { useState } from 'react';
import { categories, projects } from './projects';

const catsOf = (p) => p.cats || [p.cat];

function Visual({ p }) {
  if (p.visual === 'mail') {
    return (
      <div className="vis vis-soft vis-mail">
        <div className="mail">
          <div className="mail-head">
            <span className="mail-av" aria-hidden="true">WF</span>
            <span className="mail-from">Wesh Food</span>
            <span className="mail-tag">Newsletter</span>
          </div>
          <p className="mail-subject">🥛 Lait cru : le come-back le plus stylé depuis les Spice Girls</p>
          <p className="mail-pre">Un sujet sérieux, un ton qui donne envie d'ouvrir…</p>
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
  const shown = projects.filter((p) => filter === 'Tout' || catsOf(p).includes(filter));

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
                <span className="tag">{catsOf(p).join(' · ')}</span>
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
