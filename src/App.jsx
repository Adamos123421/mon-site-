import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Offers from './components/Offers.jsx';
import Works from './components/Works.jsx';
import Parcours from './components/Parcours.jsx';
import Contact from './components/Contact.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import { THEMES, WORKS } from './data/content.js';

export default function App() {
  return (
    <>
      <a className="skip" href="#offre">Aller au contenu</a>
      <Header />
      <main>
        <Hero />
        <Offers />
        <Works id="processus" title="Processus métier que j'automatise" works={WORKS.filter(w => w.group === 'processus')} />
        <Works id="travaux" title="Réalisations" works={WORKS.filter(w => w.group === 'travaux')} themes={THEMES} />
        <Parcours />
        <Contact />
      </main>
      <footer>Adam Sirri · 2026</footer>
      <ChatWidget />
    </>
  );
}
