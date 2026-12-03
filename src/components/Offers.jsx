import { OFFERS } from '../data/content.js';

const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg>;

export default function Offers() {
  return (
    <section id="offre" className="offer">
      <h2 className="sec-title">Ce que l'IA peut faire pour votre entreprise</h2>
      <ol className="offer-list">
        {OFFERS.map(o => (
          <li key={o.to}>
            <a href={`#${o.to}`}>
              <b>{o.title}</b>
              <span>{o.text}</span>
              <em>{o.link}<Arrow /></em>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
