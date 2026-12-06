import { useEffect, useRef, useState } from 'react';
import { ChatError, forgetConversation, sendMessage } from '../api/chat.js';
import { EMAIL } from '../data/content.js';

const SUGGESTIONS = [
  "Quels projets d'IA Adam a-t-il réalisés ?",
  'Quelle expérience en data engineering ?',
  'Quand est-il disponible ?'
];
const GREETING = { role: 'assistant', content: "Bonjour, je réponds à vos questions sur Adam : son parcours, ses projets, ses compétences et sa disponibilité." };
const STORE = 'chat-session';
const TOKENS_PER_QUESTION = 4000; // about what one question costs, to turn the budget into questions

function load() {
  try { return JSON.parse(sessionStorage.getItem(STORE)) || null; } catch { return null; }
}

/* A chat bubble, bottom right, that talks to adamsirri-api. The conversation survives a reload
   of the page (sessionStorage) and ends with the browser tab. */
export default function ChatWidget() {
  const saved = load();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(saved?.messages || [GREETING]);
  const [conversationId, setConversationId] = useState(saved?.conversationId || null);
  const [closed, setClosed] = useState(saved?.closed || false);
  const [tokensLeft, setTokensLeft] = useState(saved?.tokensLeft ?? null);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const input = useRef(null);
  const log = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify({ messages, conversationId, closed, tokensLeft })); } catch { /* storage off */ }
  }, [messages, conversationId, closed, tokensLeft]);

  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' }); }, [messages, busy, open]);

  // On phones the keyboard covers the page without resizing it (Chrome Android, Safari):
  // follow the visible part of the screen so the input stays above the keyboard.
  useEffect(() => {
    const vv = window.visualViewport;
    const root = document.documentElement.style;
    if (!open || !vv) return;
    const fit = () => {
      root.setProperty('--vv-h', `${vv.height}px`);
      root.setProperty('--kb', `${Math.max(0, innerHeight - vv.height - vv.offsetTop)}px`);
    };
    // When the keyboard opens the panel shrinks: keep the latest message in view.
    const onResize = () => {
      fit();
      requestAnimationFrame(() => { const l = log.current; if (l) l.scrollTop = l.scrollHeight; });
    };
    fit();
    vv.addEventListener('resize', onResize);
    vv.addEventListener('scroll', fit);
    return () => {
      vv.removeEventListener('resize', onResize);
      vv.removeEventListener('scroll', fit);
      root.removeProperty('--vv-h');
      root.removeProperty('--kb');
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]);

  async function ask(text) {
    const q = text.trim();
    if (!q || busy || closed) return;
    setDraft('');
    setMessages(m => [...m, { role: 'user', content: q }]);
    setBusy(true);
    try {
      const r = await sendMessage(q, conversationId);
      setConversationId(r.conversationId);
      setMessages(m => [...m, { role: 'assistant', content: r.reply }]);
      if (r.closed) setClosed(true);
      if (r.tokensLeft !== null) setTokensLeft(r.tokensLeft);
    } catch (err) {
      const e = err instanceof ChatError ? err : new ChatError("L'assistant ne répond pas pour le moment.");
      setMessages(m => [...m, { role: 'error', content: e.message }]);
      if (e.closed) setClosed(true);
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  }

  function restart() {
    if (conversationId) forgetConversation(conversationId);
    setConversationId(null);
    setMessages([GREETING]);
    setClosed(false);
    input.current?.focus();
  }

  const questionsLeft = tokensLeft === null ? null : Math.floor(tokensLeft / TOKENS_PER_QUESTION);
  const fresh = messages.length === 1;

  return (
    <div className="chatw">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Assistant : questions sur Adam">
          <header className="chat-head">
            <div>
              <b>Questions sur Adam</b>
              <small>Assistant IA · répond à partir de son parcours</small>
            </div>
            <div className="chat-tools">
              {!fresh && <button type="button" className="chat-tool" onClick={restart}>Recommencer</button>}
              <button type="button" className="chat-tool icon" aria-label="Fermer" onClick={() => { setOpen(false); toggle.current?.focus(); }}>
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
              </button>
            </div>
          </header>

          <div className="chat-log" ref={log} aria-live="polite">
            {messages.map((m, i) => <p key={i} className={`chat-msg ${m.role}`}>{m.content}</p>)}
            {busy && <p className="chat-msg assistant typing-msg" aria-label="L'assistant écrit"><i /><i /><i /></p>}
            {fresh && !busy && (
              <div className="chat-sugg">
                {SUGGESTIONS.map(s => <button key={s} type="button" onClick={() => ask(s)}>{s}</button>)}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={e => { e.preventDefault(); ask(draft); }}>
            <textarea
              ref={input} rows={1} value={draft} maxLength={1000}
              placeholder={closed ? 'Conversation terminée' : 'Votre question…'}
              disabled={closed} aria-label="Votre question"
              onChange={e => setDraft(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(draft); } }}
            />
            <button type="submit" className="chat-send" disabled={busy || closed || !draft.trim()} aria-label="Envoyer">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" /></svg>
            </button>
          </form>
          <p className="chat-foot">
            {closed ? `Pour aller plus loin, écrivez à Adam : ${EMAIL}`
              : questionsLeft !== null && questionsLeft <= 5 ? `Encore environ ${questionsLeft} question${questionsLeft > 1 ? 's' : ''} aujourd'hui`
              : "L'IA peut se tromper : vérifiez auprès d'Adam."}
          </p>
        </section>
      )}

      <button ref={toggle} type="button" className="chat-toggle" aria-expanded={open} aria-label={open ? "Fermer l'assistant" : "Poser une question sur Adam"} onClick={() => setOpen(o => !o)}>
        {open
          ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
          : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4.2V2.4M3 6.7a2.5 2.5 0 0 1 2.5-2.5h5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 3 10.7zM6.2 8.2v.5M9.8 8.2v.5M6.6 10.8h2.8M1.2 7.6v2.2M14.8 7.6v2.2" /><circle cx="8" cy="1.7" r=".7" /></svg>}
        <span>{open ? 'Fermer' : 'Questions sur Adam'}</span>
      </button>
    </div>
  );
}
