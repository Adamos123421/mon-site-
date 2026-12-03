import { useState } from 'react';
import Demo from './Demo.jsx';
import { useReveal } from '../hooks.js';

function Work({ w }) {
  const ref = useReveal();
  return (
    <article className="work" id={w.id}>
      <div className="w-text reveal" ref={ref}>
        <h2>{w.title}</h2>
        <p className="w-meta">{w.meta}</p>
        {w.paras.map((p, i) => <p key={i}>{p}</p>)}
        <ul className="tags">{w.tags.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
      <Demo {...w.demo} />
    </article>
  );
}

/* themes: optional list of [key, label]; when given, chips filter the works by theme. */
export default function Works({ id, title, works, themes }) {
  const [theme, setTheme] = useState('all');
  const shown = theme === 'all' ? works : works.filter(w => w.themes?.includes(theme));
  return (
    <section id={id} className="works">
      <h2 className="sec-title works-title">{title}</h2>
      {themes && (
        <div className="filters" role="group" aria-label="Filtrer les réalisations">
          {[['all', 'Tout'], ...themes].map(([k, label]) => (
            <button key={k} type="button" className="chip" aria-pressed={theme === k} onClick={() => setTheme(k)}>
              {label}
              <span className="n">{k === 'all' ? works.length : works.filter(w => w.themes?.includes(k)).length}</span>
            </button>
          ))}
        </div>
      )}
      {shown.map(w => <Work key={w.id} w={w} />)}
    </section>
  );
}
