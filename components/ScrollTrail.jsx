'use client';

import { useEffect, useRef, useState } from 'react';

// Progression de 0 à 1 selon la position de l'élément dans l'écran.
function useScrollProgress(ref, start = 0.85, span = 0.6) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setP(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh * span;
      const v = (vh * start - r.top) / total;
      setP(Math.max(0, Math.min(1, v)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, start, span]);
  return p;
}

// Petit surfeur qui trace une vague de gauche à droite.
const WAVE = 'M0 46 Q75 14 150 46 T300 46 T450 46 T600 46 T750 46 T900 46 T1050 46 T1200 46';

export function WaveSurfer() {
  const box = useRef(null);
  const path = useRef(null);
  const p = useScrollProgress(box, 0.9, 0.2);
  const [len, setLen] = useState(0);
  const [size, setSize] = useState({ w: 1200, h: 100 });
  const [pos, setPos] = useState({ x: 0, y: 0, a: 0 });

  useEffect(() => {
    if (path.current) setLen(path.current.getTotalLength());
    const el = box.current;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!len || !path.current) return;
    const sx = size.w / 1240, sy = size.h / 100;
    const l = Math.max(1, len * p);
    const a = path.current.getPointAtLength(l - 1);
    const b = path.current.getPointAtLength(l);
    setPos({
      x: (b.x + 20) * sx,
      y: (b.y + 30) * sy,
      a: (Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180) / Math.PI,
    });
  }, [p, len, size]);

  return (
    <div className="trail-wave" ref={box} aria-hidden="true">
      <svg viewBox="-20 -30 1240 100" preserveAspectRatio="none" className="trail-wave-line">
        <path d={WAVE} fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="4 8" vectorEffect="non-scaling-stroke" />
        <path ref={path} d={WAVE} fill="none" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          strokeDasharray={len || 1} strokeDashoffset={len ? len * (1 - p) : 1} />
      </svg>
      <svg className="trail-wave-rider" width="48" height="52" viewBox="-24 -44 48 52"
        style={{ transform: `translate(${pos.x - 24}px, ${pos.y - 44}px) rotate(${pos.a}deg)`, transformOrigin: '24px 44px' }}>
        <ellipse cx="0" cy="-3" rx="20" ry="4" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="1.5" />
        <g stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M-7 -6 L-3 -17 L2 -29" />
          <path d="M7 -6 L4 -17" />
          <path d="M-12 -24 L2 -26 L14 -30" />
        </g>
        <circle cx="4" cy="-35" r="4.5" fill="var(--ink)" />
      </svg>
    </div>
  );
}

// Ligne du temps qui se remplit, avec une petite icône qui change
// selon l'expérience traversée : crayon (Wesh Studio), bol (Wesh Food),
// ampoule (Eureka Food Agency), tasse (EXKi).
const ICONS = [
  <g key="crayon">
    <path d="M4 20 L5.2 15 L15 5.2 L18.8 9 L9 18.8 Z" fill="var(--yellow)" />
    <path d="M13.2 7 L17 10.8" />
    <path d="M4 20 L5.2 15 L9 18.8 Z" fill="var(--ink)" />
  </g>,
  <g key="bol">
    <path d="M3 11.5 H21 A9 7 0 0 1 3 11.5 Z" fill="var(--yellow)" />
    <path d="M9.5 8.5 C8.5 7 10.5 5.5 9.5 3.5" />
    <path d="M14.5 8.5 C13.5 7 15.5 5.5 14.5 3.5" />
  </g>,
  <g key="ampoule">
    <path d="M12 3 A6 6 0 0 1 15.5 13.8 V16 H8.5 V13.8 A6 6 0 0 1 12 3 Z" fill="var(--yellow)" />
    <path d="M9.5 19 H14.5" />
    <path d="M10.5 21.5 H13.5" />
  </g>,
  <g key="tasse">
    <path d="M4 9 H16 V14 A5 5 0 0 1 11 19 H9 A5 5 0 0 1 4 14 Z" fill="var(--yellow)" />
    <path d="M16 10.5 H18 A2 2 0 0 1 18 14.5 H16" />
    <path d="M8 6.5 V4" />
    <path d="M12 6.5 V4" />
  </g>,
];

export function TimelineTrail({ children }) {
  const box = useRef(null);
  const p = useScrollProgress(box, 0.7, 0.1);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const items = [...el.querySelectorAll('.timeline > li')];
    const h = el.clientHeight;
    const y = 12 + (h - 12) * p;
    let i = 0;
    items.forEach((li, k) => { if (li.offsetTop + 12 <= y + 8) i = k; });
    setIdx(Math.min(i, ICONS.length - 1));
  }, [p]);

  return (
    <div className="trail-tl" ref={box} style={{ '--p': p }}>
      <span className="trail-tl-fill" aria-hidden="true" />
      <span className="trail-tl-icon" aria-hidden="true">
        <svg key={idx} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {ICONS[idx]}
        </svg>
      </span>
      {children}
    </div>
  );
}
