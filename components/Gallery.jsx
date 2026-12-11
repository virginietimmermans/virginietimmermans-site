'use client';

import { useState } from 'react';
import { categories, categoriesEn, projects } from './projects';
import { home } from '../content/home';

const catsOf = (p) => p.cats || [p.cat];

function Visual({ p, t, title }) {
  if (p.visual === 'mail') {
    return (
      <div className="vis vis-soft vis-mail">
        <div className="mail">
          <div className="mail-head">
            <span className="mail-av" aria-hidden="true">WF</span>
            <span className="mail-from">Wesh Food</span>
            <span className="mail-tag">{t.mail.tag}</span>
          </div>
          <p className="mail-subject">{t.mail.subject}</p>
          <p className="mail-pre">{t.mail.pre}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="vis">
      <img src={p.img} alt={title} loading="lazy" style={{ objectPosition: p.pos || 'center' }} />
    </div>
  );
}

export default function Gallery({ lang = 'fr' }) {
  const t = home[lang].gallery;
  const catLabel = (c) => (lang === 'en' ? categoriesEn[c] || c : c);
  // Textes du projet dans la langue de la page (le français sert de secours).
  const text = (p) => (lang === 'en' ? { ...p, ...p.en } : p);

  const [filter, setFilter] = useState('Tout');
  const shown = projects.filter((p) => filter === 'Tout' || catsOf(p).includes(filter));

  return (
    <>
      <div className="filters" role="group" aria-label={t.filterLabel}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={c === filter ? 'filter on' : 'filter'}
            aria-pressed={c === filter}
            onClick={() => setFilter(c)}
          >
            {catLabel(c)}
          </button>
        ))}
      </div>
      <div className="cards">
        {shown.map((p) => {
          const x = text(p);
          return (
            <article className="card" key={p.title}>
              <Visual p={p} t={t} title={x.title} />
              <div className="card-body">
                <div className="tags">
                  <span className="tag">{catsOf(p).map(catLabel).join(' · ')}</span>
                  {p.isNew && <span className="tag tag-new">{t.isNew}</span>}
                </div>
                <h3>{x.title}</h3>
                <p className="card-what">{x.what}</p>
                <p className="card-desc">{x.desc}</p>
                {p.url && (
                  <a className="card-link" href={p.url} target="_blank" rel="noopener noreferrer">
                    {x.linkLabel || t.visit} →
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
