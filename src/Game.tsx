import React, { useMemo, useRef, useState } from 'react';
import { TextLink, useLocalState } from './shim';
import { run } from './interp';
import { levelVideo, VideoEmbed } from './videos';
import omarImg from './photos/omar.jpg';

type Level = {
    id: number;
    icon: string;
    name: string;
    topic: string;
    pos: [number, number];
    concept: string;
    mission: string;
    hint: string;
    start: string;
    chips: string[];
    ask?: boolean;
    check: (code: string, lines: string[], answer: string) => boolean;
    win: string;
    parent: string;
};

export const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSf8_ZXbJcSnXnxvzBhVvcuXaJNx2VKUi_G71O3zDXVcrPw4Fg/viewform';

const LEVELS: Level[] = [
    {
        id: 1, icon: '🏝️', name: 'ميناء الكلام', topic: 'print', pos: [24, 3],
        concept: 'أنا نبيه! أي حاجة تكتبها بين علامتين التنصيص جوه print، أنا بقولها بصوت عالي.',
        mission: 'خلّيني أقول اسمك المستعار بدل Hello.',
        hint: 'امسح كلمة Hello واكتب مكانها أي اسم، بس سيبها بين علامتين "".',
        start: 'print("Hello")',
        chips: ['print("', '")', '"'],
        check: (_c, l) => l.length >= 1 && l.some(x => x !== 'Hello'),
        win: 'نبيه قال كلمتك بصوت عالي!',
        parent: 'اسألوا ابنكم: الأمر print بيعمل إيه؟',
    },
    {
        id: 2, icon: '📦', name: 'جزيرة الصناديق', topic: 'المتغيرات', pos: [72, 19],
        concept: 'الصندوق ده اسمه name. بحط فيه كلمة، وبعدين أقول اللي جواه.',
        mission: 'حط في الصندوق اسم صاحبك بدل Omar.',
        hint: 'غيّر الكلمة اللي بعد علامة = وسيبها بين علامتين "".',
        start: 'name = "Omar"\nprint(name)',
        chips: ['name = "', '"', 'print(name)'],
        check: (_c, l) => l.length >= 1 && l[0] !== 'Omar',
        win: 'الصندوق فيه اسم جديد!',
        parent: 'اسألوا ابنكم: يعني إيه متغير؟',
    },
    {
        id: 3, icon: '🌪️', name: 'دوّامة التكرار', topic: 'for', pos: [28, 35],
        concept: 'لو عايزني أكرر حاجة، مش لازم تكتبها كل مرة. الرقم اللي جوه range هو عدد المرات.',
        mission: 'خلّيني أقول Hello بالظبط ٥ مرات.',
        hint: 'غيّر الرقم 3 لـ 5. السطر اللي تحت for لازم يبدأ بأربع مسافات.',
        start: 'for i in range(3):\n    print("Hello")',
        chips: ['for i in range(', '):', '    print("'],
        check: (_c, l) => l.length === 5 && new Set(l).size === 1,
        win: 'الدوّامة لفّت ٥ مرات!',
        parent: 'اسألوا ابنكم: لو كتبنا range بعشرة، نبيه هيقول كام مرة؟',
    },
    {
        id: 4, icon: '🔀', name: 'مفترق الطرق', topic: 'if / else', pos: [74, 51],
        concept: 'أنا بقارن. لو الشرط صح بمشي في طريق if، ولو غلط بمشي في طريق else.',
        mission: 'غيّر الرقم score عشان أقول Level up!',
        hint: 'الشرط بيقول: لو score أكبر من أو بيساوي 5. جرّب رقم أكبر من 3.',
        start: 'score = 3\nif score >= 5:\n    print("Level up!")\nelse:\n    print("Try again!")',
        chips: ['if ', ' >= ', ':', 'else:', '    print("'],
        check: (_c, l) => l.length === 1 && l[0] === 'Level up!',
        win: 'اخترت الطريق الصح!',
        parent: 'اسألوا ابنكم: إمتى الروبوت بيختار if وإمتى else؟',
    },
    {
        id: 5, icon: '🎤', name: 'كهف الأسئلة', topic: 'input', pos: [26, 67],
        concept: 'أنا أقدر أسألك! جوابك بيدخل في الصندوق name، وبعدين أسلّم عليك بيه.',
        mission: 'اكتب اسم مستعار أو اسم لعبة في خانة الجواب، وخليني أسلّم عليك. مش اسمك الحقيقي ولا أي بيانات خاصة.',
        hint: 'الجواب بيتكتب في الخانة اللي تحت الكود مش جوه الكود. بعدها دوس شغّل.',
        start: 'name = input("What is your name? ")\nprint("Hello " + name)',
        chips: ['input("', '")', 'print("Hello " + name)'],
        ask: true,
        check: (_c, l, a) => a.trim().length > 0 && l.length >= 2 && l.some(x => x.startsWith('Hello ')),
        win: 'نبيه سلّم عليك بالاسم اللي اخترته! والجواب ما اتحفظش في أي مكان.',
        parent: 'اسألوا ابنكم: input بيعمل إيه؟ وذكّروه ما يكتبش بيانات حقيقية على أي موقع.',
    },
    {
        id: 6, icon: '💎', name: 'جزيرة الكنز', topic: 'list', pos: [70, 83],
        concept: 'القايمة بتشيل حاجات كتير. append بتحط حاجة جديدة في آخرها، وأول حاجة رقمها 0.',
        mission: 'ضيف لعبة رابعة بسطر append جديد، وخلّيني أعدّ القايمة.',
        hint: 'انسخ سطر toys.append("kite") تحته وغيّر الكلمة. هتلاقيني بقول كلمة زيادة.',
        start: 'toys = ["ball", "robot", "book"]\ntoys.append("kite")\nprint(toys[0])\nprint(len(toys))\nfor t in toys:\n    print(t)',
        chips: ['toys.append("', '")', 'print(len(toys))'],
        check: (_c, l) => l.length > 6,
        win: 'القايمة كبرت! لقيت الكنز!',
        parent: 'اسألوا ابنكم: ليه أول حاجة في القايمة رقمها 0؟',
    },
];

export type Mood = 'idle' | 'happy' | 'oops' | 'think';

export function Nabeeh({ mood = 'idle', small = false }: { mood?: Mood; small?: boolean }) {
    const mouth = mood === 'oops' ? 'M80 114 Q100 104 120 114' : mood === 'think' ? 'M88 112 L112 112' : 'M80 108 Q100 126 120 108';
    return <svg className={`oj-nb oj-nb-${mood}${small ? ' is-small' : ''}`} viewBox="0 0 200 240" role="img" aria-label="نبيه الروبوت">
        <ellipse cx="100" cy="228" rx="52" ry="8" fill="rgba(0,0,0,.12)" />
        <g className="oj-nb-bulb">
            <line x1="100" y1="32" x2="100" y2="48" stroke="#8a95a3" strokeWidth="5" strokeLinecap="round" />
            <circle className="oj-nb-glow" cx="100" cy="22" r="16" fill="#ffd54a" opacity=".35" />
            <circle cx="100" cy="22" r="9" fill="#ffc933" stroke="#e8a200" strokeWidth="2" />
        </g>
        <g className="oj-nb-armL"><path d="M52 150 Q22 140 20 108" stroke="#5d6672" strokeWidth="12" strokeLinecap="round" fill="none" /><circle cx="20" cy="104" r="11" fill="#4b5460" /></g>
        <g className="oj-nb-armR"><path d="M148 150 Q178 160 182 190" stroke="#5d6672" strokeWidth="12" strokeLinecap="round" fill="none" /><circle cx="182" cy="194" r="11" fill="#4b5460" /></g>
        <rect x="36" y="76" width="16" height="40" rx="8" fill="#1aa6b7" />
        <rect x="148" y="76" width="16" height="40" rx="8" fill="#1aa6b7" />
        <rect x="46" y="44" width="108" height="86" rx="30" fill="#f7f9fb" stroke="#cfd8e0" strokeWidth="3" />
        <rect x="58" y="60" width="84" height="56" rx="20" fill="#14181d" />
        <g className="oj-nb-eyes">
            <circle cx="82" cy="86" r="14" fill="#1b1209" stroke="#ff9f1c" strokeWidth="5" />
            <circle cx="118" cy="86" r="14" fill="#1b1209" stroke="#ff9f1c" strokeWidth="5" />
            <circle cx="86" cy="82" r="4" fill="#fff" /><circle cx="122" cy="82" r="4" fill="#fff" />
        </g>
        <path d={mouth} stroke="#3ad1e0" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="64" y="132" width="72" height="62" rx="20" fill="#f7f9fb" stroke="#cfd8e0" strokeWidth="3" />
        <rect x="82" y="146" width="36" height="30" rx="8" fill="#1aa6b7" />
        <circle cx="100" cy="161" r="6" fill="#bff4fa" />
        <rect x="70" y="196" width="24" height="24" rx="10" fill="#1aa6b7" />
        <rect x="106" y="196" width="24" height="24" rx="10" fill="#1aa6b7" />
    </svg>;
}

let audioCtx: AudioContext | null = null;
export function tone(kind: 'tap' | 'ok' | 'win' | 'oops', on: boolean) {
    if (!on) return;
    try {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return;
        audioCtx = audioCtx || new AC();
        const ctx = audioCtx as AudioContext;
        if (ctx.state === 'suspended') void ctx.resume();
        const seqs: Record<string, number[][]> = {
            tap: [[660, 0, 0.06]],
            ok: [[523, 0, 0.12], [659, 0.12, 0.12]],
            win: [[523, 0, 0.14], [659, 0.14, 0.14], [784, 0.28, 0.14], [1047, 0.42, 0.3]],
            oops: [[300, 0, 0.14], [220, 0.14, 0.2]],
        };
        seqs[kind].forEach(([f, at, d]) => {
            const o = ctx.createOscillator(); const g = ctx.createGain();
            o.type = kind === 'oops' ? 'triangle' : 'sine'; o.frequency.value = f;
            const t0 = ctx.currentTime + at;
            g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
            o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + d + 0.05);
        });
    } catch { /* sound is optional */ }
}

export function Stars({ n, big = false }: { n: number; big?: boolean }) {
    return <span className={`oj-stars${big ? ' is-big' : ''}`} aria-label={`${n} من 3 نجوم`}>
        {[1, 2, 3].map(i => <span key={i} className={i <= n ? 'on' : ''}>★</span>)}
    </span>;
}

export function Confetti() {
    const bits = useMemo(() => Array.from({ length: 36 }, (_, i) => ({ left: (i * 37) % 100, delay: (i % 9) * 0.07, color: ['#ffc933', '#e5362f', '#1aa6b7', '#2d9a5b', '#ff7ab0'][i % 5], rot: (i * 53) % 360 })), []);
    return <div className="oj-confetti" aria-hidden="true">{bits.map((b, i) => <i key={i} style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, background: b.color, transform: `rotate(${b.rot}deg)` }} />)}</div>;
}

function LevelScreen({ level, best, onBack, onNext, onDone, sound }: { level: Level; best: number; onBack: () => void; onNext: (() => void) | null; onDone: (stars: number) => void; sound: boolean }) {
    const [code, setCode] = useState(level.start);
    const [answer, setAnswer] = useState('');
    const [runId, setRunId] = useState(0);
    const [lines, setLines] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [won, setWon] = useState<number | null>(null);
    const [fails, setFails] = useState(0);
    const [hintOpen, setHintOpen] = useState(false);
    const [mood, setMood] = useState<Mood>('idle');
    const [say, setSay] = useState<string>(level.concept);
    const ta = useRef<HTMLTextAreaElement>(null);

    const insert = (text: string) => {
        tone('tap', sound);
        const el = ta.current;
        if (!el) { setCode(code + text); return; }
        const s = el.selectionStart ?? code.length; const e = el.selectionEnd ?? code.length;
        const next = code.slice(0, s) + text + code.slice(e);
        setCode(next);
        requestAnimationFrame(() => { el.focus(); el.selectionStart = el.selectionEnd = s + text.length; });
    };

    const exec = () => {
        const r = run(code, level.ask ? [answer] : []);
        setRunId(x => x + 1); setLines(r.lines); setError(r.error);
        if (r.error) { setFails(f => f + 1); setMood('oops'); setSay(r.error); tone('oops', sound); return; }
        if (level.check(code, r.lines, answer)) {
            const stars = Math.max(1, 3 - (hintOpen ? 1 : 0) - (fails >= 3 ? 1 : 0));
            setWon(stars); setMood('happy'); setSay(level.win); tone('win', sound); onDone(stars);
        } else {
            setFails(f => f + 1); setMood('think'); setSay(`حلو! بس لسه المهمة ما اتحققتش: ${level.mission}`); tone('ok', sound);
        }
    };
    const reset = () => { setCode(level.start); setAnswer(''); setLines([]); setError(null); setWon(null); setMood('idle'); setSay(level.concept); };

    return <section className="oj-level" aria-label={level.name}>
        <div className="oj-bar">
            <button type="button" className="oj-btn oj-btn-ghost" onClick={onBack}>→ الخريطة</button>
            <div className="oj-bar-title"><span aria-hidden="true">{level.icon}</span> {level.name}</div>
            <Stars n={best} />
        </div>
        <div className="oj-talk">
            <div className="oj-nb-wrap"><Nabeeh mood={mood} /></div>
            <div className={`oj-bubble oj-bubble-${mood}`} role="status" aria-live="polite" key={say}>{say}</div>
        </div>
        <div className="oj-mission"><b>المهمة:</b> {level.mission}</div>
        {levelVideo(level.id) && <details className="oj-vid"><summary>📺 شوف الحلقة عن {level.topic}</summary><VideoEmbed v={levelVideo(level.id)!} /></details>}
        <div className="oj-editor">
            <div className="oj-editor-top"><i /><i /><i /><span>python</span></div>
            <textarea ref={ta} className="oj-code" dir="ltr" lang="en" spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off"
                rows={Math.max(4, code.split('\n').length + 1)} value={code} aria-label="الكود"
                onChange={e => setCode(e.target.value)} />
        </div>
        <div className="oj-chips" aria-label="اختصارات الكتابة">
            {level.chips.map(c => <button type="button" key={c} className="oj-chip" dir="ltr" onClick={() => insert(c)}>{c.replace(/ /g, '·')}</button>)}
            <button type="button" className="oj-chip" onClick={() => insert('    ')}>مسافة ⇥</button>
        </div>
        {level.ask && <label className="oj-ask"><span>🎤 جوابك على input (اسم مستعار، مش بيانات حقيقية)</span>
            <input dir="auto" maxLength={24} autoComplete="off" spellCheck={false} value={answer} onChange={e => setAnswer(e.target.value)} />
        </label>}
        <div className="oj-actions">
            <button type="button" className="oj-btn oj-btn-go" onClick={exec}>▶ شغّل</button>
            <button type="button" className="oj-btn" onClick={() => { setHintOpen(true); tone('tap', sound); }}>💡 تلميح</button>
            <button type="button" className="oj-btn oj-btn-ghost" onClick={reset}>↺ من الأول</button>
        </div>
        {hintOpen && <div className="oj-hint">💡 {level.hint}</div>}
        <div className="oj-screen" aria-live="polite">
            <div className="oj-screen-label">شاشة نبيه</div>
            {lines.length === 0 && !error && <div className="oj-quiet">دوس شغّل وشوف نبيه هيقول إيه.</div>}
            <div className="oj-lines" key={runId}>
                {lines.map((l, i) => <div key={i} className="oj-line" dir="auto" style={{ animationDelay: `${Math.min(i, 12) * 0.11}s` }}>{l}</div>)}
            </div>
            {error && <div className="oj-err">{error}</div>}
        </div>
        {won !== null && <div className="oj-win">
            <Confetti />
            <div className="oj-win-title">عدّيت المرحلة! 🎉</div>
            <Stars n={won} big />
            <div className="oj-win-sub">{level.win}</div>
            <div className="oj-actions">
                {onNext ? <button type="button" className="oj-btn oj-btn-go" onClick={onNext}>المرحلة اللي بعدها ←</button> : <button type="button" className="oj-btn oj-btn-go" onClick={onBack}>شوف الشهادة 🏆</button>}
                <button type="button" className="oj-btn oj-btn-ghost" onClick={onBack}>الخريطة</button>
            </div>
        </div>}
        <div className="oj-parent">للأهل: {level.parent}</div>
    </section>;
}

function MapScreen({ stars, onOpen }: { stars: number[]; onOpen: (i: number) => void }) {
    const current = Math.max(0, stars.findIndex(s => s === 0)) || 0;
    const here = stars.every(s => s > 0) ? LEVELS.length - 1 : (stars.findIndex(s => s === 0) === -1 ? 0 : stars.findIndex(s => s === 0));
    const total = stars.reduce((a, b) => a + b, 0);
    const pts = LEVELS.map(l => `${(l.pos[0] / 100) * 360},${880 * (1 - (l.pos[1] + 7) / 100)}`);
    const path = pts.map((p, i) => (i === 0 ? `M${p}` : `L${p}`)).join(' ');
    void current;
    return <section className="oj-map-wrap" aria-label="خريطة المغامرة">
        <div className="oj-map">
            <svg viewBox="0 0 360 880" className="oj-map-svg" aria-hidden="true">
                <defs>
                    <linearGradient id="oj-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfeaff" /><stop offset="1" stopColor="#4cc3d9" /></linearGradient>
                </defs>
                <rect width="360" height="880" fill="url(#oj-sea)" />
                <g className="oj-cloud c1"><ellipse cx="70" cy="40" rx="34" ry="12" fill="#fff" opacity=".85" /><ellipse cx="92" cy="34" rx="22" ry="10" fill="#fff" opacity=".85" /></g>
                <g className="oj-cloud c2"><ellipse cx="270" cy="110" rx="30" ry="10" fill="#fff" opacity=".8" /><ellipse cx="288" cy="104" rx="18" ry="8" fill="#fff" opacity=".8" /></g>
                <g className="oj-waves" stroke="#fff" strokeWidth="3" fill="none" opacity=".55" strokeLinecap="round">
                    <path d="M20 200 q10 -8 20 0 t20 0" /><path d="M280 330 q10 -8 20 0 t20 0" /><path d="M150 450 q10 -8 20 0 t20 0" /><path d="M30 560 q10 -8 20 0 t20 0" /><path d="M250 620 q10 -8 20 0 t20 0" />
                </g>
                <path d={path} className="oj-trail" />
                <path d={path} className="oj-trail-dash" />
            </svg>
            {LEVELS.map((l, i) => {
                const open = i === 0 || stars[i - 1] > 0;
                const cur = i === here && !stars.every(s => s > 0);
                return <button key={l.id} type="button" disabled={!open} onClick={() => onOpen(i)}
                    className={`oj-node${open ? ' open' : ''}${stars[i] > 0 ? ' done' : ''}${cur ? ' cur' : ''}`}
                    style={{ left: `${l.pos[0]}%`, bottom: `${l.pos[1]}%` }} aria-label={`${l.name}${open ? '' : ' مقفولة'}`}>
                    <span className="oj-node-ico" aria-hidden="true">{open ? l.icon : '🔒'}</span>
                    <span className="oj-node-name">{l.name}</span>
                    <span className="oj-node-topic" dir="ltr">{l.topic}</span>
                    {stars[i] > 0 && <Stars n={stars[i]} />}
                </button>;
            })}
            <img className="oj-omar" src={omarImg} alt="عمر" style={{ left: `${LEVELS[here].pos[0] + (LEVELS[here].pos[0] > 50 ? -24 : 24)}%`, bottom: `${LEVELS[here].pos[1] + 1}%` }} />
        </div>
        <div className="oj-total">النجوم: <b>{total}</b> من {LEVELS.length * 3}</div>
        {stars.every(s => s > 0) && <div className="oj-cert"><Confetti /><div className="oj-cert-t">🏆 مستكشف بايثون</div><div>خلّصت الست مراحل مع عمر ونبيه! {total} نجمة.</div></div>}
    </section>;
}

export function Game({ onHome, sound, setSound }: { onHome: () => void; sound: boolean; setSound: (v: boolean) => void }) {
    const [saved, setSaved, status] = useLocalState<{ stars: number[] }>('omar-journey.v1', { stars: LEVELS.map(() => 0) });
    const [stars, setStars] = useState<number[]>(LEVELS.map(() => 0));
    const [screen, setScreen] = useState<number | null>(null);
    const synced = useRef(false);
    if (status.ready && !synced.current) { synced.current = true; if (saved.stars.length === LEVELS.length) setStars(saved.stars); }

    const done = (i: number, s: number) => {
        setStars(prev => {
            const next = prev.slice(); next[i] = Math.max(next[i], s);
            if (status.ready) setSaved({ stars: next });
            return next;
        });
    };

    return <>
        <div className="oj-root oj-game">
            <header className="oj-hero">
                <div className="oj-hero-text">
                    <button type="button" className="oj-back" onClick={onHome}>← الرئيسية</button>
                    <h1 className="oj-h1">مغامرة بايثون</h1>
                    <p className="oj-sub">ساعد عمر ونبيه يعدّوا ٦ جزر. كل مرحلة كود صغير تغيّره وتشوف النتيجة على طول.</p>
                </div>
                <div className="oj-hero-nb"><Nabeeh mood="happy" /></div>
                <button type="button" className="oj-sound" aria-pressed={sound} onClick={() => { setSound(!sound); }}>{sound ? '🔊' : '🔇'}</button>
            </header>
            {screen === null
                ? <MapScreen stars={stars} onOpen={i => { tone('tap', sound); setScreen(i); }} />
                : <LevelScreen key={screen} level={LEVELS[screen]} best={stars[screen]} sound={sound}
                    onBack={() => setScreen(null)} onNext={screen < LEVELS.length - 1 ? () => setScreen(screen + 1) : null}
                    onDone={s => done(screen, s)} />}
            <footer className="oj-foot">
                <div className="oj-safe">🛡️ مفيش حسابات ولا بيانات شخصية. الكود والجواب بيشتغلوا في المتصفح بس. {status.ready ? '' : ''}</div>
                <div className="oj-links">
                    <TextLink href="https://youtu.be/GMR464edIKU">شوف حلقة if/else</TextLink>
                    {' · '}
                    <a href="/parents/">ركن الأهل</a>
                </div>
            </footer>
        </div>
    </>;
}
