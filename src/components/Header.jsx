import { useActiveSection } from '../hooks.js';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [
  ['offre', 'Offres', ['offre']],
  ['travaux', 'Réalisations', ['travaux', 'processus']],
  ['parcours', 'Parcours', ['parcours']],
  ['contact', 'Contact', ['contact']]
];

/* AD drawn in three parallel strokes: a thick stroke, hollowed by a medium one,
   with a thin one back in the middle. Done as a mask so the gaps stay transparent. */
const LETTERS = ['M3 30V4H17V30M3 17H17', 'M23 30V4H31Q37 4 37 10V24Q37 30 31 30Z'];
function Monogram() {
  return (
    <svg viewBox="0 0 40 34" aria-hidden="true">
      <mask id="ad-lines" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="34">
        <g fill="none" strokeLinejoin="miter">
          {LETTERS.map(d => <path key={d + 1} d={d} stroke="#fff" strokeWidth="6.2" />)}
          {LETTERS.map(d => <path key={d + 2} d={d} stroke="#000" strokeWidth="3.6" />)}
          {LETTERS.map(d => <path key={d + 3} d={d} stroke="#fff" strokeWidth="1.2" />)}
        </g>
      </mask>
      <rect width="40" height="34" fill="currentColor" mask="url(#ad-lines)" />
    </svg>
  );
}

export default function Header() {
  const active = useActiveSection(['accueil', ...LINKS.flatMap(l => l[2])]);
  return (
    <header className="top">
      <a className="brand" href="#" aria-label="Adam Sirri, retour en haut"><Monogram /></a>
      <div className="top-right">
        <nav aria-label="Sections">
          {LINKS.map(([id, label, covers]) => (
            <a key={id} className={`nav-${id}`} href={`#${id}`} aria-current={covers.includes(active) ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
