# VideoObject + sitemap-video.xml للحلقات اللي نزلت فعلاً (بيتشغل بعد lessons.py وقبل pwa.py).
# الحلقات المجدولة مش بتدخل لحد ما ميعادها يعدّي، فلازم إعادة بناء بعد كل نشر.
import os, re, json, datetime
from xml.sax.saxutils import escape
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open('src/videos.tsx', encoding='utf8').read()
vids = [(m[0], m[1], m[2]) for m in re.findall(r"\{ id: '([^']+)', title: '([^']+)', at: '([^']+)'", src)]
now = datetime.datetime.now(datetime.timezone.utc)
live = [(i, t, a) for i, t, a in vids if datetime.datetime.fromisoformat(a) <= now]
SITE = 'https://omar-nabeeh.pages.dev'
PAGE = SITE + '/videos/'
def desc(t): return 'حلقة من قناة عمر وصاحبه الروبوت نبيه: ' + t + '. شرح بسيط بالعربي المصري للأطفال.'
objs = [{"@type": "VideoObject", "name": t, "description": desc(t), "thumbnailUrl": ["https://i.ytimg.com/vi/%s/hqdefault.jpg" % i],
         "uploadDate": a, "embedUrl": "https://www.youtube-nocookie.com/embed/" + i, "inLanguage": "ar", "isFamilyFriendly": True,
         "publisher": {"@type": "Organization", "name": "عمر ونبيه"}} for i, t, a in live]
ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": objs}, ensure_ascii=False) + '</script>'
p = 'site/videos/index.html'
h = open(p, encoding='utf8').read()
h = re.sub(r'<script type="application/ld\+json" data-v="1">.*?</script>', '', h, flags=re.S)
if live:
    h = h.replace('</head>', ld.replace('<script ', '<script data-v="1" ', 1).replace('<script data-v="1" type="application/ld+json">', '<script type="application/ld+json" data-v="1">') + '</head>', 1)
open(p, 'w', encoding='utf8').write(h)
x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n<url><loc>%s</loc>\n' % PAGE
for i, t, a in live:
    x += '<video:video><video:thumbnail_loc>https://i.ytimg.com/vi/%s/hqdefault.jpg</video:thumbnail_loc><video:title>%s</video:title><video:description>%s</video:description><video:player_loc>https://www.youtube-nocookie.com/embed/%s</video:player_loc><video:publication_date>%s</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video>\n' % (i, escape(t), escape(desc(t)), i, a)
x += '</url>\n</urlset>\n'
open('site/sitemap-video.xml', 'w', encoding='utf8').write(x)
r = open('site/robots.txt').read()
if 'sitemap-video' not in r: open('site/robots.txt', 'w').write(r.rstrip('\n') + '\nSitemap: ' + SITE + '/sitemap-video.xml\n')
print('videoseo:', len(live), 'of', len(vids), 'live')

# بيانات منظّمة للمنظمة مع sameAs (الصفحة الرئيسية ومن نحن)
org = {"@context": "https://schema.org", "@type": "Organization", "name": "عالم عمر ونبيه", "url": SITE + "/", "logo": SITE + "/icons/icon-192.png",
       "sameAs": ["https://www.youtube.com/channel/UCYwkaDBmpEuqnHOly_V2oiA", "https://www.instagram.com/shatoorcode/"]}
tag = '<script type="application/ld+json" data-org="1">' + json.dumps(org, ensure_ascii=False) + '</script>'
for pp in ('site/index.html', 'site/about/index.html'):
    hh = open(pp, encoding='utf8').read()
    hh = re.sub(r'<script type="application/ld\+json" data-org="1">.*?</script>', '', hh, flags=re.S).replace('</head>', tag + '</head>', 1)
    open(pp, 'w', encoding='utf8').write(hh)
print('org sameAs added')
