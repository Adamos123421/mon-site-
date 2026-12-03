import { useState } from 'react';

const Sun = () => <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3" /><path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1" /></svg>;
const Moon = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.6A5.5 5.5 0 1 1 6.4 2.5a4.5 4.5 0 0 0 7.1 7.1Z" /></svg>;

/* Switches between the light and dark themes and remembers the choice. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const html = document.documentElement;
    html.classList.add('theming');
    html.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#16171c' : '#f5f4ef';
    try { localStorage.setItem('theme', next); } catch { /* private mode: the choice lasts this visit */ }
    setTimeout(() => html.classList.remove('theming'), 300);
    setTheme(next);
  };
  const dark = theme === 'dark';
  return (
    <button className="theme" type="button" onClick={toggle} aria-label={dark ? 'Passer en thème clair' : 'Passer en thème sombre'}>
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
