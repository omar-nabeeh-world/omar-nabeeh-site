# صفحة مستقلة لكل درس: /<القسم>/<رقم الدرس>/ + فهرس /lessons/ . يتشغل بعد kit.py وقبل pwa.py
import os,json,html,re
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B='https://omar-nabeeh.pages.dev'
E=html.escape
AREAS=json.load(open('/tmp/areas.json'))
exec(open('kit.py',encoding='utf8').read().split('def page(')[0].split("AREAS=json.load")[0].split('subprocess.run')[0]) if False else None
CSS=open('kit.py',encoding='utf8').read().split("CSS='''")[1].split("'''")[0]
NAV='<nav class="np" aria-label="القائمة الرئيسية">'+''.join('<a href="%s">%s</a>'%l for l in [('/','الرئيسية'),('/library/','المكتبة'),('/lessons/','كل الدروس'),('/game/','مغامرة بايثون'),('/kit/','عدة الفصل'),('/parents/','للأهل'),('/about/','من نحن'),('/privacy/','الخصوصية')])+'</nav>'
def clip(t,n=155):
    t=re.sub(r'\s+',' ',t).strip()
    return t if len(t)<=n else t[:n].rsplit(' ',1)[0]+'…'
def page(path,title,desc,body,h1):
    url=B+path
    h=('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%s</title><meta name="description" content="%s">'
       '<link rel="canonical" href="%s"><meta name="robots" content="index,follow">'
       '<meta property="og:type" content="article"><meta property="og:site_name" content="عالم عمر ونبيه"><meta property="og:locale" content="ar_EG"><meta property="og:title" content="%s"><meta property="og:description" content="%s"><meta property="og:url" content="%s"><meta property="og:image" content="%s/icons/icon-512.png">'
       '<meta name="twitter:card" content="summary"><style>%s</style></head><body>%s<main><h1>%s</h1>%s</main><footer>عالم عمر ونبيه: مجاني، من غير حسابات، ومن غير بيع أو عمولات أو إعلانات. جميع الحقوق محفوظة.</footer></body></html>')%(E(title),E(desc),url,E(title),E(desc),url,B,CSS,NAV,E(h1),body)
    if path!='/lessons/':
        from urllib.parse import quote
        gc='<p style="margin-top:18px"><a href="https://classroom.google.com/share?url=%s" target="_blank" rel="noopener noreferrer" aria-label="شارك الصفحة دي مع فصلك على Google Classroom (بتفتح في تبويب جديد)" style="display:inline-block;background:#0f7b5f;color:#fff;font-weight:800;padding:10px 20px;border-radius:999px;text-decoration:none">📚 للمعلمين: شارك مع Google Classroom</a><br><small>الرابط بيفتح Google Classroom في تبويب جديد، ومفيش سكريبت من جوجل بيتحمل في صفحتنا.</small></p>'%quote(url,safe='')
        h=h.replace('</main>',gc+'</main>',1)
    d='site/'+path.strip('/'); os.makedirs(d,exist_ok=True)
    open(d+'/index.html','w',encoding='utf8').write(h)
urls=[]; idx=''
for a in AREAS:
    L=a['lessons']; idx+='<h2><a href="/%s/">%s %s</a></h2><ul>'%(a['id'],a['ico'],E(a['title']))
    for i,l in enumerate(L):
        p='/%s/%s/'%(a['id'],l['id']); urls.append(p)
        idx+='<li><a href="%s">%s</a></li>'%(p,E(l['title']))
        src=('<p>المصدر: <a href="%s" rel="noopener">%s</a></p>'%(E(l['src']['u']),E(l['src']['t']))) if l.get('src') else ('<p>%s</p>'%E(l.get('note',''))) if l.get('note') else ''
        rv='<p><b>%s</b></p>'%E(a['review']) if a.get('review') else ''
        body=('<p><a href="/%s/">← %s</a></p><p>%s</p>%s<h2>الفكرة</h2><ul>%s</ul><h2>سؤال</h2><p>%s</p><ul>%s</ul><p><b>الإجابة:</b> %s. %s</p>%s'
              '<p><a href="/%s/#%s"><b>جرّب الدرس تفاعلي (بنجوم وملصق)</b></a></p><p>'%(a['id'],E(a['title']),E(l['sub']),rv,''.join('<li>%s</li>'%E(c) for c in l['cards']),E(l['q']),''.join('<li>%s</li>'%E(x) for x in l['opts']),E(l['opts'][l['a']]),E(l['why']),src,a['id'],l['id']))
        if i>0: body+='<a href="/%s/%s/">← %s</a> '%(a['id'],L[i-1]['id'],E(L[i-1]['title']))
        if i<len(L)-1: body+='<a href="/%s/%s/">%s →</a>'%(a['id'],L[i+1]['id'],E(L[i+1]['title']))
        body+='</p>'
        page(p,'%s | %s | عمر ونبيه'%(l['title'],a['title']),clip('%s %s'%(l['sub'],l['cards'][0] if l['cards'] else '')),body,l['title'])
    idx+='</ul>'
page('/lessons/','كل الدروس | عالم عمر ونبيه','فهرس كل دروس عالم عمر ونبيه حسب القسم، كل درس معاه مصدره.','<p>%d درس في %d قسم. كل درس صفحة لوحده، ومعاه مصدره أو ملحوظة واضحة.</p>%s'%(len(urls),len(AREAS),idx),'كل الدروس')
sm=open('site/sitemap.xml',encoding='utf8').read()
sm=sm.replace('</urlset>',''.join('<url><loc>%s%s</loc></url>\n'%(B,x) for x in ['/lessons/']+urls)+'</urlset>')
open('site/sitemap.xml','w',encoding='utf8').write(sm)
print('lesson pages',len(urls))
