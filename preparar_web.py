"""Genera la carpeta «web», lista para arrastrar a Netlify, a partir de index.html.  Uso: python3 preparar_web.py <ruta de peerjs.min.js>"""
import json, pathlib, shutil, sys
from PIL import Image, ImageDraw
aqui = pathlib.Path(__file__).resolve().parent; web = aqui / 'web'; web.mkdir(exist_ok=True)
if len(sys.argv) > 1: shutil.copyfile(sys.argv[1], web / 'peerjs.min.js')
if not (web / 'peerjs.min.js').is_file(): raise SystemExit('Falta peerjs.min.js: pásalo como argumento')
h = (aqui / 'index.html').read_text(encoding='utf-8')
marca = '<style>\n:root'
if h.count(marca) != 1 or h.count('<claude-share></claude-share>') != 2: raise SystemExit('index.html ha cambiado: revisa este script')
h = h.replace(marca, '''<meta name="theme-color" content="#0d2942">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Alcarasers">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icono-192.png">
<link rel="apple-touch-icon" href="icono-180.png">
<script src="peerjs.min.js" defer></script>
''' + marca).replace('<claude-share></claude-share>', '')
h = h.replace('</body>', "<script>if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n</body>")
(web / 'index.html').write_text(h, encoding='utf-8')
(web / 'manifest.webmanifest').write_text(json.dumps({'name': 'Alcarasers', 'short_name': 'Alcarasers', 'lang': 'es', 'start_url': './', 'display': 'fullscreen',
    'orientation': 'landscape', 'background_color': '#0d2942', 'theme_color': '#0d2942',
    'icons': [{'src': f'icono-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', 'purpose': 'any maskable'} for n in (192, 512)]}, ensure_ascii=False, indent=1), encoding='utf-8')
g = Image.new('RGB', (1024, 1024), '#c65a33'); d = ImageDraw.Draw(g)
d.rectangle((0, 690, 1024, 745), fill='#fbf7f0'); d.ellipse((300, 600, 760, 690), fill='#8a351b'); d.ellipse((262, 150, 762, 650), fill='#e2f23c')
c = g.copy(); k = ImageDraw.Draw(c); k.ellipse((-300, 120, 400, 680), outline='#fbf7f0', width=30); k.ellipse((624, 120, 1324, 680), outline='#fbf7f0', width=30)
m = Image.new('L', g.size, 0); ImageDraw.Draw(m).ellipse((262, 150, 762, 650), fill=255); g.paste(c, (0, 0), m)
for n in (180, 192, 512): g.resize((n, n), Image.LANCZOS).save(web / f'icono-{n}.png')
(web / 'robots.txt').write_text('User-agent: *\nDisallow: /\n')
(web / 'sw.js').write_text('''// Permite jugar contra la máquina sin conexión: red primero, copia guardada si no hay red.
const CACHE = 'alcarasers', FICHEROS = ['./', 'index.html', 'peerjs.min.js', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHEROS))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.startsWith('/.netlify/')) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, k))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
''', encoding='utf-8')
print('web:', ', '.join(sorted(p.name for p in web.iterdir())))
