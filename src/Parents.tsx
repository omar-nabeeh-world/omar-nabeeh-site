import React, { useState } from 'react';
import { FORM } from './Game';
import { resetAll } from './store';
import { CountryPicker } from './Country';

type Pick = { name: string; ages: string; band: number; why: string; not: string; url: string; src: string };
const PICKS: Pick[] = [
    { name: 'Khan Academy Kids', ages: '٢ إلى ٨ سنين', band: 0, why: 'قراية وأرقام وقصص بشكل لعب. مجاني وبدون إعلانات حسب الموقع الرسمي.', not: 'مش للأكبر من ٨. المحتوى بالإنجليزي أساساً.', url: 'https://www.khanacademy.org/kids/ela', src: 'khanacademy.org' },
    { name: 'Scratch', ages: 'اقتراحنا من ٨ سنين', band: 0, why: 'بيعلم البرمجة بالبلوكات: قصص وألعاب. مجاني وبيدعم أكتر من ٧٠ لغة.', not: 'الموقع فيه مجتمع أونلاين. لو الطفل صغير، خليه يستخدم نسخة التطبيق على الجهاز أو يبقى معاه كبير.', url: 'https://scratch.mit.edu/parents', src: 'scratch.mit.edu' },
    { name: 'micro:bit MakeCode', ages: 'اقتراحنا من ٩ سنين', band: 1, why: 'برمجة بلوكات وجافاسكريبت، وفيها محاكي في المتصفح، تجرب من غير ما تشتري قطعة.', not: 'القطعة الحقيقية بتتشرى لوحدها ومش بنرشحها دلوقتي.', url: 'https://makecode.microbit.org/', src: 'makecode.microbit.org' },
    { name: 'Tinkercad (تصميم ودوائر)', ages: 'اقتراحنا من ١٠ سنين', band: 1, why: 'تصميم ثلاثي الأبعاد ودوائر كهربية على الشاشة، وكله مجاني حسب الموقع.', not: 'يحتاج حساب. لو الطفل تحت ١٣، راجع صفحة Autodesk الخاصة بالتسجيل تحت ١٣ والأفضل تسجله بنفسك.', url: 'https://www.tinkercad.com/', src: 'tinkercad.com' },
];
const BANDS = ['٦–٨', '٩–١١', '١٢–١٤'];

const TIPS = [
    { sit: 'الطفل مش عايز يقفل الشاشة', act: 'قبلها بـ٥ دقايق قول: آخر لعبة وخلاص. وخلّيه هو اللي يختار اللعبة الأخيرة.', q: 'إيه أحلى حاجة اتعلمتها النهارده؟' },
    { sit: 'الطفل غلط وكذب عشان يهرب', act: 'خد نفس عميق وقول: أنا مبسوط إنك قلت الحقيقة. وبعدين اتكلموا في الحل.', q: 'إيه اللي كان ممكن تعمله بدل كده؟' },
    { sit: 'الطفل بيقول: مش عارف أعمل ده', act: 'اسأله: إيه أول خطوة تعرفها؟ وساعده في خطوة واحدة بس.', q: 'لو جربنا بطريقة تانية؟' },
];

function Register() {
    const [q] = useState(() => [6 + Math.floor(Math.random() * 4), 12 + Math.floor(Math.random() * 8)]);
    const [ans, setAns] = useState('');
    const ok = Number(ans) === q[0] * q[1];
    return <div className="pa-card"><h3>لولي الأمر: سجّل إيميلك (اختياري)</h3>
        <p>لو عايز تعرف لما نضيف حاجات جديدة. بنطلب إيميل ولي الأمر وفئة عمر الطفل بس، عن طريق نموذج Google. <a href="/privacy/">اقرا صفحة الخصوصية</a> الأول.</p>
        <label className="oj-ask"><span>سؤال للكبار: {q[0]} × {q[1]} = ؟</span><input inputMode="numeric" value={ans} onChange={e => setAns(e.target.value)} /></label>
        {ok && <a className="oj-btn oj-btn-go pa-btn" href={FORM} target="_blank" rel="noopener noreferrer">افتح نموذج التسجيل</a>}</div>;
}

export function Parents({ onHome }: { onHome: () => void }) {
    const [cleared, setCleared] = useState(false);
    const [band, setBand] = useState(0);
    return <section className="st-page"><button type="button" className="oj-back" onClick={onHome}>← الرئيسية</button>
        <h1 className="pg-h">ركن الأهل 👨‍👩‍👧</h1>
        <p className="pg-sub">أفكار وأدوات مجانية بنراجعها بمعايير معلنة. مفيش بيع ولا عمولات ولا إعلانات.</p>

        <div className="pa-card"><h3>أدوات مجانية بنرشحها</h3>
            <div className="bd-tabs" role="tablist">{BANDS.map((b, i) => <button key={b} role="tab" aria-selected={band === i} type="button" className={band === i ? 'on' : ''} onClick={() => setBand(i)}>{b} سنة</button>)}</div>
            {PICKS.filter(p => p.band <= (band === 0 ? 0 : 1) || band === 2).filter(p => band === 2 ? p.band === 1 : band === 1 ? p.band === 1 : p.band === 0).map(p => <div key={p.name} className="pk">
                <div className="pk-t">{p.name} <span className="pk-a">{p.ages}</span></div>
                <p>{p.why}</p><p className="pk-n"><b>مش مناسب لو:</b> {p.not}</p>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="pk-l">المصدر الرسمي ({p.src}) ↗ يفتح صفحة جديدة</a></div>)}
            <p className="pk-d">ملحوظة: دي أدوات مجانية بس. لسه مفيش ترشيح لمنتجات للشراء، وهنضيفها بعد مراجعة وبمعايير، ولو فيه أي عمولة هنقولها صراحة. السن اللي مكتوب "اقتراحنا" مش حد رسمي من الشركة.</p>
        </div>

        <CountryPicker always />
        <div className="pa-card"><h3>معايير الترشيح عندنا</h3><ul>
            <li>مناسب لسن الطفل ومكتوب سبب واضح.</li><li>مفيش إعلانات مزعجة ولا مشتريات داخل التطبيق.</li>
            <li>سطر "مش مناسب لو" مع كل ترشيح.</li><li>رابط المصدر الرسمي.</li><li>لو منتج فعلي: علامة جودة معتمدة وسعر بالعملة المحلية، وإفصاح لو فيه عمولة.</li></ul></div>

        <div className="pa-card"><h3>📺 شارك قناة عمر ونبيه مع طفلك في YouTube Kids</h3>
            <p className="pk-d">طريقة رسمية من يوتيوب: بتشارك القناة أو الفيديو من تطبيق يوتيوب على موبايلك لملف طفلك. المشاركة ممكن تخلّي الطفل يشوف فيديوهات مش موجودة عادةً في YouTube Kids.</p>
            <ol className="pa-steps">
                <li>سجّل دخول في تطبيق يوتيوب على الموبايل بحساب جوجل المربوط بملف طفلك في YouTube Kids (لازم يكون تاريخ ميلادك متأكد منه، وانت فوق ١٨).</li>
                <li>افتح صفحة القناة، أو أي فيديو، واضغط «المزيد» (More)، أو تحت الفيديو اضغط «مشاركة» (Share).</li>
                <li>اختار «مع الأطفال» (With kids). الاختيار ده بيظهر بس لو حسابك مربوط بملف طفل.</li>
                <li>اضغط «مشاركة» (SHARE) جنب اسم ملف طفلك، وبعدين «تم» (Done).</li>
                <li>طفلك هيلاقيها في تبويب «Shared» على الشاشة الرئيسية في YouTube Kids.</li>
            </ol>
            <p className="pk-d">ملحوظات من المصدر: الخاصية على تطبيق يوتيوب للموبايل بس. فيديوهات معينة مينفعش تتشارك (زي المقيّدة بالعمر والبث المباشر لحد ما يخلص والـShorts). وتقدر تشيل المشاركة في أي وقت. ولو عايز طفلك يشوف اللي اخترته بس، فيه إعداد «المحتوى المعتمد فقط» (Approved content only).</p>
            <p className="pk-d">إحنا مش بنقول إن القناة متاحة تلقائيًا في YouTube Kids. المشاركة هي اللي بتخلّيها قدام طفلك.</p>
            <a className="pk-l" href="https://support.google.com/youtubekids/answer/7178746?hl=en" target="_blank" rel="noopener noreferrer">المصدر الرسمي: Block &amp; share content on YouTube Kids ↗ يفتح صفحة جديدة</a>
            <br /><a className="pk-l" href="https://support.google.com/youtubekids/answer/6172307" target="_blank" rel="noopener noreferrer">المصدر الرسمي: What videos are available in YouTube Kids ↗ يفتح صفحة جديدة</a>
            <br /><a className="pk-l" href="https://www.youtube.com/channel/UCYwkaDBmpEuqnHOly_V2oiA" target="_blank" rel="noopener noreferrer">قناة عمر وصاحبه الروبوت نبيه على يوتيوب ↗ يفتح صفحة جديدة</a></div>

        <div className="pa-card"><h3>نصايح ٦٠ ثانية</h3>
            <p className="pk-d">أفكار للحوار، مش علاج ولا بديل لمتخصص.</p>
            {TIPS.map(t => <details key={t.sit} className="hp"><summary>{t.sit}</summary><p><b>اعمل:</b> {t.act}</p><p className="hp-q">🤔 اسأله: {t.q}</p></details>)}</div>

        <div className="pa-card"><h3>الحركة</h3><p>منظمة الصحة العالمية بتوصي إن الأطفال من ٥ لـ١٧ سنة يعملوا على الأقل ٦٠ دقيقة نشاط بدني متوسط لقوي كل يوم. اللعب والجري والدراجة كلها بتتحسب. لو الطفل عنده حالة صحية، اسأل الدكتور.</p>
            <a className="pk-l" href="https://www.who.int/initiatives/behealthy/physical-activity/" target="_blank" rel="noopener noreferrer">المصدر: منظمة الصحة العالمية ↗</a></div>

        <div className="pa-card"><h3>أمان وخصوصية</h3><ul>
            <li>مفيش حسابات ولا اسم ولا إيميل للطفل.</li><li>مفيش إعلانات. بنستخدم إحصائيات زيارات مجهولة من Cloudflare (من غير بيانات شخصية).</li><li>تسجيل ولي الأمر اختياري وبيتم بنموذج Google، والفيديوهات من يوتيوب لما تدوس تشغيل.</li>
            <li>النجوم بتتحفظ على جهاز الطفل وبس.</li><li>أي رابط خارجي بيفتح في صفحة جديدة.</li></ul></div>

        <Register />
        <div className="pa-card"><h3>مسح التقدم</h3><p>لو الجهاز مشترك وعايز تبدأ من الأول.</p>
            <button type="button" className="oj-btn" onClick={() => { resetAll(); setCleared(true); }}>امسح النجوم من الجهاز</button>{cleared && <span className="pa-ok"> اتمسحت ✔</span>}</div>
    </section>;
}
