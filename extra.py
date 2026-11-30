import os,re,json,subprocess,time,zipfile,html,shutil,sys
B='https://omar-nabeeh.pages.dev'
os.chdir(os.path.dirname(os.path.abspath(__file__)))
subprocess.run('npx esbuild src/content.ts --bundle --format=cjs --outfile=/tmp/content.cjs >/dev/null 2>&1 && node -e "console.log(JSON.stringify(require(\'/tmp/content.cjs\').AREAS))" > /tmp/areas.json',shell=True,check=True)
AREAS=json.load(open('/tmp/areas.json'))
E_=html.escape
CH='https://www.youtube.com/channel/UCYwkaDBmpEuqnHOly_V2oiA'
CONTACT_EMAIL='omarandnabeeh@gmail.com'
MAIL='<a href="mailto:%s">%s</a>'%(CONTACT_EMAIL,CONTACT_EMAIL)
DELETE=('لطلب الاطلاع على بياناتك أو حذفها ابعت لنا على '+MAIL+'.') if CONTACT_EMAIL else 'لسه مفيش بريد مخصص لطلبات الاطلاع أو الحذف. متكتبش بريدك في تعليق عام.'
CONTACT=('ابعت لنا على '+MAIL+'، أو ') if CONTACT_EMAIL else ''
if not CONTACT_EMAIL: print('WARNING: CONTACT_EMAIL is empty')
LINKS=[('/','الرئيسية'),('/game/','مغامرة بايثون'),('/stories/','قصص'),('/puzzles/','ألغاز وألعاب'),('/makers/','الصنّاع'),('/library/','المكتبة'),('/safety/','أمان النت'),('/values/','أخلاق وقيم'),('/nature/','الطبيعة'),('/mech/','ميكاترونيكس'),('/sport/','الرياضة'),('/shop/','إزاي تشتري صح'),('/feel/','مشاعري'),('/body/','جسمي وصحتي'),('/friends/','صحابي والناس'),('/safe/','السلامة'),('/create/','صنّاع المحتوى'),('/album/','ألبومي'),('/week/','تقرير الأسبوع'),('/videos/','فيديوهات'),('/parents/','للأهل'),('/about/','من نحن'),('/privacy/','الخصوصية'),('/report/','تواصل وإبلاغ')]
NAVH='<nav aria-label="القائمة الرئيسية">'+''.join('<a href="%s">%s</a>'%l for l in LINKS)+'</nav>'
CSS='@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}body{font-family:"Baloo Bhaijaan 2",system-ui,Segoe UI,Tahoma,sans-serif;max-width:760px;margin:0 auto;padding:20px;line-height:1.9;color:#22303a;background:#fff8e8;font-size:18px}a{color:#1c6f7a}nav{display:flex;flex-wrap:wrap;gap:6px;font-size:15px;margin-bottom:24px}nav a{background:#fff;border-radius:999px;padding:6px 14px;text-decoration:none;font-weight:700;box-shadow:0 1px 2px rgba(34,48,58,.06),0 4px 12px rgba(34,48,58,.06)}h1{font-size:34px;color:#12525b;margin:8px 0}h2{font-size:22px;color:#12525b;margin-top:28px}main{background:#fff;border-radius:24px;padding:8px 24px 20px;box-shadow:0 1px 2px rgba(34,48,58,.06),0 6px 18px rgba(34,48,58,.08)}footer{margin-top:28px;font-size:14px;color:#5e6b74;text-align:center}'
def page(path,title,desc,body,status_noindex=False):
    h='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%s</title><meta name="description" content="%s">%s<style>%s</style></head><body>%s<main><h1>%s</h1>%s</main><footer>عالم عمر ونبيه: مجاني، من غير حسابات، ومن غير بيع أو عمولات أو إعلانات.</footer></body></html>'%(E_(title),E_(desc),'<meta name="robots" content="noindex">' if status_noindex else '<link rel="canonical" href="%s%s"><meta name="robots" content="index,follow">'%(B,path),CSS,NAVH,E_(title.split(' | ')[0]),body)
    d='site/'+path.strip('/')
    if path!='/404.html': os.makedirs(d,exist_ok=True)
    open((d+'/index.html') if path!='/404.html' else 'site/404.html','w',encoding='utf8').write(h)
page('/about/','من نحن | عالم عمر ونبيه','مين اللي بيعمل عالم عمر ونبيه، وإزاي بنختار المعلومات وبنذكر مصادرها.','''
<p>عمر وصاحبه الروبوت نبيه شخصيتين بنعلّم بيهم الأطفال الكود ومهارات الحياة بالعربي المصري. الموقع والقناة على يوتيوب مشروع عائلي مصري صغير، لسه في بدايته.</p>
<p>قناتنا على يوتيوب: <a href="%s">عمر وصاحبه الروبوت نبيه</a>. وكمان على إنستجرام.</p>
<p style="display:flex;gap:10px;flex-wrap:wrap"><a href="%s" target="_blank" rel="noopener noreferrer" aria-label="قناة عمر ونبيه على يوتيوب (بتفتح في تبويب جديد)" style="display:inline-block;background:#c4302b;color:#fff;font-weight:800;padding:12px 24px;border-radius:999px;text-decoration:none;min-height:48px">يوتيوب</a><a href="https://www.instagram.com/shatoorcode/" target="_blank" rel="noopener noreferrer" aria-label="حساب عمر ونبيه على إنستجرام (بيفتح في تبويب جديد)" style="display:inline-block;background:#b0307a;color:#fff;font-weight:800;padding:12px 24px;border-radius:999px;text-decoration:none;min-height:48px">إنستجرام</a></p>
<h2>وعدنا</h2>
<ul><li>كل حاجة مجانية، ومن غير حسابات.</li><li>مفيش إعلانات ولا بيع ولا عمولات.</li><li>مش بنطلب من الأطفال بيانات شخصية. تسجيل ولي الأمر اختياري. اقرا <a href="/privacy/">صفحة الخصوصية</a>.</li></ul>
<h2>إزاي بنشتغل</h2>
<ul><li>كل معلومة في الدروس معاها رابط مصدرها (جهة رسمية أو مرجع موثوق). لو معلومة ملهاش مصدر، بنكتب ده بوضوح أو منكتبهاش.</li>
<li>دروس الأخلاق والقيم قصص من عندنا، ومكتوب عليها إنها نص أولي لسه محتاج مراجعة مختص تربوي.</li>
<li>الترجمات للإنجليزي والألماني والفرنسي والإيطالي والإسباني مسودات، ومحدش متحدث أصلي راجعها لسه.</li>
<li>المشروع لسه ما عندوش جهة أو لجنة تربوية مراجعة. ده حدود حالية وبنقولها صراحة.</li></ul>
<h2>لو لقيت غلطة</h2><p>قولنا من <a href="/report/">صفحة التواصل والإبلاغ</a>.</p>'''%(CH,CH))
page('/privacy/','الخصوصية | عالم عمر ونبيه','إيه اللي الموقع بيحفظه وإيه اللي مش بيجمعه. بدون حسابات وبدون بيانات شخصية للأطفال.','''
<p>آخر تحديث: ٢٨ نوفمبر ٢٠٢٦.</p>
<h2>اللي مش بنعمله</h2>
<ul><li>مفيش حسابات.</li><li>مش بنطلب من الطفل اسم أو بريد أو رقم أو صورة.</li><li>مفيش إعلانات، ومش بنبيع البيانات.</li></ul>
<h2>تسجيل ولي الأمر (اختياري)</h2>
<p>ولي الأمر ممكن يسجل من ركن الأهل عشان يوصله الجديد. النموذج من Google وبيطلب إيميل ولي الأمر وفئة عمر الطفل، من غير اسم أو صورة. Google بتعالج البيانات دي حسب سياستها، وإحنا بنستخدمها للتحديثات بس. '''+DELETE+'''</p>
<h2>اللي بيتحفظ على جهازك</h2>
<p>نجوم الطفل وتقدمه وملصقاته واختياره للوضع (أطفال أو كبار) في الألعاب والدروس بيتحفظوا داخل المتصفح على نفس الجهاز بس، ومش بيتبعتوا لأي مكان. تقدر تمسحهم في أي وقت من <a href="/parents/">ركن الأهل</a> أو بمسح بيانات الموقع من إعدادات المتصفح.</p>
<h2>التخزين على جهازك</h2>
<p>لو ثبّتّ الموقع كتطبيق أو فتحته من غير نت، المتصفح بيحفظ ملفات الموقع نفسها (صفحات وصور) على جهازك عشان تشتغل. مفيش بيانات عنك أو عن الطفل بتتحفظ، وتقدر تمسحها من إعدادات المتصفح.</p>
<h2>إحصائيات الزيارات</h2>
<p>الموقع مستضاف على Cloudflare Pages، وبنستخدم إحصائيات زيارات مجمّعة ومجهولة منها (عدد الزيارات والصفحات ونوع الجهاز والدولة تقريبا) عشان نعرف أي الصفحات بتتزار. مش بنحاول نتعرف على طفل بعينه.</p>
<h2>الروابط الخارجية</h2>
<p>بعض الصفحات فيها روابط لمصادر ولقناة يوتيوب. الفيديو مش بيتحمل من يوتيوب إلا لما تدوس تشغيل. أي موقع خارجي ليه سياسته الخاصة.</p>
<h2>للأهل</h2>
<p>لو عندك سؤال عن الخصوصية، اتواصل معانا من <a href="/report/">صفحة التواصل</a>. من فضلك متكتبش بيانات شخصية للطفل في أي رسالة.</p>
<p><small>الصفحة دي شرح بسيط لواقع الموقع، مش مراجعة قانونية.</small></p>''')
page('/report/','تواصل وإبلاغ | عالم عمر ونبيه','لو لقيت معلومة غلط أو حاجة مش مناسبة للأطفال، أو عندك اقتراح، إزاي توصل لنا.','''
<p>لو لقيت معلومة غلط، أو حاجة في الموقع مش مناسبة للأطفال، أو عندك اقتراح لدرس، قولنا.</p>
<h2>دلوقتي</h2>
<p>'''+CONTACT+'''اكتب تعليق على أي فيديو في <a href="%s">قناتنا على يوتيوب</a>، وأذكر اسم الصفحة اللي فيها الموضوع.</p>
<p>من فضلك متكتبش أي بيانات شخصية عن طفل (اسم كامل أو عنوان أو مدرسة أو رقم).</p>
'''%CH+('' if CONTACT_EMAIL else '<p>لسه مفيش بريد إلكتروني مخصص للموقع.</p>'))
page('/404.html','الصفحة مش موجودة | عالم عمر ونبيه','الصفحة دي مش موجودة. ارجع للرئيسية أو اختار قسم.','<p>الصفحة اللي بتدور عليها مش موجودة، يمكن الرابط اتغير. نبيه بيقولك: ارجع للرئيسية أو اختار قسم من القائمة فوق.</p><p><a href="/">← الرئيسية</a></p>',True)
# prerender
srv=subprocess.Popen([sys.executable,'-m','http.server','8123','-d','site'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1.5)
def lessons_html(a):
    o='<section><h2>%s</h2><p>%s</p>'%(E_(a['title']),E_(a['intro']))
    if a.get('review'): o+='<p>%s</p>'%E_(a['review'])
    for l in a['lessons']:
        o+='<article><h3>%s</h3><p>%s</p><ul>%s</ul><p>سؤال: %s</p><ul>%s</ul><p>الإجابة: %s. %s</p>'%(E_(l['title']),E_(l['sub']),''.join('<li>%s</li>'%E_(c) for c in l['cards']),E_(l['q']),''.join('<li>%s</li>'%E_(x) for x in l['opts']),E_(l['opts'][l['a']]),E_(l['why']))
        if l.get('src'): o+='<p>المصدر: <a href="%s">%s</a></p>'%(E_(l['src']['u']),E_(l['src']['t']))
        elif l.get('note'): o+='<p>%s</p>'%E_(l['note'])
        o+='</article>'
    return o+'</section>'
ADD={a['id']:lessons_html(a) for a in AREAS}
paths=[]
for r,_,fs in os.walk('site'):
    if 'index.html' in fs:
        p=os.path.relpath(r,'site'); p='' if p=='.' else p
        if p.split('/')[0] in ('about','privacy','report'): continue
        paths.append(p)
for p in paths:
    url='http://127.0.0.1:8123/'+(p+'/' if p else '')
    dom=subprocess.run(['google-chrome','--headless=new','--no-sandbox','--disable-gpu','--virtual-time-budget=4000','--dump-dom',url],capture_output=True,text=True,timeout=60).stdout
    i=dom.find('<div id="root">'); j=dom.find('<script',i)
    inner=dom[i+len('<div id="root">'):j]
    inner=inner.rstrip(); assert inner.endswith('</div>'); inner=inner[:-6]
    if len(inner)<300: print('WARN thin',p,len(inner))
    seg=p.split('/')[-1] if p else ''
    extra=ADD.get(seg,'') if (p.split('/')[0] not in ('en','de','fr','it','es') or seg=='mech') else ''
    if p.split('/')[0] in ('en','de','fr','it','es') and seg!='mech': extra=''
    f='site/'+(p+'/' if p else '')+'index.html'
    s=open(f,encoding='utf8').read()
    s=s.replace('<div id="root">','<div id="root">'+inner+('<div class="prerender-extra">'+extra+'</div>' if extra else '')+'</div><!--',1)
    # remove the old fallback root content up to its closing marker
    k=s.index('<!--')+4
    m=s.index('</div><script',k) if '</div><script' in s[k:] else None
    s=s[:s.index('<!--')]+s[m+6:]
    open(f,'w',encoding='utf8').write(s)
srv.terminate()
# sitemap
sm=open('site/sitemap.xml',encoding='utf8').read()
sm=sm.replace('</urlset>',''.join('<url><loc>%s/%s/</loc></url>\n'%(B,x) for x in ('about','privacy','report'))+'</urlset>')
open('site/sitemap.xml','w',encoding='utf8').write(sm)
with zipfile.ZipFile('site.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r,_,fs in os.walk('site'):
        for f in fs:
            fp=os.path.join(r,f); z.write(fp,os.path.relpath(fp,'site'))
print('zip',os.path.getsize('site.zip'),paths)
