/* Client of the backend (adamsirri-api).
   In dev, /api is forwarded to the backend by Vite (vite.config.js).
   In production, the site calls the backend on Fly.io directly. VITE_API_URL overrides it. */
const PROD_API = 'https://rag.adamsirri.com/api/health';
const BASE = (import.meta.env.VITE_API_URL || (import.meta.env.PROD ? PROD_API : '')).replace(/\/$/, '');

export class ChatError extends Error {
  constructor(message, { status, closed = false, resetAt = null } = {}) {
    super(message);
    this.status = status;
    this.closed = closed;
    this.resetAt = resetAt;
  }
}

/* Sends one message. Returns { conversationId, reply, closed, tokensLeft }. */
export async function sendMessage(message, conversationId) {
  let res;
  try {
    res = await fetch(`${BASE}/api/chat`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(conversationId ? { message, conversationId } : { message })
    });
  } catch {
    throw new ChatError("Impossible de joindre l'assistant. Vérifiez votre connexion et réessayez.");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ChatError(body.error || "L'assistant ne répond pas pour le moment.", {
      status: res.status,
      closed: res.status === 429 && Boolean(body.scope),
      resetAt: body.resetAt || null
    });
  }
  const left = res.headers.get('x-tokens-remaining');
  return { ...body, tokensLeft: left === null ? null : Number(left) };
}

/* Forgets the conversation on the server. Best effort: a failure changes nothing for the visitor. */
export function forgetConversation(conversationId) {
  return fetch(`${BASE}/api/chat/${conversationId}`, { method: 'DELETE' }).catch(() => {});
}
