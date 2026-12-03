import { useState } from 'react';
import { EMAIL } from '../data/content.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* no clipboard: the mailto link still works */ }
  };
  return (
    <section id="contact" className="contact">
      <h2>Quelle tâche voulez-vous ne plus faire à la main ?</h2>
      <p>Dites-moi ce qui prend du temps à vos équipes, je vous dis ce que l'IA peut en automatiser.</p>
      <div className="contact-actions">
        <a className="btn big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className="btn big ghost copy" type="button" onClick={copy} aria-live="polite">
          {copied ? 'Adresse copiée' : "Copier l'adresse"}
        </button>
      </div>
    </section>
  );
}
