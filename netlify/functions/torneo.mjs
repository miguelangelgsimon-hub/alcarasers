// Guarda los torneos en Netlify Blobs. Cada torneo y cada resultado van en su propia clave y solo se escriben una vez,
// así que dos móviles que envían a la vez no se pisan.
//   GET  ?c=12345                          -> {t, res}
//   POST {op:'new', t}                     -> {code}
//   POST {op:'res', c, id, r:{a,b,h,wo}}   -> {r}   (devuelve el resultado que ha quedado guardado)
import { getStore } from '@netlify/blobs';

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
export const IDS = [['r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'r10', 'r11', 'r12', 'r13', 'r14'], ['g0', 'g1', 'g2', 'g3', 'g4', 'g5', 's0', 's1', 'f']];

export function validaTorneo(t) {
  if (!t || typeof t !== 'object') return null;
  const { fmt, len, court, level, hum, ord, seed, real = 0 } = t;
  if (!int(fmt, 0, 1) || !int(len, 0, 2) || !int(court, 0, 2) || !int(level, 0, 2) || !int(real, 0, 1) || !int(seed, 0, 2 ** 31 - 1)) return null;
  if (!Array.isArray(hum) || hum.length !== 6 || !hum.every((v) => v === 0 || v === 1) || hum.filter(Boolean).length < 2) return null;
  if (!Array.isArray(ord) || [...ord].sort().join() !== '0,1,2,3,4,5') return null;
  return { fmt, len, court, level, real, hum, ord, seed };
}
const setOk = (a, b, len) => { const w = Math.max(a, b), l = Math.min(a, b); return len === 0 ? w === 3 && l < 3 : (w === 6 && l <= 4) || (w === 7 && (l === 5 || l === 6)); };
export function validaResultado(r, len) {
  if (!r || !int(r.a, 0, 5) || !int(r.b, 0, 5) || r.a === r.b || !Array.isArray(r.h) || r.h.length < 1 || r.h.length > 3) return null;
  if (!r.h.every((s) => Array.isArray(s) && s.length === 2 && int(s[0], 0, 7) && int(s[1], 0, 7) && setOk(s[0], s[1], len))) return null;
  const w = r.h.map((s) => (s[0] > s[1] ? 0 : 1)), n = [0, 1].map((k) => w.filter((x) => x === k).length), need = len === 2 ? 2 : 1;
  if (Math.max(...n) !== need || Math.min(...n) >= need || n[w[w.length - 1]] !== need) return null;
  return { a: r.a, b: r.b, h: r.h.map((s) => [s[0], s[1]]), wo: r.wo ? 1 : 0 };
}

export default async (req) => {
  try {
    const store = getStore({ name: 'torneos', consistency: 'strong' });
    if (req.method === 'GET') {
      const c = new URL(req.url).searchParams.get('c') || '';
      if (!/^\d{5}$/.test(c)) return json({ error: 'codigo' }, 400);
      const t = await store.get(`${c}/torneo`, { type: 'json' });
      if (!t) return json({ error: 'no-existe' }, 404);
      const ids = IDS[t.fmt], rs = await Promise.all(ids.map((id) => store.get(`${c}/${id}`, { type: 'json' }))), res = {};
      ids.forEach((id, i) => { if (rs[i]) res[id] = rs[i]; });
      return json({ t, res });
    }
    if (req.method !== 'POST') return json({ error: 'metodo' }, 405);
    const txt = await req.text();
    if (txt.length > 2000) return json({ error: 'tamano' }, 413);
    let q; try { q = JSON.parse(txt); } catch { return json({ error: 'json' }, 400); }
    if (q?.op === 'new') {
      const t = validaTorneo(q.t);
      if (!t) return json({ error: 'torneo' }, 400);
      for (let i = 0; i < 8; i++) {
        const code = String(10000 + Math.floor(Math.random() * 90000));
        const { modified } = await store.setJSON(`${code}/torneo`, t, { onlyIfNew: true });
        if (modified) return json({ code });
      }
      return json({ error: 'sin-codigo' }, 503);
    }
    if (q?.op === 'res') {
      if (!/^\d{5}$/.test(q.c || '')) return json({ error: 'codigo' }, 400);
      const t = await store.get(`${q.c}/torneo`, { type: 'json' });
      if (!t) return json({ error: 'no-existe' }, 404);
      const r = validaResultado(q.r, t.len);
      if (!r || !IDS[t.fmt].includes(q.id)) return json({ error: 'resultado' }, 400);
      const { modified } = await store.setJSON(`${q.c}/${q.id}`, r, { onlyIfNew: true });
      return json({ r: modified ? r : await store.get(`${q.c}/${q.id}`, { type: 'json' }) });
    }
    return json({ error: 'operacion' }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: 'servidor' }, 500);
  }
};
