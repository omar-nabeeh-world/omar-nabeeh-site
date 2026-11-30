import React, { useMemo, useState } from 'react';
import { Confetti, Stars, tone } from './Game';

// ألعاب نبيه الجديدة. كل جولة بتتوزع من جديد، من غير حسابات، والنتيجة بتتحفظ على الجهاز بس.
const shuffle = <T,>(a: T[]): T[] => { const d = [...a]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
type Src = { t: string; u: string };

function End({ stars, mistakes, again, label }: { stars: number; mistakes: number; again: () => void; label: string }) {
    return <div className="st-end"><Confetti /><Stars n={stars} big />
        <p className="st-lesson">{mistakes === 0 ? 'من غير غلطة واحدة! برافو.' : `خلصت، وغلطت ${mistakes} مرة. التكرار بيخلّيك أشطر.`}</p>
        <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={again}>{label} ↺</button></div></div>;
}
const starsFor = (m: number) => (m === 0 ? 3 : m <= 3 ? 2 : 1);

// ---------- ١) رتّب الخطوات ----------
type Seq = { id: string; title: string; steps: string[]; src: Src; note: string };
const SEQS: Seq[] = [
    { id: 'hands', title: 'غسيل الإيدين', note: 'الخطوات دي من إرشادات مراكز السيطرة على الأمراض الأمريكية (CDC).', src: { t: 'CDC: How to wash your hands', u: 'https://www.cdc.gov/clean-hands/about/index.html' },
        steps: ['بلّل إيديك بمياه نضيفة، اقفل الحنفية وحط الصابون', 'افرك إيديك بالصابون لحد ما يعمل رغوة (ضهر الإيد وبين الصوابع وتحت الضوافر)', 'افرك ٢٠ ثانية على الأقل', 'اشطف إيديك كويس بمياه نضيفة', 'نشّف إيديك بفوطة نضيفة'] },
    { id: 'street', title: 'عبور الشارع مع حد كبير', note: 'الخطوات دي من الأكاديمية الأمريكية لطب الأطفال (AAP). الأطفال مش بيعدّوا لوحدهم قبل ١٠ سنين تقريبًا، فاعدّي دايمًا مع حد كبير.', src: { t: 'AAP HealthyChildren: Pedestrian safety tips', u: 'https://www.healthychildren.org/English/safety-prevention/all-around/Pages/pedestrian-safety-tips-for-families.aspx' },
        steps: ['قف عند الرصيف أو عند عبور المشاة ومسك إيد الكبير', 'استنّى لحد ما إشارة المشاة تقول امشي (لو فيه إشارة)', 'بُص شمال، يمين، وشمال تاني', 'اتأكد إن السواق شافك (بص في عينه)', 'اعدّي وانت لسه بتبص حواليك'] },
    { id: 'robot', title: 'نبيه يوصل للباب', note: 'ترتيب منطقي لأوامر الروبوت، زي ما بنرتب الأوامر في أي برنامج.', src: { t: 'Python Tutorial: An informal introduction', u: 'https://docs.python.org/3/tutorial/introduction.html' },
        steps: ['نبيه يقف عند نقطة البداية', 'يمشي ٣ خطوات لقدام', 'يلف يمين', 'يمشي خطوتين', 'يقف عند الباب'] },
    { id: 'prog', title: 'تكتب برنامج بايثون وتشغّله', note: 'ترتيب العمل الطبيعي: تكتب، تشغّل، تشوف النتيجة، وتصلّح لو فيه غلطة.', src: { t: 'Python Tutorial: Errors and exceptions', u: 'https://docs.python.org/3/tutorial/errors.html' },
        steps: ['افتح محرر بايثون', 'اكتب الأمر، مثلًا print("مرحبا")', 'شغّل البرنامج', 'شوف الناتج على الشاشة', 'لو فيه رسالة غلط، اقراها وصلّح السطر'] },
];

export function OrderGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const seqs = useMemo(() => shuffle(SEQS).slice(0, 3), [round]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [fin, setFin] = useState(false);
    const [picked, setPicked] = useState<number[]>([]); const [res, setRes] = useState<'' | 'ok' | 'no'>('');
    const s = seqs[i];
    const order = useMemo(() => { let o = shuffle(s.steps.map((_, k) => k)); if (s.steps.length > 1 && o.every((v, k) => v === k)) o = o.reverse(); return o; }, [round, i]);
    const tap = (k: number) => { if (res === 'ok') return; tone('tap', sound); setRes(''); setPicked(p => p.includes(k) ? p.filter(x => x !== k) : [...p, k]); };
    const check = () => {
        if (picked.length < s.steps.length) return;
        if (picked.every((v, k) => v === k)) { tone('ok', sound); setRes('ok'); } else { tone('oops', sound); setMist(m => m + 1); setRes('no'); setPicked([]); }
    };
    const next = () => { if (i + 1 < seqs.length) { setI(i + 1); setPicked([]); setRes(''); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setRound(r => r + 1); setI(0); setMist(0); setFin(false); setPicked([]); setRes(''); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بخطوات جديدة" />;
    return <div className="g2">
        <div className="pz-prog">الموقف {i + 1} من {seqs.length}</div>
        <h2 className="g2-h">رتّب خطوات: {s.title}</h2>
        <p className="g2-sub">دوس على الخطوات بالترتيب الصح. دوسة تانية بتشيلها.</p>
        <ol className="g2-slots">{s.steps.map((_, k) => <li key={k} className={picked[k] !== undefined ? 'on' : ''}>{picked[k] !== undefined ? s.steps[picked[k]] : <span className="g2-ph">{k + 1}</span>}</li>)}</ol>
        <div className="g2-pool">{order.map(k => <button key={k} type="button" className="g2-chip" disabled={picked.includes(k)} onClick={() => tap(k)}>{s.steps[k]}</button>)}
        </div>
        {picked.length > 0 && res !== 'ok' && <div className="oj-actions"><button type="button" className="oj-btn" onClick={() => { setPicked(p => p.slice(0, -1)); setRes(''); }}>↩ شيل آخر خطوة</button></div>}
        {res === 'no' && <p className="pz-why" role="status"><b>قربت! </b>الترتيب مش مظبوط. جرّب تاني.</p>}
        {res !== 'ok' && <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" disabled={picked.length < s.steps.length} onClick={check}>اتأكد</button></div>}
        {res === 'ok' && <div className="pz-why" role="status"><b>صح! </b>{s.note}
            <p className="lv-src">المصدر: <a href={s.src.u} target="_blank" rel="noopener noreferrer">{s.src.t}</a></p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < seqs.length ? 'الموقف اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ---------- ٤) آمن ولا خطر؟ ----------
const UNICEF: Src = { t: 'UNICEF: How to keep your child safe online', u: 'https://www.unicef.org/parenting/child-care/keep-your-child-safe-online' };
type Sc = { q: string; safe: boolean; why: string };
const SCS: Sc[] = [
    { q: 'حد متعرفوش في لعبة سألك: ساكن فين؟ وإيه رقم تليفونك؟', safe: false, why: 'متقولش عنوانك ولا رقم تليفونك لحد على النت. قول لحد كبير بتثق فيه.' },
    { q: 'صاحبك قالك: ادّيني الباسورد بتاعك وأنا أساعدك في اللعبة.', safe: false, why: 'الباسورد سر. متديهوش لحد، حتى أقرب صحابك.' },
    { q: 'موقع بيقولك: خد جايزة ببلاش! بس اكتب اسمك بالكامل وابعت صورتك.', safe: false, why: 'خد بالك من المواقع المجانية. لو طلبوا اسمك الكامل أو صورتك، اتأكد الأول مع حد كبير إن الموقع موثوق.' },
    { q: 'حاجة على النت خلتك تتضايق أو تخاف.', safe: true, why: 'الصح إنك تقول لحد كبير بتثق فيه على طول. إنت مغلطش.' },
    { q: 'واحد قالك: اللي بنتكلم فيه ده سر، متقولش لحد.', safe: false, why: 'مفيش سر بيخوّفك أو بيضايقك. وأي حاجة وحشة تحصل على النت مش ذنبك. قول لحد كبير.' },
    { q: 'إنت زعلان من حد، وعايز تكتب له كلام جارح على النت. قررت تستنى شوية وتفكر الأول.', safe: true, why: 'تمام. فكّر مرتين قبل ما تنشر أي حاجة، خصوصًا لو زعلان. اللي بيتنشر صعب يتمسح.' },
    { q: 'صاحبك في صورة مضحكة، وإنت هتنشرها من غير ما تسأله.', safe: false, why: 'لكل واحد حقه في خصوصيته. متنشرش صور حد من غير إذنه.' },
    { q: 'طلبت من حد كبير يظبط معاك إعدادات الخصوصية في الجهاز.', safe: true, why: 'فكرة حلوة. إعدادات الخصوصية بتقلل المعلومات اللي الناس تشوفها عنك.' },
    { q: 'الكاميرا بتاعة الكمبيوتر مغطّاها لما مش بتستخدمها.', safe: true, why: 'ده من نصايح اليونيسف: غطّي الكاميرا لما مش بتستخدمها.' },
    { q: 'بتفتح حساب صاحبك وتستخدم تليفونه من غير ما تستأذنه.', safe: false, why: 'مينفعش تدخل على حساب حد أو تستخدم تليفونه من غير إذنه.' },
];

export function SafeGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const qs = useMemo(() => shuffle([...shuffle(SCS.filter(x => x.safe)).slice(0, 3), ...shuffle(SCS.filter(x => !x.safe)).slice(0, 3)]), [round]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [pick, setPick] = useState<boolean | null>(null); const [fin, setFin] = useState(false);
    const q = qs[i];
    const ans = (v: boolean) => { if (pick !== null) return; setPick(v); if (v === q.safe) tone('ok', sound); else { tone('oops', sound); setMist(m => m + 1); } };
    const next = () => { if (i + 1 < qs.length) { setI(i + 1); setPick(null); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setRound(r => r + 1); setI(0); setMist(0); setPick(null); setFin(false); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بمواقف جديدة" />;
    return <div className="g2">
        <div className="pz-prog">الموقف {i + 1} من {qs.length}</div>
        <p className="g2-q">{q.q}</p>
        <div className="g2-two">
            <button type="button" className={`g2-big safe${pick !== null && q.safe ? ' right' : ''}${pick === true && !q.safe ? ' wrong' : ''}`} disabled={pick !== null} onClick={() => ans(true)}>✅ آمن</button>
            <button type="button" className={`g2-big risk${pick !== null && !q.safe ? ' right' : ''}${pick === false && q.safe ? ' wrong' : ''}`} disabled={pick !== null} onClick={() => ans(false)}>⚠️ خطر</button>
        </div>
        {pick !== null && <div className="pz-why" role="status"><b>{pick === q.safe ? 'برافو! ' : 'قربت! '}</b>{q.why}
            <p className="lv-src">المصدر: <a href={UNICEF.u} target="_blank" rel="noopener noreferrer">{UNICEF.t}</a></p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < qs.length ? 'الموقف اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ---------- ٦) صيد الأخطاء ----------
const PYT: Src = { t: 'Python Tutorial: Errors and exceptions', u: 'https://docs.python.org/3/tutorial/errors.html' };
const PYC: Src = { t: 'Python Tutorial: More control flow tools', u: 'https://docs.python.org/3/tutorial/controlflow.html' };
const PYL: Src = { t: 'Python Reference: Lexical analysis (case is significant)', u: 'https://docs.python.org/3/reference/lexical_analysis.html' };
// كل سطر: توكنز، ومكان الغلطة (آخر عنصر ⏎ معناه فيه حاجة ناقصة في آخر السطر)
type Bug = { lines: string[][]; bad: [number, number]; why: string; src: Src };
const BUGS: Bug[] = [
    { lines: [['Print', '(', '"hello"', ')']], bad: [0, 0], why: 'بايثون بتفرّق بين الحروف الكبيرة والصغيرة. الأمر الصح print بحرف صغير.', src: PYL },
    { lines: [['for', 'i', 'in', 'range(3)', '⏎']], bad: [0, 4], why: 'سطر for لازم ينتهي بنقطتين (:). ناقص هنا.', src: PYC },
    { lines: [['x', '=', '5'], ['if', 'x', '=', '5', ':']], bad: [1, 2], why: 'للمقارنة بنكتب == (علامتين). علامة = واحدة معناها نخزّن قيمة.', src: PYC },
    { lines: [['name', '=', '"Omar"'], ['print', '(', 'nam', ')']], bad: [1, 2], why: 'الاسم nam مش متعرّف. الاسم اللي عملناه هو name، وبايثون بتديك NameError.', src: PYT },
    { lines: [['print', '(', '"hello"', ')', ')']], bad: [0, 4], why: 'فيه قوس إغلاق زيادة. كل قوس مفتوح ليه قوس مقفول واحد.', src: PYT },
    { lines: [['x', '=', '3'], ['print', '(', 'X', ')']], bad: [1, 2], why: 'x بحرف صغير غير X بحرف كبير. بايثون بتشوفهم اسمين مختلفين.', src: PYL },
    { lines: [['if', 'x', '==', '5', '⏎']], bad: [0, 4], why: 'سطر if لازم ينتهي بنقطتين (:). ناقص هنا.', src: PYC },
    { lines: [['prnt', '(', '"hi"', ')']], bad: [0, 0], why: 'اسم الأمر غلط. الصح print. بايثون بتقولك إن prnt مش معروف (NameError).', src: PYT },
];

export function BugGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const bugs = useMemo(() => shuffle(BUGS).slice(0, 5), [round]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [fin, setFin] = useState(false);
    const [hit, setHit] = useState<string | null>(null); const [ok, setOk] = useState(false); const [wrong, setWrong] = useState<string | null>(null);
    const b = bugs[i];
    const tap = (l: number, t: number) => {
        if (ok) return; const key = l + ':' + t;
        if (l === b.bad[0] && t === b.bad[1]) { setHit(key); setOk(true); setWrong(null); tone('ok', sound); } else { setWrong(key); setMist(m => m + 1); tone('oops', sound); }
    };
    const next = () => { if (i + 1 < bugs.length) { setI(i + 1); setHit(null); setOk(false); setWrong(null); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setRound(r => r + 1); setI(0); setMist(0); setFin(false); setHit(null); setOk(false); setWrong(null); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بأخطاء جديدة" />;
    return <div className="g2">
        <div className="pz-prog">السطر {i + 1} من {bugs.length}</div>
        <h2 className="g2-h">فيه غلطة في الكود. دوس عليها!</h2>
        <p className="g2-sub">العلامة ⏎ معناها آخر السطر، لو حاسس إن فيه حاجة ناقصة هناك.</p>
        <div className="g2-code" dir="ltr" lang="en">{b.lines.map((ln, l) => <div key={l} className="g2-ln"><span className="g2-no">{l + 1}</span>{ln.map((t, k) => { const key = l + ':' + k; return <button key={k} type="button" className={`g2-tk${t === '⏎' ? ' end' : ''}${hit === key ? ' hit' : ''}${wrong === key ? ' miss' : ''}`} aria-label={t === '⏎' ? 'نهاية السطر' : t} onClick={() => tap(l, k)}>{t}</button>; })}</div>)}</div>
        {wrong && !ok && <p className="pz-why" role="status"><b>مش هنا. </b>بُص تاني على السطر وجرّب مكان تاني.</p>}
        {ok && <div className="pz-why" role="status"><b>صح! </b>{b.why}
            <p className="lv-src">المصدر: <a href={b.src.u} target="_blank" rel="noopener noreferrer">{b.src.t}</a></p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < bugs.length ? 'السطر اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ---------- ١) كروت الكود ----------
const PYI: Src = { t: 'Python Tutorial: An informal introduction', u: 'https://docs.python.org/3/tutorial/introduction.html' };
const PYF: Src = { t: 'Python Library: Built-in functions', u: 'https://docs.python.org/3/library/functions.html' };
type Pair = { c: string; r: string; src: Src };
const PAIRS: Pair[] = [
    { c: 'print("hi")', r: 'hi', src: PYI }, { c: 'print(2 + 3)', r: '5', src: PYI }, { c: 'print("a" * 3)', r: 'aaa', src: PYI },
    { c: 'print(len("robot"))', r: '5', src: PYF }, { c: 'print(10 // 3)', r: '3', src: PYI }, { c: 'print(10 % 3)', r: '1', src: PYI },
    { c: 'print(2 ** 3)', r: '8', src: PYI }, { c: 'print(min(4, 9, 2))', r: '2', src: PYF }, { c: 'print(len([1, 2, 3]))', r: '3', src: PYF },
    { c: 'print("a" + "b")', r: 'ab', src: PYI }, { c: 'print(7 - 10)', r: '-3', src: PYI }, { c: 'print(3 > 2)', r: 'True', src: PYI },
    { c: 'print(round(2.6))', r: '3', src: PYF }, { c: 'print("nabeeh"[0])', r: 'n', src: PYI }, { c: 'print("ab" * 2)', r: 'abab', src: PYI }, { c: 'print(max(4, 9, 2))', r: '9', src: PYF },
];
export function CodeCards({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const ps = useMemo(() => shuffle(PAIRS).slice(0, 5), [round]);
    const L = useMemo(() => shuffle(ps.map((_, k) => k)), [round]); const R = useMemo(() => shuffle(ps.map((_, k) => k)), [round]);
    const [selC, setSelC] = useState<number | null>(null); const [selR, setSelR] = useState<number | null>(null);
    const [done, setDone] = useState<number[]>([]); const [mist, setMist] = useState(0); const [bad, setBad] = useState(false);
    const fin = done.length === ps.length;
    const tryMatch = (c: number | null, r: number | null) => {
        if (c === null || r === null) return;
        if (c === r) { tone('ok', sound); const nd = [...done, c]; setDone(nd); if (nd.length === ps.length) { tone('win', sound); onDone(starsFor(mist)); } }
        else { tone('oops', sound); setMist(m => m + 1); setBad(true); setTimeout(() => setBad(false), 600); }
        setTimeout(() => { setSelC(null); setSelR(null); }, c === r ? 0 : 500);
    };
    const pickC = (k: number) => { if (done.includes(k) || bad) return; tone('tap', sound); setSelC(k); tryMatch(k, selR); };
    const pickR = (k: number) => { if (done.includes(k) || bad) return; tone('tap', sound); setSelR(k); tryMatch(selC, k); };
    const again = () => { setRound(r => r + 1); setDone([]); setMist(0); setSelC(null); setSelR(null); };
    const srcs = Array.from(new Map(ps.map(p => [p.src.u, p.src])).values());
    return <div className="g2">
        <div className="pz-prog">طابق: {done.length}/{ps.length}</div>
        <h2 className="g2-h">كل أمر مع الناتج بتاعه</h2>
        <p className="g2-sub">دوس على أمر، وبعدين على الناتج اللي هيطلع له.</p>
        <div className="g2-cols" dir="ltr">
            <div className="g2-col" lang="en">{L.map(k => <button key={k} type="button" className={`g2-cc code${selC === k ? ' sel' : ''}${done.includes(k) ? ' ok' : ''}${bad && selC === k ? ' no' : ''}`} onClick={() => pickC(k)}>{ps[k].c}</button>)}</div>
            <div className="g2-col" lang="en">{R.map(k => <button key={k} type="button" className={`g2-cc res${selR === k ? ' sel' : ''}${done.includes(k) ? ' ok' : ''}${bad && selR === k ? ' no' : ''}`} onClick={() => pickR(k)}>{ps[k].r}</button>)}</div>
        </div>
        {fin && <div><End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بكروت جديدة" />
            <p className="lv-src">المصادر: {srcs.map((s, i) => <span key={s.u}>{i ? ' · ' : ''}<a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a></span>)}</p></div>}
    </div>;
}

// ---------- ٥) نبيه بيسأل (كمّل النمط) ----------
const SHAPES = [{ g: '●', c: '#e5362f', n: 'دايرة حمرا' }, { g: '■', c: '#1c6f7a', n: 'مربع أزرق' }, { g: '▲', c: '#d99a00', n: 'مثلث أصفر' }, { g: '★', c: '#2a9d5c', n: 'نجمة خضرا' }, { g: '♦', c: '#8b4fd6', n: 'معين بنفسجي' }];
const UNITS = [[0, 1], [0, 0, 1], [0, 1, 2], [0, 1, 1], [0, 1, 0, 2], [0, 1, 2, 2]];
const Sym = ({ i, onClick, disabled, q }: { i: number; onClick?: () => void; disabled?: boolean; q?: boolean }) => q
    ? <span className="g2-sy q" aria-label="مكان ناقص">؟</span>
    : onClick ? <button type="button" className="g2-sy btn" style={{ color: SHAPES[i].c }} aria-label={SHAPES[i].n} disabled={disabled} onClick={onClick}>{SHAPES[i].g}</button>
        : <span className="g2-sy" style={{ color: SHAPES[i].c }} aria-label={SHAPES[i].n}>{SHAPES[i].g}</span>;
function makeRound(n: number) {
    const unit = UNITS[Math.min(UNITS.length - 1, Math.floor(n / 1) % UNITS.length)];
    const pal = shuffle([0, 1, 2, 3, 4]); const map = unit.map(u => pal[u]);
    const total = Math.max(7, unit.length * 2 + 1); const seq: number[] = [];
    for (let k = 0; k < total + 2; k++) seq.push(map[k % map.length]);
    const used = Array.from(new Set(map)); const extra = pal.find(x => !used.includes(x))!;
    return { shown: seq.slice(0, total), next: seq.slice(total, total + 2), opts: shuffle([...used, extra]) };
}
export function PatternGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [seed, setSeed] = useState(0);
    const order = useMemo(() => shuffle([0, 1, 2, 3, 4, 5]).slice(0, 5), [seed]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [fin, setFin] = useState(false);
    const rd = useMemo(() => makeRound(order[i]), [seed, i]);
    const [got, setGot] = useState<number[]>([]); const [state, setState] = useState<'' | 'ok' | 'no'>('');
    const tap = (o: number) => {
        if (state === 'ok' || got.length >= 2) return; tone('tap', sound);
        const g = [...got, o]; setGot(g);
        if (g.length === 2) { if (g[0] === rd.next[0] && g[1] === rd.next[1]) { tone('ok', sound); setState('ok'); } else { tone('oops', sound); setMist(m => m + 1); setState('no'); setTimeout(() => { setGot([]); setState(''); }, 900); } }
    };
    const next = () => { if (i + 1 < order.length) { setI(i + 1); setGot([]); setState(''); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setSeed(s => s + 1); setI(0); setMist(0); setFin(false); setGot([]); setState(''); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بأنماط جديدة" />;
    return <div className="g2">
        <div className="pz-prog">النمط {i + 1} من {order.length}</div>
        <h2 className="g2-h">نبيه بيسأل: إيه اللي بييجي بعد كده؟</h2>
        <p className="g2-sub">النمط بيتكرر. اختار الشكلين الجايين بالترتيب.</p>
        <div className="g2-seq" dir="ltr" aria-label="النمط">{rd.shown.map((s, k) => <Sym key={k} i={s} />)}{[0, 1].map(k => got[k] !== undefined ? <Sym key={'g' + k} i={got[k]} /> : <Sym key={'q' + k} i={0} q />)}</div>
        <div className="g2-opts">{rd.opts.map(o => <Sym key={o} i={o} disabled={state === 'ok'} onClick={() => tap(o)} />)}</div>
        {state === 'no' && <p className="pz-why" role="status"><b>قربت! </b>بُص على النمط تاني وجرّب.</p>}
        {state === 'ok' && <div className="pz-why" role="status"><b>برافو! </b>النمط بيتكرر بنفس الترتيب، والبرامج بتستخدم التكرار ده كتير.
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < order.length ? 'النمط اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ---------- ٧) ركّب الأمر ----------
type Cmd = { toks: string[]; what: string; src: Src };
const CMDS: Cmd[] = [
    { toks: ['print', '(', '"hello"', ')'], what: 'بيطبع الكلمة hello على الشاشة.', src: PYI },
    { toks: ['name', '=', '"Omar"'], what: 'بيخزّن النص "Omar" في متغيّر اسمه name.', src: PYI },
    { toks: ['for', 'i', 'in', 'range(3)', ':'], what: 'بيكرر اللي تحته ٣ مرات (الأرقام ٠ و١ و٢).', src: PYC },
    { toks: ['x', '=', '5'], what: 'بيخزّن الرقم ٥ في المتغيّر x.', src: PYI },
    { toks: ['print', '(', '2', '+', '3', ')'], what: 'بيحسب ٢ + ٣ ويطبع ٥.', src: PYI },
    { toks: ['if', 'x', '==', '5', ':'], what: 'بيسأل: هل x بتساوي ٥؟ علامة == للمقارنة. واللي تحته بيتنفذ لو الإجابة آه.', src: PYC },
    { toks: ['print', '(', 'len', '(', '"robot"', ')', ')'], what: 'len بتعدّ الحروف، فبيطبع ٥.', src: PYF },
    { toks: ['x', '=', 'x', '+', '1'], what: 'بيزوّد x واحد.', src: PYI },
];
export function BuildGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const cs = useMemo(() => shuffle(CMDS).slice(0, 5), [round]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [fin, setFin] = useState(false);
    const c = cs[i];
    const pool = useMemo(() => { let o = shuffle(c.toks.map((_, k) => k)); if (o.every((v, k) => v === k)) o = o.reverse(); return o; }, [round, i]);
    const [picked, setPicked] = useState<number[]>([]); const [res, setRes] = useState<'' | 'ok' | 'no'>('');
    const same = (a: number[]) => a.map(k => c.toks[k]).join('\u0001') === c.toks.join('\u0001');
    const tap = (k: number) => { if (res === 'ok') return; tone('tap', sound); setRes(''); const p = [...picked, k]; setPicked(p);
        if (p.length === c.toks.length) { if (same(p)) { tone('ok', sound); setRes('ok'); } else { tone('oops', sound); setMist(m => m + 1); setRes('no'); setTimeout(() => { setPicked([]); setRes(''); }, 900); } } };
    const next = () => { if (i + 1 < cs.length) { setI(i + 1); setPicked([]); setRes(''); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setRound(r => r + 1); setI(0); setMist(0); setFin(false); setPicked([]); setRes(''); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بأوامر جديدة" />;
    return <div className="g2">
        <div className="pz-prog">الأمر {i + 1} من {cs.length}</div>
        <h2 className="g2-h">ركّب الأمر من الكلمات المتلخبطة</h2>
        <p className="g2-sub">دوس على القطع بالترتيب الصح عشان تكتب سطر بايثون سليم.</p>
        <div className="g2-code" dir="ltr" lang="en"><div className="g2-ln"><span className="g2-no">1</span>{picked.length === 0 && <span className="g2-hint">…</span>}{picked.map((k, n) => <span key={n} className={`g2-tk on${res === 'no' ? ' miss' : ''}${res === 'ok' ? ' hit' : ''}`}>{c.toks[k]}</span>)}</div></div>
        <div className="g2-pool2" dir="ltr" lang="en">{pool.map(k => <button key={k} type="button" className="g2-piece" disabled={picked.includes(k)} onClick={() => tap(k)}>{c.toks[k]}</button>)}</div>
        {picked.length > 0 && res === '' && <div className="oj-actions"><button type="button" className="oj-btn" onClick={() => setPicked(p => p.slice(0, -1))}>↩ شيل آخر قطعة</button></div>}
        {res === 'no' && <p className="pz-why" role="status"><b>قربت! </b>الترتيب مش مظبوط. جرّب تاني.</p>}
        {res === 'ok' && <div className="pz-why" role="status"><b>صح! </b>{c.what}
            <p className="lv-src">المصدر: <a href={c.src.u} target="_blank" rel="noopener noreferrer">{c.src.t}</a></p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < cs.length ? 'الأمر اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ---------- ٣) لقط الفروق ----------
// الرسوم دي أصلية ومرسومة للموقع (SVG من عندنا)، مش صور من بره.
type Side = 'a' | 'b';
type DiffDef = { id: string; x: number; y: number; r: number; what: string };
type Scene = { id: string; title: string; draw: (s: Side) => React.ReactNode; diffs: DiffDef[] };

const OmarBoy = ({ x, y, cap = '#e14b4b', shirt = '#3b7dd8' }: { x: number; y: number; cap?: string; shirt?: string }) => (
    <g transform={`translate(${x} ${y})`}>
        <rect x="-12" y="28" width="9" height="24" rx="4" fill="#33415c" />
        <rect x="3" y="28" width="9" height="24" rx="4" fill="#33415c" />
        <rect x="-16" y="-2" width="32" height="34" rx="10" fill={shirt} />
        <rect x="-26" y="2" width="9" height="22" rx="4" fill={shirt} />
        <rect x="17" y="2" width="9" height="22" rx="4" fill={shirt} />
        <circle cx="0" cy="-18" r="14" fill="#f1c27d" />
        <path d="M-14 -22 a14 14 0 0 1 28 0 z" fill={cap} />
        <rect x="-19" y="-24" width="38" height="5" rx="2.5" fill={cap} />
        <circle cx="-5" cy="-18" r="2" fill="#222" />
        <circle cx="5" cy="-18" r="2" fill="#222" />
        <path d="M-5 -11 q5 5 10 0" stroke="#222" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
);

const NabeehBot = ({ x, y, light = '#ffd93b', eyes = '#222222' }: { x: number; y: number; light?: string; eyes?: string }) => (
    <g transform={`translate(${x} ${y})`}>
        <line x1="0" y1="-52" x2="0" y2="-38" stroke="#8fa3ad" strokeWidth="3" />
        <circle cx="0" cy="-55" r="5" fill={light} />
        <rect x="-20" y="-38" width="40" height="28" rx="9" fill="#eef3f4" stroke="#8fa3ad" strokeWidth="2" />
        <circle cx="-8" cy="-24" r="3.5" fill={eyes} />
        <circle cx="8" cy="-24" r="3.5" fill={eyes} />
        <rect x="-8" y="-16" width="16" height="3" rx="1.5" fill="#8fa3ad" />
        <rect x="-15" y="-6" width="30" height="36" rx="9" fill="#2fa8a0" />
        <rect x="-27" y="-2" width="8" height="22" rx="4" fill="#2fa8a0" />
        <rect x="19" y="-2" width="8" height="22" rx="4" fill="#2fa8a0" />
        <rect x="-12" y="30" width="9" height="12" rx="3" fill="#8fa3ad" />
        <rect x="3" y="30" width="9" height="12" rx="3" fill="#8fa3ad" />
    </g>
);

const SCENES: Scene[] = [
    { id: 'room', title: 'أوضة عمر ونبيه',
        diffs: [
            { id: 'sun', x: 58, y: 62, r: 26, what: 'لون الشمس' },
            { id: 'book', x: 317, y: 93, r: 22, what: 'لون الكتاب' },
            { id: 'rug', x: 200, y: 266, r: 26, what: 'شكل السجادة' },
            { id: 'ball', x: 56, y: 252, r: 24, what: 'لون الكورة' },
            { id: 'lamp', x: 262, y: 133, r: 20, what: 'لمبة نبيه' },
        ],
        draw: (s) => (<>
            <rect width="400" height="300" fill="#fdeec9" />
            <rect y="228" width="400" height="72" fill="#d9a066" />
            <rect x="28" y="30" width="80" height="70" rx="8" fill="#bfe8ff" stroke="#a8763e" strokeWidth="5" />
            <circle cx="58" cy="62" r="16" fill={s === 'a' ? '#ffd93b' : '#ff9f1c'} />
            <rect x="280" y="108" width="100" height="8" rx="3" fill="#a8763e" />
            <rect x="292" y="78" width="14" height="30" rx="2" fill="#3b7dd8" />
            <rect x="310" y="78" width="14" height="30" rx="2" fill={s === 'a' ? '#e14b4b' : '#2ea36b'} />
            <rect x="328" y="78" width="14" height="30" rx="2" fill="#d99a00" />
            <ellipse cx="200" cy="268" rx="70" ry="16" fill="#c65b4e" />
            {s === 'a'
                ? <path d="M200 256 l4 8 9 1 -6 7 1 9 -8 -4 -8 4 1 -9 -6 -7 9 -1 z" fill="#ffe9b0" />
                : <circle cx="200" cy="268" r="9" fill="#ffe9b0" />}
            <circle cx="56" cy="252" r="15" fill={s === 'a' ? '#e14b4b' : '#3b7dd8'} />
            <OmarBoy x={150} y={200} />
            <NabeehBot x={262} y={188} light={s === 'a' ? '#ffd93b' : '#7dd3fc'} />
        </>) },
    { id: 'garden', title: 'في الجنينة',
        diffs: [
            { id: 'apple', x: 118, y: 142, r: 22, what: 'التفاحة' },
            { id: 'flower', x: 332, y: 238, r: 24, what: 'لون الوردة' },
            { id: 'butter', x: 210, y: 68, r: 24, what: 'لون الفراشة' },
            { id: 'cloud', x: 312, y: 48, r: 28, what: 'السحابة' },
            { id: 'cap', x: 228, y: 210, r: 22, what: 'لون الطاقية' },
        ],
        draw: (s) => (<>
            <rect width="400" height="300" fill="#bfe8ff" />
            <rect y="220" width="400" height="80" fill="#7ec850" />
            <circle cx="60" cy="52" r="20" fill="#ffd93b" />
            {s === 'a' && <g fill="#ffffff">
                <circle cx="300" cy="48" r="14" /><circle cx="318" cy="42" r="17" /><circle cx="334" cy="50" r="13" />
            </g>}
            <rect x="72" y="150" width="16" height="76" rx="6" fill="#8a5a2b" />
            <circle cx="80" cy="130" r="42" fill="#3f9d4e" />
            <circle cx="62" cy="120" r="6" fill="#e14b4b" />
            <circle cx="98" cy="116" r="6" fill="#e14b4b" />
            {s === 'a' && <circle cx="118" cy="142" r="6" fill="#e14b4b" />}
            <line x1="332" y1="242" x2="332" y2="264" stroke="#2f7a3d" strokeWidth="4" />
            {[0, 72, 144, 216, 288].map(a => {
                const rad = a * Math.PI / 180;
                return <circle key={a} cx={332 + 10 * Math.cos(rad)} cy={234 + 10 * Math.sin(rad)} r="7" fill={s === 'a' ? '#ff8fb2' : '#b388ff'} />;
            })}
            <circle cx="332" cy="234" r="6" fill="#ffd93b" />
            <ellipse cx="203" cy="66" rx="7" ry="11" fill={s === 'a' ? '#ff9f1c' : '#3b7dd8'} transform="rotate(-20 203 66)" />
            <ellipse cx="217" cy="66" rx="7" ry="11" fill={s === 'a' ? '#ff9f1c' : '#3b7dd8'} transform="rotate(20 217 66)" />
            <line x1="210" y1="58" x2="210" y2="76" stroke="#222" strokeWidth="3" />
            <OmarBoy x={228} y={228} cap={s === 'a' ? '#e14b4b' : '#2ea36b'} />
            <NabeehBot x={140} y={224} />
        </>) },
    { id: 'beach', title: 'على الشاطئ',
        diffs: [
            { id: 'umb', x: 296, y: 160, r: 24, what: 'لون الشمسية' },
            { id: 'flag', x: 164, y: 160, r: 22, what: 'لون العَلَم' },
            { id: 'star', x: 80, y: 266, r: 22, what: 'نجمة البحر' },
            { id: 'bucket', x: 352, y: 258, r: 22, what: 'لون الجردل' },
            { id: 'shirt', x: 210, y: 250, r: 24, what: 'لون التيشيرت' },
        ],
        draw: (s) => (<>
            <rect width="400" height="300" fill="#bfe8ff" />
            <rect y="150" width="400" height="72" fill="#4fc3f7" />
            <rect y="222" width="400" height="78" fill="#ffe0a3" />
            <circle cx="58" cy="46" r="20" fill="#ffd93b" />
            <line x1="304" y1="170" x2="304" y2="222" stroke="#a8763e" strokeWidth="5" />
            <path d="M264 172 a40 26 0 0 1 80 0 z" fill="#fff8ec" />
            <path d="M284 172 a20 26 0 0 1 40 0 z" fill={s === 'a' ? '#e14b4b' : '#3b7dd8'} />
            <path d="M120 190 h60 l-10 18 h-40 z" fill="#a8763e" />
            <line x1="150" y1="150" x2="150" y2="190" stroke="#8a5a2b" strokeWidth="4" />
            <path d="M152 152 l24 8 -24 8 z" fill={s === 'a' ? '#e14b4b' : '#2ea36b'} />
            {s === 'a' && <path d="M80 254 l3.5 8 8.5 1 -6 6 1.5 8.5 -7.5 -4 -7.5 4 1.5 -8.5 -6 -6 8.5 -1 z" fill="#ff8f5a" />}
            <path d="M340 246 h24 l-4 24 h-16 z" fill={s === 'a' ? '#e14b4b' : '#ffd93b'} />
            <OmarBoy x={210} y={236} shirt={s === 'a' ? '#3b7dd8' : '#2ea36b'} />
            <NabeehBot x={110} y={240} />
        </>) },
];

export function SpotGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [sceneIdx, setSceneIdx] = useState(() => Math.floor(Math.random() * SCENES.length));
    const [found, setFound] = useState<string[]>([]);
    const [mist, setMist] = useState(0);
    const [fin, setFin] = useState(false);
    const [no, setNo] = useState(false);
    const scene = SCENES[sceneIdx];
    const tap = (e: React.MouseEvent<SVGSVGElement>) => {
        if (fin) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width * 400;
        const y = (e.clientY - r.top) / r.height * 300;
        const d = scene.diffs.find(dd => Math.hypot(dd.x - x, dd.y - y) <= dd.r);
        if (!d) { tone('oops', sound); setMist(m => m + 1); setNo(true); setTimeout(() => setNo(false), 900); return; }
        if (found.includes(d.id)) { tone('tap', sound); return; }
        tone('ok', sound);
        const nf = [...found, d.id];
        setFound(nf);
        if (nf.length === scene.diffs.length) { setFin(true); tone('win', sound); onDone(starsFor(mist)); }
    };
    const again = () => {
        setSceneIdx(i => { let n = i; while (n === i) n = Math.floor(Math.random() * SCENES.length); return n; });
        setFound([]); setMist(0); setFin(false); setNo(false);
    };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بمكان جديد" />;
    const Pic = ({ side }: { side: Side }) => (
        <svg viewBox="0 0 400 300" className="df-svg" onClick={tap} role="img" aria-label={scene.title}>
            {scene.draw(side)}
            {found.map(id => { const d = scene.diffs.find(dd => dd.id === id)!; return <circle key={id} cx={d.x} cy={d.y} r={d.r} className="df-ring" />; })}
        </svg>
    );
    return <div className="g2">
        <div className="pz-prog">لقيت {found.length} من {scene.diffs.length}</div>
        <h2 className="g2-h">لقط الفروقات: {scene.title}</h2>
        <p className="g2-sub">دوس على الفرق في أي صورة من الاتنين.</p>
        <div className="df-pair" dir="ltr"><Pic side="a" /><Pic side="b" /></div>
        {no && <p className="pz-why" role="status"><b>مش هنا. </b>بُص تاني كويس، الفروق صغيرة.</p>}
    </div>;
}

// ---------- ٨) الفلوس والفكّة ----------
// الفئات من صفحة البنك المركزي المصري الرسمية عن فئات العملة.
const CBE: Src = { t: 'Central Bank of Egypt: Denominations', u: 'https://www.cbe.org.eg/en/banknote/banknote-issuance/denominations' };
const ar = (n: number) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
const NOTES = [1, 5, 10, 20, 50];
type MQ = { kind: string; text: string; notes?: number[]; choices: number[]; answer: number; why: string };
const mkChoices = (ans: number, deltas: number[]): number[] => {
    const s = new Set<number>([ans]);
    for (const d of shuffle(deltas)) { if (s.size >= 3) break; const v = ans + d; if (v > 0 && !s.has(v)) s.add(v); }
    return shuffle([...s]);
};
const genSum = (): MQ => {
    const k = 2 + Math.floor(Math.random() * 3);
    const notes = Array.from({ length: k }, () => NOTES[Math.floor(Math.random() * NOTES.length)]);
    const sum = notes.reduce((a, b) => a + b, 0);
    return { kind: 'sum', notes, text: 'نبيه جمع الجنيهات دي. المجموع كام جنيه؟', choices: mkChoices(sum, [-20, -10, -5, -2, -1, 1, 2, 5, 10, 20]), answer: sum, why: notes.map(ar).join(' + ') + ' = ' + ar(sum) };
};
const PRICES = [7, 9, 12, 13, 18, 23, 27, 32, 38, 43, 46, 49];
const genChange = (): MQ => {
    const p = PRICES[Math.floor(Math.random() * PRICES.length)];
    const paid = [10, 20, 50, 100].find(n => n >= p)!;
    const change = paid - p;
    return { kind: 'change', text: `لعبة سعرها ${ar(p)} جنيه، وعمر دفع ورقة ${ar(paid)} جنيه. الباقي اللي هيرجعله كام؟`, choices: mkChoices(change, [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10]), answer: change, why: ar(paid) + ' - ' + ar(p) + ' = ' + ar(change) };
};
const genSave = (): MQ => {
    const w = [5, 10, 20][Math.floor(Math.random() * 3)];
    const n = 2 + Math.floor(Math.random() * 3);
    const total = w * n;
    return { kind: 'save', text: `عمر بيوفّر ${ar(w)} جنيه كل أسبوع من مصروفه. بعد ${ar(n)} أسابيع هيبقى معاه كام؟`, choices: mkChoices(total, [-2 * w, -w, w, 2 * w, 5, -5]), answer: total, why: ar(w) + ' × ' + ar(n) + ' = ' + ar(total) + '. الادخار يعني تحط جزء من مصروفك على جنب كل مرة.' };
};
export function MoneyGame({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [round, setRound] = useState(0);
    const qs = useMemo(() => shuffle([genSum(), genSum(), genChange(), genChange(), genSave(), genSave()]), [round]);
    const [i, setI] = useState(0); const [mist, setMist] = useState(0); const [fin, setFin] = useState(false);
    const [pick, setPick] = useState<number | null>(null);
    const q = qs[i];
    const ans = (v: number) => { if (pick !== null) return; setPick(v); if (v === q.answer) tone('ok', sound); else { tone('oops', sound); setMist(m => m + 1); } };
    const next = () => { if (i + 1 < qs.length) { setI(i + 1); setPick(null); } else { setFin(true); tone('win', sound); onDone(starsFor(mist)); } };
    const again = () => { setRound(r => r + 1); setI(0); setMist(0); setFin(false); setPick(null); };
    if (fin) return <End stars={starsFor(mist)} mistakes={mist} again={again} label="لعب تاني بحسابات جديدة" />;
    return <div className="g2">
        <div className="pz-prog">السؤال {i + 1} من {qs.length}</div>
        <h2 className="g2-h">الفلوس والفكّة</h2>
        <p className="g2-q">{q.text}</p>
        {q.notes && <div className="mn-notes" dir="rtl">{q.notes.map((v, k) => <span key={k} className="mn-note">{ar(v)} جنيه</span>)}</div>}
        <div className="st-choices">{q.choices.map((c, k) => <button key={k} type="button" disabled={pick !== null}
            className={`st-choice${pick !== null ? (c === q.answer ? ' good' : c === pick ? ' bad' : '') : ''}`} onClick={() => ans(c)}>{ar(c)} جنيه</button>)}</div>
        {pick !== null && <div className="pz-why" role="status"><b>{pick === q.answer ? 'برافو! ' : 'قربت! '}</b>{q.why}
            <p className="lv-src">فئات الجنيه من: <a href={CBE.u} target="_blank" rel="noopener noreferrer">{CBE.t}</a></p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={next}>{i + 1 < qs.length ? 'السؤال اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}
