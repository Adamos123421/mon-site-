import Demo from './Demo.jsx';
import { ATTN_DEMO, ENGAGEMENTS, TIMELINE } from '../data/content.js';

export default function Parcours() {
  return (
    <section id="parcours" className="parcours">
      <h2 className="sec-title">Parcours</h2>
      <ol className="timeline">
        {TIMELINE.map(t => (
          <li key={t.who}>
            <span>{t.when}</span>
            <div><b>{t.who}</b>{t.what && <> · {t.what}</>}<p>{t.text}</p></div>
          </li>
        ))}
      </ol>

      <h2 className="sec-title">Engagements</h2>
      <div className="engage">
        <div className="e-text">
          {ENGAGEMENTS.map(e => (
            <div key={e.title}><h3>{e.title}</h3><p>{e.text}</p></div>
          ))}
        </div>
        <Demo {...ATTN_DEMO} />
      </div>
    </section>
  );
}
