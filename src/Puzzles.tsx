import { Emo } from './Emo';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Confetti, Nabeeh, Stars, tone } from './Game';
import { AGE, load, save } from './store';
import { BugGame, BuildGame, CodeCards, OrderGame, PatternGame, SafeGame, SpotGame, MoneyGame } from './Games2';

type Q = { q: string; opts: string[]; a: number; why: string };
const QS: Q[] = [
    { q: 'نبيه بيعد: 2، 4، 6، 8، ... إيه الرقم اللي جاي؟', opts: ['9', '10', '12'], a: 1, why: 'كل مرة بنزود ٢، يعني بعد ٨ بييجي ١٠.' },
    { q: '🔴🔵🔴🔵🔴 ... إيه اللي بييجي بعد كده؟', opts: ['🔴', '🔵', '🟡'], a: 1, why: 'النمط أحمر، أزرق، أحمر، أزرق. بعد الأحمر بييجي الأزرق.' },
    { q: 'مين اللي مش زي الباقي؟  🍎  🍌  🚗  🍇', opts: ['🍎', '🚗', '🍇'], a: 1, why: 'العربية مش فاكهة.' },
    { q: 'نبيه معاه ٣ بطاريات وكل روبوت محتاج ٢. كام روبوت يشتغل كامل؟', opts: ['١', '٢', '٣'], a: 0, why: '٣ ÷ ٢ = ١ ونص، فروبوت واحد بس يشتغل كامل.' },
    { q: 'لو شغّلت الأمر مرتين: print("نبيه") هيطلع إيه؟', opts: ['نبيه مرة واحدة', 'نبيه، نبيه (سطرين)', 'مفيش حاجة'], a: 1, why: 'كل print بيطبع سطر، فمرتين يعني سطرين.' },
    { q: '1، 1، 2، 3، 5، 8 ... الرقم اللي جاي؟', opts: ['11', '12', '13'], a: 2, why: 'كل رقم هو مجموع اللي قبله: ٥ + ٨ = ١٣.' },
];

export function PuzzlesPage({ sound, onHome }: { sound: boolean; onHome: () => void }) {
    const [mode, setMode] = useState<'menu' | 'quiz' | 'memory' | 'order' | 'safe' | 'bug' | 'cards' | 'pattern' | 'build' | 'diff' | 'money'>('menu');
    const [best, setBest] = useState(() => load());
    return <section className="pz-page">
        <button type="button" className="oj-back" onClick={mode === 'menu' ? onHome : () => setMode('menu')}>{mode === 'menu' ? '← الرئيسية' : '← الألعاب'}</button>
        <h1 className="pg-h">ألعاب نبيه</h1>
        {mode === 'menu' && <div className="st-list">
            <button type="button" className="st-card" onClick={() => setMode('quiz')}><Emo e="🧩" className="st-ico" /><span className="st-t">ألغاز العقل</span><span className="st-s">٦ ألغاز نمط ومنطق</span>{best.puzzles > 0 ? <Stars n={best.puzzles} /> : <span className="st-new">ابدأ</span>}</button>
            <button type="button" className="st-card" onClick={() => setMode('memory')}><Emo e="🃏" className="st-ico" /><span className="st-t">ذاكرة الروبوت</span><span className="st-s">اقلب الكروت وطابق الأزواج</span>{best.memory > 0 ? <Stars n={best.memory} /> : <span className="st-new">ابدأ</span>}</button>
            {([['order', '🔢', 'رتّب الخطوات', 'غسيل الإيدين وعبور الشارع وأوامر الروبوت'], ['safe', '🛡️', 'آمن ولا خطر؟', 'مواقف على النت والتصرف الصح'], ['bug', '🐞', 'صيد الأخطاء', 'دوس على الغلطة في كود بايثون'], ['cards', '🃏', 'كروت الكود', 'طابق الأمر مع ناتجه'], ['pattern', '🔷', 'نبيه بيسأل', 'كمّل النمط اللي بيتكرر'], ['build', '🧱', 'ركّب الأمر', 'رتّب كلمات بايثون المتلخبطة'], ['diff', '🔍', 'لقط الفروقات', '٥ فروق بين صورتين لعمر ونبيه'], ['money', '💰', 'الفلوس والفكّة', 'اجمع الجنيهات واحسب الباقي ووفّر']] as const).map(([id, ico, t, d]) => { const n = (best.play || {})[id] || 0; return <button key={id} type="button" className="st-card" onClick={() => setMode(id)}><Emo e={ico} className="st-ico" /><span className="st-t">{t}</span><span className="st-s">{d}</span>{n > 0 ? <Stars n={n} /> : <span className="st-new">ابدأ</span>}</button>; })}
        </div>}
        {mode === 'quiz' && <Quiz sound={sound} onDone={s => setBest(save({ puzzles: Math.max(load().puzzles, s) }))} />}
        {(mode === 'order' || mode === 'safe' || mode === 'bug' || mode === 'cards' || mode === 'pattern' || mode === 'build' || mode === 'diff' || mode === 'money') && (() => { const G = { order: OrderGame, safe: SafeGame, bug: BugGame, cards: CodeCards, pattern: PatternGame, build: BuildGame, diff: SpotGame, money: MoneyGame }[mode]; return <G sound={sound} onDone={st => setBest(save({ play: { ...(load().play || {}), [mode]: Math.max((load().play || {})[mode] || 0, st) } }))} />; })()}
        {mode === 'memory' && <Memory sound={sound} onDone={s => setBest(save({ memory: Math.max(load().memory, s) }))} />}
    </section>;
}

function Quiz({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [i, setI] = useState(0); const [pick, setPick] = useState<number | null>(null); const [right, setRight] = useState(0);
    const fin = i >= QS.length;
    const stars = right >= QS.length ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0;
    useEffect(() => { if (fin) { tone(stars ? 'win' : 'oops', sound); onDone(stars); } }, [fin]);
    if (fin) return <div className="st-end">{stars >= 2 && <Confetti />}<Stars n={stars} big /><p className="st-lesson">جاوبت صح {right} من {QS.length}.</p>
        <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(0); setPick(null); setRight(0); }}>العب تاني ↺</button></div></div>;
    const q = QS[i];
    const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === q.a) { setRight(r => r + 1); tone('ok', sound); } else tone('oops', sound); };
    return <div>
        <div className="pz-prog">لغز {i + 1} من {QS.length}</div>
        <div className="st-row"><div className="st-nb"><Nabeeh mood={pick === null ? 'think' : pick === q.a ? 'happy' : 'oops'} /></div><div className="st-bubble" key={i}>{q.q}</div></div>
        <div className="st-choices">{q.opts.map((o, k) => <button key={k} type="button" disabled={pick !== null}
            className={`st-choice${pick !== null ? (k === q.a ? ' good' : k === pick ? ' bad' : '') : ''}`} onClick={() => choose(k)}>{o}</button>)}</div>
        {pick !== null && <div className="pz-why"><b>{pick === q.a ? 'برافو! ' : 'قربت! '}</b>{q.why}
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < QS.length ? 'اللغز اللي بعده ←' : 'شوف نجومك'}</button></div></div>}
    </div>;
}

// ذاكرة الروبوت: كل جولة بتتوزع من جديد، بموضوع مختلف وعدد كروت حسب المستوى.
const THEMES: { id: string; name: string; faces: string[] }[] = [
    { id: 'space', name: 'فضاء وروبوتات', faces: ['🤖', '🚀', '🛸', '🌙', '⭐', '🪐', '☄️', '👾', '🔭', '🛰️', '🌍', '☀️'] },
    { id: 'animals', name: 'حيوانات', faces: ['🐱', '🐶', '🐰', '🦁', '🐼', '🐸', '🐧', '🦊', '🐢', '🐙', '🦋', '🐬'] },
    { id: 'food', name: 'أكل وفاكهة', faces: ['🍎', '🍌', '🍇', '🍓', '🍉', '🍕', '🍪', '🥕', '🍩', '🍋', '🥑', '🍒'] },
    { id: 'sport', name: 'رياضة', faces: ['⚽', '🏀', '🎾', '🏐', '🏓', '🥋', '🏊', '🚴', '⛳', '🏸', '🥅', '🏆'] },
    { id: 'maker', name: 'صنّاع وكود', faces: ['💡', '🔋', '🧲', '⚙️', '🔧', '💻', '🎮', '🔌', '📡', '🧪', '🔬', '🧢'] },
    { id: 'ride', name: 'مواصلات', faces: ['🚗', '🚌', '🚲', '✈️', '🚂', '⛵', '🚁', '🛵', '🚜', '🚒', '🛶', '🚀'] },
];
const LEVELS = [{ id: 0, name: 'سهل', pairs: 6, cols: 4 }, { id: 1, name: 'وسط', pairs: 8, cols: 4 }, { id: 2, name: 'صعب', pairs: 10, cols: 5 }];
const shuffle = <T,>(a: T[]): T[] => { const d = [...a]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
const defLevel = () => { try { const v = localStorage.getItem('omar-mem-level'); if (v === '0' || v === '1' || v === '2') return +v; } catch { /* optional */ } return AGE === '6-8' ? 0 : AGE === 'teens' ? 2 : 1; };

function Memory({ sound, onDone }: { sound: boolean; onDone: (s: number) => void }) {
    const [level, setLevel] = useState(defLevel);
    const [round, setRound] = useState(0);
    const [last, setLast] = useState('');
    const theme = useMemo(() => { const pool = THEMES.filter(t => t.id !== last); return pool[Math.floor(Math.random() * pool.length)]; }, [round]);
    const L = LEVELS[level];
    const deck = useMemo(() => { const faces = shuffle(theme.faces).slice(0, L.pairs); return shuffle([...faces, ...faces].map((f, i) => ({ f, id: i }))); }, [round, level]);
    const [open, setOpen] = useState<number[]>([]); const [got, setGot] = useState<number[]>([]); const [moves, setMoves] = useState(0);
    const lock = useRef(false);
    const win = got.length === deck.length;
    const t3 = Math.round(L.pairs * 1.35), t2 = L.pairs * 2;
    const stars = moves <= t3 ? 3 : moves <= t2 ? 2 : 1;
    const deal = (lv: number, nextRound = true) => { lock.current = false; setOpen([]); setGot([]); setMoves(0); setLevel(lv); try { localStorage.setItem('omar-mem-level', String(lv)); } catch { /* optional */ } if (nextRound) { setLast(theme.id); setRound(r => r + 1); } };
    useEffect(() => { if (win) { tone('win', sound); onDone(stars); } }, [win]);
    const flip = (i: number) => {
        if (lock.current || open.includes(i) || got.includes(i)) return;
        tone('tap', sound);
        const o = [...open, i]; setOpen(o);
        if (o.length === 2) {
            setMoves(m => m + 1); lock.current = true;
            if (deck[o[0]].f === deck[o[1]].f) { setTimeout(() => { setGot(g => [...g, ...o]); setOpen([]); lock.current = false; tone('ok', sound); }, 450); }
            else setTimeout(() => { setOpen([]); lock.current = false; }, 800);
        }
    };
    return <div>
        <div className="mm-bar"><div className="mm-lv" role="group" aria-label="المستوى">{LEVELS.map(l => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => { if (l.id !== level) deal(l.id); }}>{l.name}</button>)}</div>
            <span className="mm-th">{theme.name}</span></div>
        <div className="pz-prog">حركات: {moves} · أزواج: {got.length / 2}/{L.pairs}</div>
        <div className="mm-grid" style={{ gridTemplateColumns: `repeat(${L.cols}, 1fr)` }}>{deck.map((c, i) => { const up = open.includes(i) || got.includes(i);
            return <button key={c.id} type="button" className={`mm-card${up ? ' up' : ''}${got.includes(i) ? ' got' : ''}`} onClick={() => flip(i)} aria-label={up ? c.f : 'كارت مقلوب'}><span>{up ? c.f : '❓'}</span></button>; })}</div>
        {win && <div className="st-end"><Confetti /><Stars n={stars} big /><p className="st-lesson">خلصت في {moves} حركة. أقل من {t3 + 1} حركة = ٣ نجوم!</p>
            <div className="oj-actions"><button type="button" className="oj-btn oj-btn-go" onClick={() => deal(level)}>لعب تاني بكروت جديدة ↺</button></div></div>}
    </div>;
}
