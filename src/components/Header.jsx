import { useActiveSection } from '../hooks.js';
import ThemeToggle from './ThemeToggle.jsx';

const LINKS = [
  ['offre', 'Offres', ['offre', 'processus']],
  ['travaux', 'Réalisations', ['travaux']],
  ['parcours', 'Parcours', ['parcours']],
  ['contact', 'Contact', ['contact']]
];

export default function Header() {
  const active = useActiveSection(['accueil', ...LINKS.flatMap(l => l[2])]);
  return (
    <header className="top">
      <a className="brand" href="#">Adam Sirri</a>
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
