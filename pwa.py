# يخلي الموقع يشتغل من غير نت ويتثبت على الموبايل كتطبيق.
# بيتشغل بعد extra.py:  bash build.sh && python3 pages.py && python3 extra.py && python3 pwa.py
import os, re, json, shutil, hashlib, zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))

shutil.copytree('public', 'site', dirs_exist_ok=True)

# كل صفحات الموقع
pages = []
for r, _, fs in os.walk('site'):
    for f in fs:
        if f == 'index.html':
            p = os.path.relpath(r, 'site')
            if not p.startswith('preview'): pages.append('/' if p == '.' else '/' + p + '/')
pages.sort()

home = open('site/index.html', encoding='utf8').read()
m = re.search(r'src="(/main\.js\?v=[0-9a-f]+)"', home)
assert m, 'main.js not found in site/index.html'
js = m.group(1)

fonts = ['/fonts/' + f for f in sorted(os.listdir('public/fonts')) if f.endswith('.woff2')] if os.path.isdir('public/fonts') else []
emo = ['/emoji/' + f for f in sorted(os.listdir('public/emoji')) if f.endswith('.webp')] if os.path.isdir('public/emoji') else []
assets = fonts + [js, '/icons/icon-192.png', '/icons/icon-512.png', '/icons/maskable-512.png', '/icons/apple-touch-icon.png', '/manifest.webmanifest', '/404.html']
h = hashlib.md5(json.dumps(pages + assets).encode())
for r, _, fs in sorted(os.walk('site')):
    for f in sorted(fs):
        if f not in ('sw.js',) and not f.endswith('.zip'):
            h.update(open(os.path.join(r, f), 'rb').read())
version = h.hexdigest()[:10]

manifest = {
    'name': 'عالم عمر ونبيه', 'short_name': 'عمر ونبيه',
    'description': 'ألعاب وقصص وكود للأطفال. مجاني، من غير حسابات ولا إعلانات، ويشتغل من غير نت.',
    'lang': 'ar', 'dir': 'rtl', 'start_url': '/', 'scope': '/', 'display': 'standalone',
    'background_color': '#fff8e8', 'theme_color': '#1c6f7a',
    'icons': [
        {'src': '/icons/icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
        {'src': '/icons/icon-512.png', 'sizes': '512x512', 'type': 'image/png'},
        {'src': '/icons/maskable-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'},
    ],
}
json.dump(manifest, open('site/manifest.webmanifest', 'w', encoding='utf8'), ensure_ascii=False, indent=1)

sw = '''// يتولد تلقائيا من pwa.py
const CACHE = 'omar-nabeeh-%s';
const PAGES = %s;
const ASSETS = %s;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.concat(PAGES))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('omar-nabeeh-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // الصفحة الجديدة من النت لو متاح، وإلا النسخة المحفوظة
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(x => x.put(r, c)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match(u.pathname.endsWith('/') ? u.pathname : u.pathname + '/')).then(x => x || caches.match('/'))));
    return;
  }
  // باقي الملفات (زي الأيقونات): من الحفظ لو موجودة، وإلا من النت وتتحفظ للمرة الجاية
  e.respondWith(caches.match(r).then(x => x || fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)); } return res; })));
});
''' % (version, json.dumps(pages), json.dumps(assets))
open('site/sw.js', 'w', encoding='utf8').write(sw)

HEAD = ('<script>try{if(localStorage.getItem("omar-mode")==="teen")document.documentElement.dataset.mode="teen"}catch(e){}</script>'
        '<link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#1c6f7a">'
        '<link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png">'
        '<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">'
        '<script>if("serviceWorker"in navigator)addEventListener("load",function(){navigator.serviceWorker.register("/sw.js")})</script>')
n = 0
for r, _, fs in os.walk('site'):
    for f in fs:
        if f.endswith('.html') and not f.startswith('google'):
            fp = os.path.join(r, f); s = open(fp, encoding='utf8').read()
            if 'rel="manifest"' not in s:
                s = s.replace('</head>', HEAD + '</head>', 1); open(fp, 'w', encoding='utf8').write(s); n += 1

with zipfile.ZipFile('site.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for r, _, fs in os.walk('site'):
        for f in fs:
            fp = os.path.join(r, f); z.write(fp, os.path.relpath(fp, 'site'))
print('pwa: %d pages cached, %d html updated, cache %s, zip %d' % (len(pages), n, version, os.path.getsize('site.zip')))
