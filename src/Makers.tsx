import { Emo } from './Emo';
import React, { useEffect, useState } from 'react';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { load, save } from './store';

type Mode = 'menu' | 'circuit' | 'robot' | 'home';

export function MakersPage({ sound, onHome }: { sound: boolean; onHome: () => void }) {
    const [mode, setMode] = useState<Mode>('menu');
    const [m, setM] = useState(() => load().maker);
    const done = (k: string, s: number) => setM(save({ maker: { ...load().maker, [k]: Math.max(load().maker[k] || 0, s) } }).maker);
    const star = (k: string) => m[k] !== undefined ? <Stars n={m[k]} /> : <span className="st-new">ابدأ</span>;
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={mode === 'menu' ? onHome : () => setMode('menu')}>{mode === 'menu' ? '← الرئيسية' : '← الصنّاع'}</button>
        <h1 className="pg-h">عالم الصنّاع 🔧</h1>
        {mode === 'menu' && <>
            <p className="pg-sub">الميكاترونيكس يعني ميكانيكا + كهربا + كود. هنا بتجرب الأفكار قبل ما تشتري أي حاجة.</p>
            <div className="st-list">
                <button type="button" className="st-card" onClick={() => setMode('circuit')}><Emo e="💡" className="st-ico" /><span className="st-t">كمّل الدايرة</span><span className="st-s">إيه القطعة الناقصة؟</span>{star('circuit')}</button>
                <button type="button" className="st-card" onClick={() => setMode('robot')}><Emo e="🤖" className="st-ico" /><span className="st-t">برمج نبيه للنجمة</span><span className="st-s">رتب الأوامر ووصّله</span>{star('robot')}</button>
                <button type="button" className="st-card" onClick={() => setMode('home')}><Emo e="🏠" className="st-ico" /><span className="st-t">مشاريع من البيت</span><span className="st-s">من غير شراء أي حاجة</span></button>
            </div></>}
        {mode === 'circuit' && <Circuit sound={sound} onDone={s => done('circuit', s)} />}
        {mode === 'robot' && <Robot sound={sound} onDone={s => done('robot', s)} />}
        {mode === 'home' && <HomeProjects />}
    </section>;
}

type Part = { id: string; ico: string; name: string };
const PARTS: Part[] = [
    { id: 'bat', ico: '🔋', name: 'بطارية' }, { id: 'res', ico: '🟫', name: 'مقاومة' }, { id: 'led', ico: '💡', name: 'ليد' },
    { id: 'sw', ico: '🔘', name: 'مفتاح' }, { id: 'wire', ico: '➰', name: 'سلك' },
];
const SCEN = [
    { have: ['bat', 'led'], miss: 'res', ask: 'الليد بيتحرق لو الكهربا عليه كتير. إيه اللي يحميه؟', why: 'المقاومة بتقلل التيار فالليد يفضل سليم.' },
    { have: ['bat', 'res', 'led'], miss: 'sw', ask: 'عايز أطفي وأشغل الليد من غير ما أفصل البطارية. إيه اللي ينقص؟', why: 'المفتاح بيفتح الدايرة ويقفلها.' },
    { have: ['bat', 'led', 'res'], miss: 'wire', ask: 'فيه فجوة والليد مش بيولع. إيه اللي يوصّل القطع؟', why: 'الكهربا لازم تلف في دايرة مقفولة، والسلك هو اللي بيوصل.' },
];
function Circuit({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [i, setI] = useState(0); const [pick, setPick] = useState<string | null>(null); const [right, setRight] = useState(0);
    const fin = i >= SCEN.length; const stars = right === 3 ? 3 : right === 2 ? 2 : 1;
    useEffect(() => { if (fin) { tone('win', sound); onDone(stars); } }, [fin]);
    if (fin) return <div className="st-end"><Confetti /><Stars n={stars} big /><p className="st-lesson">كملت {right} من {SCEN.length} من أول مرة. الدايرة لازم تكون مقفولة ومحمية.</p>
        <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(0); setPick(null); setRight(0); }}>تاني ↺</button></div></div>;
    const sc = SCEN[i]; const ok = pick === sc.miss;
    const choose = (id: string) => { if (pick) return; setPick(id); if (id === sc.miss) { setRight(r => r + 1); tone('ok', sound); } else tone('oops', sound); };
    const by = (id: string) => PARTS.find(p => p.id === id)!;
    return <div>
        <div className="pz-prog">دايرة {i + 1} من {SCEN.length}</div>
        <div className="st-row"><div className="st-nb"><Nabeeh mood={!pick ? 'think' : ok ? 'happy' : 'oops'} /></div><div className="st-bubble" key={i}>{sc.ask}</div></div>
        <div className="ck-board">
            {sc.have.map(h => <span key={h} className="ck-part">{by(h).ico}<em>{by(h).name}</em></span>)}
            <span className={`ck-part ck-miss${pick ? (ok ? ' good' : ' bad') : ''}`}>{pick ? by(pick).ico : '❓'}<em>{pick ? by(pick).name : 'ناقصة'}</em></span>
            <span className={`ck-bulb${ok ? ' on' : ''}`}>💡</span>
        </div>
        <div className="st-choices">{PARTS.filter(p => p.id !== 'led' && p.id !== 'bat').map(p => <button key={p.id} type="button" disabled={!!pick}
            className={`st-choice${pick ? (p.id === sc.miss ? ' good' : p.id === pick ? ' bad' : '') : ''}`} onClick={() => choose(p.id)}>{p.ico} {p.name}</button>)}</div>
        {pick && <div className="pz-why"><b>{ok ? 'برافو! ' : 'مش دي. '}</b>{sc.why}
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < SCEN.length ? 'اللي بعدها ←' : 'النجوم'}</button></div></div>}
    </div>;
}

type Dir = 0 | 1 | 2 | 3; // N E S W
const DX = [0, 1, 0, -1]; const DY = [-1, 0, 1, 0];
const LV = [
    { star: [0, 1], walls: [] as number[][], opt: 3, max: 8 },
    { star: [2, 2], walls: [], opt: 5, max: 10 },
    { star: [3, 1], walls: [[0, 2], [1, 2]], opt: 9, max: 14 },
];
type Cmd = 'F' | 'L' | 'R';
function Robot({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [lv, setLv] = useState(0); const [prog, setProg] = useState<Cmd[]>([]);
    const [pos, setPos] = useState<{ x: number; y: number; d: Dir }>({ x: 0, y: 4, d: 0 });
    const [state, setState] = useState<'edit' | 'run' | 'won' | 'lost'>('edit'); const [step, setStep] = useState(-1);
    const L = LV[lv];
    const reset = () => { setPos({ x: 0, y: 4, d: 0 }); setState('edit'); setStep(-1); };
    const go = (n: number) => { setLv(n); setProg([]); setPos({ x: 0, y: 4, d: 0 }); setState('edit'); setStep(-1); };
    const run = async () => {
        if (!prog.length || state === 'run') return;
        setState('run'); let p = { x: 0, y: 4, d: 0 as Dir }; setPos(p);
        for (let i = 0; i < prog.length; i++) {
            setStep(i); await new Promise(r => setTimeout(r, 450));
            const c = prog[i];
            if (c === 'L') p = { ...p, d: ((p.d + 3) % 4) as Dir }; else if (c === 'R') p = { ...p, d: ((p.d + 1) % 4) as Dir };
            else { const nx = p.x + DX[p.d], ny = p.y + DY[p.d];
                if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || L.walls.some(w => w[0] === nx && w[1] === ny)) { tone('oops', sound); setState('lost'); return; }
                p = { ...p, x: nx, y: ny }; }
            setPos(p); tone('tap', sound);
        }
        if (p.x === L.star[0] && p.y === L.star[1]) { tone('win', sound); setState('won'); onDone(prog.length <= L.opt ? 3 : prog.length <= L.opt + 2 ? 2 : 1); }
        else { tone('oops', sound); setState('lost'); }
    };
    const stars = prog.length <= L.opt ? 3 : prog.length <= L.opt + 2 ? 2 : 1;
    const arrows = ['⬆️', '➡️', '⬇️', '⬅️'];
    return <div>
        <div className="pz-prog">مرحلة {lv + 1} من {LV.length} · وصّل نبيه للنجمة. أقل أوامر = نجوم أكتر</div>
        <div className="rb-grid">{Array.from({ length: 25 }, (_, k) => { const x = k % 5, y = Math.floor(k / 5);
            const wall = L.walls.some(w => w[0] === x && w[1] === y); const here = pos.x === x && pos.y === y; const star = L.star[0] === x && L.star[1] === y;
            return <div key={k} className={`rb-cell${wall ? ' wall' : ''}`}>{wall ? '🧱' : here ? <span className="rb-bot">{arrows[pos.d]}🤖</span> : star ? '⭐' : ''}</div>; })}</div>
        <div className="rb-prog">{prog.map((c, i) => <span key={i} className={`rb-chip${step === i && state === 'run' ? ' now' : ''}`}>{c === 'F' ? '⬆️' : c === 'L' ? '↰' : '↱'}</span>)}{!prog.length && <em>اضغط الأوامر تحت</em>}</div>
        <div className="rb-btns">
            <button type="button" className="oj-btn" disabled={state === 'run' || prog.length >= L.max} onClick={() => { tone('tap', sound); setProg([...prog, 'F']); }}>⬆️ قدّام</button>
            <button type="button" className="oj-btn" disabled={state === 'run' || prog.length >= L.max} onClick={() => { tone('tap', sound); setProg([...prog, 'L']); }}>↰ شمال</button>
            <button type="button" className="oj-btn" disabled={state === 'run' || prog.length >= L.max} onClick={() => { tone('tap', sound); setProg([...prog, 'R']); }}>↱ يمين</button>
        </div>
        <div className="rb-btns">
            <button type="button" className="oj-btn oj-btn-go" disabled={state === 'run' || !prog.length} onClick={run}>▶ شغّل</button>
            <button type="button" className="oj-btn" disabled={state === 'run'} onClick={() => setProg(prog.slice(0, -1))}>⌫ امسح آخر أمر</button>
            <button type="button" className="oj-btn oj-btn-ghost" disabled={state === 'run'} onClick={() => { setProg([]); reset(); }}>↺ من الأول</button>
        </div>
        {state === 'lost' && <div className="pz-why"><b>قربت!</b> نبيه اصطدم أو وقف بعيد عن النجمة. عدّل الأوامر وجرّب تاني.<div className="oj-actions"><button type="button" className="oj-btn" onClick={reset}>عدّل</button></div></div>}
        {state === 'won' && <div className="st-end"><Confetti /><Stars n={stars} big /><p className="st-lesson">وصّلته بـ {prog.length} أوامر. ده اسمه برنامج: خطوات مترتبة.</p>
            <div className="oj-actions">{lv < LV.length - 1 ? <button type="button" className="oj-btn oj-btn-go" onClick={() => go(lv + 1)}>المرحلة اللي بعدها ←</button> : <button type="button" className="oj-btn oj-btn-go" onClick={() => go(0)}>من الأول ↺</button>}</div></div>}
    </div>;
}

const PROJECTS = [
    { ico: '📞', t: 'تليفون الخيط', mat: 'كوبايتين ورق أو بلاستيك، خيط طويل', steps: ['اعمل ثقب صغير في قاع كل كوباية (مع كبير لو هتستخدم مقص).', 'دخّل الخيط في الثقبين واعمل عقدة جوه كل كوباية.', 'ابعدوا لحد ما الخيط يشد، واحد يتكلم والتاني يسمع.'], q: 'إيه اللي حصل لو الخيط اتراخى؟ الصوت بيتحرك على شكل اهتزازات في الخيط.' },
    { ico: '🌉', t: 'جسر الورق', mat: 'ورقتين A4، كتبين، كوبايتين', steps: ['حط الورقة المسطحة بين كوبايتين وضيف كتاب عليها.', 'اطوي ورقة تانية طيات زي المروحة (أكورديون) وكررها.', 'جرّب تحط نفس الكتاب. أي جسر شال أكتر؟'], q: 'ليه الطيات بتخلي الورقة أقوى؟ الشكل المطوي بيوزع الحمل.' },
    { ico: '🎈', t: 'صاروخ البالونة', mat: 'بالونة، خيط، شريط لاصق، شفاطة', steps: ['دخّل الخيط في الشفاطة وشده بين كرسيين.', 'انفخ البالونة وماسك فوهتها، والصق الشفاطة عليها.', 'سيب الفوهة وشوف البالونة بتجري على الخيط.'], q: 'الهوا بيخرج لورا والبالونة بتتحرك قدام. ده قانون الفعل ورد الفعل.' },
];
function HomeProjects() {
    return <div>
        <p className="pg-sub">مشاريع بخامات في البيت. اطلب مساعدة كبير في أي حاجة حادة، وإحنا مش بنطلب تشتري حاجة.</p>
        {PROJECTS.map(p => <details key={p.t} className="pa-card hp"><summary>{p.ico} {p.t}</summary>
            <p><b>الخامات:</b> {p.mat}</p><ol>{p.steps.map(s => <li key={s}>{s}</li>)}</ol><p className="hp-q">🤔 {p.q}</p></details>)}
    </div>;
}
