// Temporal: borra únicamente los dos torneos de prueba. Se retira después de usarla.
import { getStore } from '@netlify/blobs';
import { IDS } from './torneo.mjs';
export default async (req) => {
  if (req.method !== 'POST') return new Response('lista', { status: 405 });
  const store = getStore({ name: 'torneos', consistency: 'strong' });
  const claves = ['55277', '51054'].flatMap((c) => [...IDS[1], 'torneo'].map((k) => `${c}/${k}`));
  await Promise.all(claves.map((k) => store.delete(k)));
  const quedan = (await Promise.all(claves.map((k) => store.get(k)))).filter((v) => v !== null).length;
  return Response.json({ claves: claves.length, quedan });
};
