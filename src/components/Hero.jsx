import { useCallback, useEffect, useRef, useState } from 'react';
import { CONSOLE, EMAIL } from '../data/content.js';

const sleep = ms => new Promise(r => setTimeout(r, ms));

function Entry({ entry: [time, src, text, alert], fresh }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let b;
    const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setOn(true)); });
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b); };
  }, []);
  return (
    <li className={[on && 'on', fresh && 'fresh'].filter(Boolean).join(' ')}>
      <time>{time}</time>
      <span className={alert ? 'src warn' : 'src'}>{src}</span>
      <span className="txt">{text}</span>
      {alert
        ? <svg className="warn" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v5.5M8 12.2v.1" /></svg>
        : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>}
    </li>
  );
}

/* The agents' log plays once after the hero has entered; "Rejouer" plays it again. */
function Console() {
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const run = useRef(0);

  const play = useCallback(async () => {
    const id = ++run.current;
    setShown(0); setPlaying(true);
    await sleep(900);
    for (let i = 1; i <= CONSOLE.length; i++) {
      if (id !== run.current) return;
      setShown(i);
      await sleep(1300);
    }
    if (id === run.current) setPlaying(false);
  }, []);

  useEffect(() => { play(); return () => { run.current++; }; }, [play]);

  return (
    <div className="console h-in" style={{ '--i': 3 }}>
      <div className="c-head">
        <span className="c-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="c-title">Agents en service</span>
        <button className="c-replay" type="button" onClick={play}>Rejouer</button>
      </div>
      <ol className="c-log" aria-live="off">
        {CONSOLE.slice(0, shown).map((e, i) => (
          <Entry key={`${run.current}-${i}`} entry={e} fresh={playing && i === shown - 1} />
        ))}
      </ol>
      <p className="c-foot">Exemples tirés des réalisations ci-dessous</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero-text">
        <h1 className="h-in" style={{ '--i': 0 }}>Je vous aide à équiper votre entreprise avec l'IA pour automatiser vos tâches.</h1>
        <p className="lede h-in" style={{ '--i': 1 }}>Un ERP Odoo pensé pour vos métiers, des agents branchés sur vos outils, une IA qui lit vos mails et vos réclamations, et des pipelines de données comme ceux qui chargent 48 millions de lignes par jour chez Crédit Agricole.</p>
        <div className="cta h-in" style={{ '--i': 2 }}>
          <a className="btn" href={`mailto:${EMAIL}`}>Parler de votre projet</a>
          <a className="btn ghost" href="#travaux">Voir les réalisations</a>
        </div>
      </div>
      <Console />
    </section>
  );
}
