// Form delivery through Web3Forms (https://web3forms.com).
//
// Why a service at all: the site is static files with no server of its own, so
// something outside has to turn a form post into an email. Web3Forms does that
// from the browser, needs no account, and works on any host we pick for the
// preview link. The access key is tied to one inbox (ku3@kohlex.com for now) and
// is meant to sit in public page code, so it is not a secret.
//
// No key set = delivery is off. Forms still validate, then say plainly that
// nothing was sent. Set PUBLIC_WEB3FORMS_KEY in .env (see .env.example).
import { SITE } from '../config';

const KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;
const ENDPOINT = 'https://api.web3forms.com/submit';

export const deliveryOn = Boolean(KEY);

export type Result =
  | { ok: true }
  | { ok: false; reason: 'off' }
  | { ok: false; reason: 'failed'; detail: string };

export async function deliver(subject: string, fields: Record<string, string>, replyTo?: string): Promise<Result> {
  if (!KEY) return { ok: false, reason: 'off' };

  const body = new FormData();
  body.append('access_key', KEY);
  body.append('subject', subject);
  body.append('from_name', `${SITE.name} website`);
  if (replyTo) body.append('replyto', replyTo);
  body.append('botcheck', ''); // Web3Forms' own spam check; must stay empty
  for (const [k, v] of Object.entries(fields)) body.append(k, v);

  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), 15000);
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: timeout.signal });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) return { ok: true };
    return { ok: false, reason: 'failed', detail: `${res.status} ${json.message ?? json.body?.message ?? ''}`.trim() };
  } catch (err) {
    return { ok: false, reason: 'failed', detail: String(err) };
  } finally {
    clearTimeout(timer);
  }
}
