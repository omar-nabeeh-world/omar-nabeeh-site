# يبني صفحتي /kit/ و /hourofai/ . يتشغل بعد extra.py وقبل pwa.py
import os,json,html,subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B='https://omar-nabeeh.pages.dev'
E=html.escape
subprocess.run('npx esbuild src/content.ts --bundle --format=cjs --outfile=/tmp/content.cjs >/dev/null 2>&1 && node -e "console.log(JSON.stringify(require(\'/tmp/content.cjs\').AREAS))" > /tmp/areas.json',shell=True,check=True)
AREAS=json.load(open('/tmp/areas.json'))
QR=open('qr-home.svg',encoding='utf8').read()
LINKS=[('/','الرئيسية'),('/library/','المكتبة'),('/game/','مغامرة بايثون'),('/lessons/','كل الدروس'),('/kit/','عدة الفصل'),('/hourofai/','أسبوع ساعة الذكاء الاصطناعي'),('/hourofcode-plan/','خطة ساعة كود'),('/parents/','للأهل'),('/about/','من نحن'),('/privacy/','الخصوصية')]
NAV='<nav class="np" aria-label="القائمة الرئيسية">'+''.join('<a href="%s">%s</a>'%l for l in LINKS)+'</nav>'
CSS='''@font-face{font-family:"Baloo Bhaijaan 2";font-display:swap;font-weight:400 800;src:url(/fonts/baloo-bhaijaan-2-arabic-wght-normal.woff2) format("woff2")}
body{font-family:"Baloo Bhaijaan 2",system-ui,Segoe UI,Tahoma,sans-serif;max-width:820px;margin:0 auto;padding:20px;line-height:1.9;color:#22303a;background:#fff8e8;font-size:18px}
a{color:#1c6f7a}nav{display:flex;flex-wrap:wrap;gap:6px;font-size:15px;margin-bottom:24px}nav a{background:#fff;border-radius:999px;padding:6px 14px;text-decoration:none;font-weight:700;box-shadow:0 1px 2px rgba(34,48,58,.06),0 4px 12px rgba(34,48,58,.06)}
h1{font-size:34px;color:#12525b;margin:8px 0}h2{font-size:24px;color:#12525b;margin-top:28px}h3{font-size:19px;color:#12525b;margin:14px 0 4px}
main{background:#fff;border-radius:24px;padding:8px 24px 20px;box-shadow:0 1px 2px rgba(34,48,58,.06),0 6px 18px rgba(34,48,58,.08)}
footer{margin-top:28px;font-size:14px;color:#5e6b74;text-align:center}
button{font:inherit;font-weight:700;background:#1c6f7a;color:#fff;border:0;border-radius:999px;padding:8px 20px;cursor:pointer}
input[type=text]{font:inherit;padding:8px 14px;border:2px solid #1c6f7a;border-radius:12px;width:min(100%,320px)}
.sec{border:2px dashed #c9d6dc;border-radius:16px;padding:12px 18px;margin:18px 0}
.cert{border:8px double #1c6f7a;border-radius:12px;padding:28px;text-align:center;background:#fffdf5}
.cert .nm{font-size:40px;font-weight:800;color:#12525b;min-height:58px;border-bottom:2px solid #22303a;margin:10px 40px}
.cert .en{direction:ltr;margin-top:16px;border-top:1px solid #c9d6dc;padding-top:12px}
.ln{border-bottom:1px solid #22303a;height:30px;margin:6px 0}
.q{margin:12px 0;break-inside:avoid}.q ul{list-style:none;padding:0 12px;margin:2px 0}
.poster{border:6px solid #1c6f7a;border-radius:16px;padding:18px 26px}.poster pre{direction:ltr;text-align:left;background:#12303a;color:#fff;padding:10px 14px;border-radius:10px;font-size:15px;line-height:1.5;white-space:pre-wrap}
.qr{width:140px;height:140px}.qr svg{width:100%;height:100%}
.row{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
small{color:#5e6b74}details{margin-top:10px}
@media print{body{background:#fff;padding:0;font-size:15px}.np,footer,button,input,.nop,details{display:none!important}main{box-shadow:none;border-radius:0;padding:0}.sec{border:0;padding:0;margin:0}
body[data-p] .sec{display:none}body[data-p] .sec.on{display:block}h1{display:none}.sec{page-break-after:always}.cert .nm.has{border-bottom:2px solid #22303a}}'''
def page(path,title,desc,body):
    h='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s%s"><meta name="robots" content="index,follow"><style>%s</style></head><body>%s<main><h1>%s</h1>%s</main><footer>عالم عمر ونبيه: مجاني، من غير حسابات، ومن غير بيع أو عمولات أو إعلانات. جميع الحقوق محفوظة.</footer></body></html>'%(E(title),E(desc),B,path,CSS,NAV,E(title.split(' | ')[0]),body)
    d='site/'+path.strip('/'); os.makedirs(d,exist_ok=True)
    open(d+'/index.html','w',encoding='utf8').write(h)
PRINT_JS='''<script>function pr(id){var s=document.getElementById(id);document.body.setAttribute("data-p","1");s.classList.add("on");window.print();setTimeout(function(){s.classList.remove("on");document.body.removeAttribute("data-p")},500)}
function nm(){var v=document.getElementById("cn").value.trim();var a=document.getElementById("cname"),b=document.getElementById("cname2");a.textContent=v;b.textContent=v;a.className=v?"nm has":"nm"}</script>'''
def sheet(a):
    qs=[l for l in a['lessons']][:5]
    o='<div class="sec" id="ws-%s"><h2>ورقة عمل: %s</h2><p>الاسم: ________________ التاريخ: ____________</p>'%(a['id'],E(a['title']))
    for i,l in enumerate(qs,1):
        o+='<div class="q"><b>%d. %s</b><ul>%s</ul></div>'%(i,E(l['q']),''.join('<li>○ %s</li>'%E(x) for x in l['opts']))
    o+='<h3>اكتب جملة: إيه أهم حاجة اتعلمتها في القسم ده؟</h3><div class="ln"></div><div class="ln"></div>'
    o+='<details><summary>مفتاح الإجابات للمعلم أو ولي الأمر</summary><ol>'
    for l in qs:
        src='<a href="%s">%s</a>'%(E(l['src']['u']),E(l['src']['t'])) if l.get('src') else E(l.get('note','نص من عندنا'))
        o+='<li>%s: %s. المصدر: %s</li>'%(E(l['title']),E(l['opts'][l['a']]),src)
    o+='</ol></details><button class="nop" onclick="pr(\'ws-%s\')">اطبع الورقة دي</button></div>'%a['id']
    return o
kit='''<p>مواد جاهزة للطباعة للمعلمين وأولياء الأمور. كلها مجانية، وبتتفتح وتتطبع من المتصفح. <b>مفيش حاجة بتتحفظ أو بتتبعت:</b> الاسم اللي بتكتبه في الشهادة بيفضل على الصفحة بس، ولما تقفلها بيروح.</p>
<p><small>المحتوى هنا مبني على دروس الموقع ومصادرها. الأوراق عربي، والشهادة وملصق بايثون بالعربي والإنجليزي. ورقة العمل بالإنجليزي لسه مش موجودة.</small></p>
<div class="sec" id="cert"><h2>شهادة إتمام | Certificate of completion</h2>
<p class="nop"><label>اكتب اسم الطفل أو الطالب: <input type="text" id="cn" maxlength="40" oninput="nm()" autocomplete="off"></label></p>
<div class="cert"><div style="font-size:30px;font-weight:800;color:#1c6f7a">شهادة إتمام</div><p>بنشهد إن</p><div class="nm" id="cname"></div><p>أتمّ بنجاح دروس وأنشطة من «عالم عمر ونبيه»</p><p>التاريخ: ____________</p>
<div class="en"><div style="font-size:22px;font-weight:800;color:#1c6f7a">Certificate of Completion</div><p>This certifies that</p><div class="nm" id="cname2"></div><p>has completed lessons and activities from “Omar and Nabeeh’s World”</p><p>Date: ____________</p></div></div>
<button class="nop" onclick="pr(\'cert\')">اطبع الشهادة | Print</button></div>
<div class="sec" id="poster"><h2>ملصق «بايثون في ساعة» | Python in 1 hour</h2>
<div class="poster"><div class="row"><div style="flex:1"><h3 style="font-size:26px">بايثون في ساعة: أول خطوات</h3><p>الأسطر دي من الأساسيات اللي في <a href="https://docs.python.org/3/tutorial/introduction.html">الدليل الرسمي للغة</a>. جرّبها في مغامرة بايثون على الموقع.</p></div><div class="qr" role="img" aria-label="QR code to omar-nabeeh.pages.dev">'''+QR+'''</div></div>
<pre># 1. اطبع كلام  |  Print
print("Hello!")
# 2. احفظ قيمة  |  Variable
name = "Omar"
# 3. اتخذ قرار  |  Decide
if age >= 9:
    print("Welcome")
# 4. كرر  |  Repeat
for i in range(3):
    print(i)</pre>
<p><b>Python in 1 hour:</b> print, variable, if, for. Try them free at omar-nabeeh.pages.dev (no account).</p><p style="direction:ltr;text-align:center;font-weight:700">omar-nabeeh.pages.dev</p></div>
<button class="nop" onclick="pr(\'poster\')">اطبع الملصق | Print</button></div>
<h2>أوراق العمل: ورقة لكل قسم</h2><p>كل ورقة فيها ٥ أسئلة من أسئلة القسم نفسه، وجملة كتابة، ومفتاح إجابات بمصادره.</p>'''+''.join(sheet(a) for a in AREAS)+PRINT_JS
page('/kit/','عدة الفصل | عالم عمر ونبيه','شهادة إتمام وملصق بايثون وأوراق عمل قابلة للطباعة للمعلمين والأهل، من غير حسابات ومن غير حفظ أي بيانات.',kit)
def lk(i):
    for a in AREAS:
        for l in a['lessons']:
            if l['id']==i: return l
H1='https://hourofai.org/en-US/how-to'
hai='''<p>ساعة الذكاء الاصطناعي (Hour of AI) حركة تعلّم عالمية بتنظّمها CodeAI (اسمها قبل كده Code.org). الدليل الرسمي بيقترح أسبوع علوم الحاسب (CSEdWeek)، <b>من ٧ لـ١١ ديسمبر ٢٠٢٦</b>، وبيقول إن الساعة ينفع تتعمل في أي وقت من السنة. المصدر: <a href="%s">دليل Hour of AI</a>. الأسبوع كله على موقع <a href="https://csteachers.org/csedweek/">CSTA</a> من ٧ لـ١٣ ديسمبر.</p>
<p>الأنشطة الرسمية على <a href="https://hourofai.org/">hourofai.org</a>. الصفحة دي <b>مش بديل ليها ومش بتنسخ منها</b>: دي ساعة مقترحة من عندنا، من دروس موجودة عندنا، تمهّد للأطفال التفكير في الآلات الذكية.</p>
<h2>ساعة مقترحة (٦٠ دقيقة)</h2>
<ol>
<li><b>١٠ دقايق: افتح الحوار.</b> اسألوا: إيه الآلات اللي بتحس وبتتصرف؟ (الحساس يحس، والمحرك يتحرك: <a href="/mech/">درس «حساس ومحرك»</a>).</li>
<li><b>١٥ دقيقة: مخ الآلة.</b> دروس «مخ الآلة» و«حلقة التحكم المغلقة» من <a href="/mech/">ميكاترونيكس للأطفال</a>. كل درس معاه مصدره.</li>
<li><b>٢٠ دقيقة: جرّب كود.</b> <a href="/game/">مغامرة بايثون</a>: الطفل بيكتب أسطر صغيرة ويشوف النتيجة.</li>
<li><b>١٠ دقايق: اسأل قبل ما تصدّق.</b> درس «إعلان ولا معلومة؟» من <a href="/safety/">أمان النت</a>: إزاي نتأكد من خبر قبل ما نصدقه، وده مهم لأي أداة بتجاوب.</li>
<li><b>٥ دقايق: شهادة وتلخيص.</b> كل طفل يقول حاجة واحدة اتعلمها، وتطبعوا <a href="/kit/">الشهادة</a>.</li></ol>
<h2>دليل المعلم أو ولي الأمر</h2>
<ul><li>جهاز واحد لكل طفل أو اتنين. الموقع يشتغل من غير نت بعد أول فتحة لو اتثبّت كتطبيق.</li><li>مفيش حسابات ولا بيانات للأطفال: ملف <a href="/privacy/">الخصوصية</a>.</li><li>القرار للكبير: أي تسجيل أو نشر على الإنترنت يكون مع ولي الأمر (درس «قبل ما تعمل قناة» في <a href="/create/">صنّاع المحتوى</a>).</li><li>لو عايزين أنشطة الذكاء الاصطناعي نفسها، افتحوها من <a href="https://hourofai.org/">hourofai.org</a> مباشرة.</li><li>الأوراق المطبوعة (ورق عمل وشهادة وملصق): <a href="/kit/">عدة الفصل</a>.</li><li>خطة ساعة كود قابلة للطباعة مع نبيه: <a href="/hourofcode-plan/">خطة المعلم</a>.</li></ul>
<h2>English summary</h2><p dir="ltr" style="text-align:left">Hour of AI is run by CodeAI (formerly Code.org). Its how-to guide suggests Computer Science Education Week, December 7 to 11, 2026, and says an Hour of AI works any time of year (<a href="%s">source</a>). This page is our own 60-minute path built from lessons already on this site; official activities are at <a href="https://hourofai.org/">hourofai.org</a>. No accounts, no data collected from children.</p>'''%(H1,H1)
page('/hourofai/','أسبوع ساعة الذكاء الاصطناعي | عالم عمر ونبيه','ساعة مقترحة من دروس الموقع لأسبوع Hour of AI من ٧ لـ١١ ديسمبر ٢٠٢٦، مع دليل للمعلم وولي الأمر.',hai)
from urllib.parse import quote
plan=open('plan_hoc.html',encoding='utf8').read().replace('@@URL@@',quote(B+'/hourofcode-plan/',safe=''))
page('/hourofcode-plan/','خطة ساعة كود مع نبيه | للمعلمين | عالم عمر ونبيه','خطة قابلة للطباعة لساعة كود بالعربي المصري (٦٠ دقيقة) مع الروبوت نبيه ومغامرة بايثون، للمعلمين والأهل، من غير حسابات.',plan)
sm=open('site/sitemap.xml',encoding='utf8').read()
sm=sm.replace('</urlset>',''.join('<url><loc>%s/%s/</loc></url>\n'%(B,x) for x in ('kit','hourofai','hourofcode-plan'))+'</urlset>')
open('site/sitemap.xml','w',encoding='utf8').write(sm)
print('kit pages ok')
