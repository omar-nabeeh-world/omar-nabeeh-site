import React, { useEffect, useState } from 'react';
import { Game, Nabeeh, Stars, tone } from './Game';
import { StoriesPage, STORIES } from './Stories';
import { PuzzlesPage } from './Puzzles';
import { MakersPage } from './Makers';
import { Parents } from './Parents';
import { AreaPage, LibraryPage } from './Learn';
import { AREAS } from './content';
import type { Area } from './content';
import { gameStars, load, resetAll } from './store';
import omarImg from './photos/omar.jpg';
import channelImg from './photos/preview.jpg';
import { LANG, LANGS, T } from './i18n';
const TR = ['home', 'library', 'mech'];
const PFX = LANG === 'ar' ? '' : '/' + LANG;

type Page = 'home' | 'game' | 'stories' | 'puzzles' | 'makers' | 'videos' | 'parents' | 'library' | 'safety' | 'values' | 'nature' | 'mech' | 'sport' | 'shop' | 'feel' | 'body' | 'friends' | 'safe' | 'create';
const PAGES: Page[] = ['home', 'game', 'stories', 'puzzles', 'makers', 'videos', 'parents', 'library', 'safety', 'values', 'nature', 'mech', 'sport', 'shop', 'feel', 'body', 'friends', 'safe', 'create'];
const LIB: Page[] = ['safety', 'values', 'nature', 'mech', 'sport', 'shop', 'feel', 'body', 'friends', 'safe', 'create'];
const AREA_T: Record<string, string> = { safety: 'a_saf', values: 'a_val', nature: 'a_nat', mech: 'a_mech', sport: 'a_sport', shop: 'a_shop', feel: 'a_feel', body: 'a_body', friends: 'a_friends', safe: 'a_safe', create: 'a_create' };
const AR_ONLY: Page[] = LIB.filter(p => p !== 'mech');
const getPage = (): Page => { const seg = location.pathname.split('/').filter(Boolean).filter((x, i) => !(i === 0 && x === LANG && LANG !== 'ar'))[0] as Page || 'home'; if (PAGES.includes(seg) && seg !== 'home') return seg; const h = location.hash.replace(/^#\/?/, '') as Page; return PAGES.includes(h) ? h : 'home'; };
const pathOf = (p: Page) => { const base = p === 'home' ? '/' : '/' + p + '/'; return LANG !== 'ar' && TR.includes(p) ? PFX + base : base; };
const TITLES: Record<Page, string> = { home: 'عالم عمر ونبيه | ألعاب وقصص وكود للأطفال', game: 'مغامرة بايثون للأطفال | عمر ونبيه', stories: 'قصص تفاعلية للأطفال | عمر ونبيه', puzzles: 'ألغاز وألعاب ذاكرة للأطفال | عمر ونبيه', makers: 'عالم الصنّاع: دوايِر وروبوت ومشاريع من البيت | عمر ونبيه', videos: 'فيديوهات عمر ونبيه', parents: 'ركن الأهل: أدوات مجانية للأطفال حسب السن | عمر ونبيه', library: 'مكتبة عمر ونبيه: دروس أمان وأخلاق وطبيعة للأطفال', safety: 'أمان النت والسوشيال للأطفال | عمر ونبيه', values: 'دروس أخلاق وقيم للأطفال | عمر ونبيه', mech: 'ميكاترونيكس للأطفال: حساسات ومحركات وروبوتات | عمر ونبيه', shop: 'إزاي تشتري صح: نصايح شراء للأطفال | عمر ونبيه', sport: 'عالم الرياضة للأطفال: قوانين وتاريخ ونجوم | عمر ونبيه', nature: 'عجائب الطبيعة: معلومات غريبة عن الحيوانات والنباتات | عمر ونبيه', feel: 'مشاعري: نتعرف على مشاعرنا ونهدى | عمر ونبيه', body: 'جسمي وصحتي: نوم ونظافة وأكل صحي للأطفال | عمر ونبيه', friends: 'صحابي والناس: صداقة وتعامل وحل خلافات | عمر ونبيه', safe: 'السلامة في البيت والشارع للأطفال | عمر ونبيه', create: 'صنّاع المحتوى: إزاي تعمل فيديو وجرافيك ومونتاج | عمر ونبيه' };

const GREETS = LANG !== 'ar' ? ['g1', 'g2', 'g3', 'g4', 'g5'].map(k => T(k)) : ['يلا نلعب! اختار عالم.', 'النهارده هنتعلم كود جديد!', 'جاهز للمغامرة؟', 'أنا نبيه، وأنا مستنيك!', 'كل نجمة بتفتحلك حاجة جديدة.'];

const VIDEOS = [
    { n: 4, title: 'if/else: الكود بيختار', url: 'https://youtu.be/GMR464edIKU', when: 'متاحة الآن' },
    { n: 5, title: 'input: الكود بيسأل', url: 'https://youtu.be/g3XtVVUEN20', when: 'السبت ٧ مساءً' },
    { n: 6, title: 'list: الكود بيجمع', url: 'https://youtu.be/EjVEO3t0p3U', when: 'الأحد ٧ مساءً' },
];

function Badges() {
    const g = gameStars(); const s = load();
    const gameDone = g.length >= 6 && g.every(x => x > 0);
    const storyDone = STORIES.every(st => (s.stories[st.id] ?? -1) >= 2);
    const items = [
        { ico: '⭐', name: T('b1'), on: g.some(x => x > 0) || Object.values(s.stories).some(x => x > 0) || s.puzzles > 0 || s.memory > 0 },
        { ico: '🏝️', name: T('b2'), on: gameDone },
        { ico: '📖', name: T('b3'), on: storyDone },
        { ico: '🧠', name: T('b4'), on: s.puzzles >= 2 },
        { ico: '🃏', name: T('b5'), on: s.memory >= 3 },
        { ico: '🔧', name: T('b6'), on: (s.maker.circuit ?? 0) > 0 && (s.maker.robot ?? 0) > 0 },
    ];
    return <div className="bd-row">{items.map(b => <div key={b.name} className={`bd${b.on ? ' on' : ''}`}><span>{b.on ? b.ico : '🔒'}</span><em>{b.name}</em></div>)}</div>;
}

function Home({ go, sound }: { go: (p: Page) => void; sound: boolean }) {
    const [greet] = useState(() => GREETS[Math.floor(Math.random() * GREETS.length)]);
    const g = gameStars(); const s = load();
    const total = g.reduce((a, b) => a + b, 0) + Object.values(s.stories).reduce((a, b) => a + b, 0) + s.puzzles + s.memory;
    const worlds: { p: Page; ico: string; t: string; d: string; cls: string }[] = [
        { p: 'game', ico: '🏝️', t: T('w_game'), d: T('w_game_d'), cls: 'w-game' },
        { p: 'stories', ico: '📖', t: T('w_stories'), d: T('w_stories_d'), cls: 'w-story' },
        { p: 'puzzles', ico: '🧩', t: T('w_puz'), d: T('w_puz_d'), cls: 'w-puz' },
        { p: 'makers', ico: '🔧', t: T('w_mk'), d: T('w_mk_d'), cls: 'w-mk' },
        { p: 'library', ico: '📚', t: T('n_lib'), d: T('w_lib_d'), cls: 'w-saf' },
        { p: 'create', ico: '🎬', t: T('a_create'), d: T('w_create_d'), cls: 'w-create' },
        { p: 'feel', ico: '💛', t: T('a_feel'), d: T('w_feel_d'), cls: 'w-feel' },
        { p: 'parents', ico: '👨‍👩‍👧', t: T('w_par'), d: T('w_par_d'), cls: 'w-par' },
    ];
    return <>
        <header className="hm-hero">
            <div className="hm-text">
                <div className="oj-kicker">{T('kicker')}</div>
                <h1 className="oj-h1">{T('h1')}</h1>
                <div className="hm-bubble">{greet}</div>
                <div className="hm-cta"><button type="button" className="oj-btn oj-btn-go" onClick={() => { tone('tap', sound); go('game'); }}>{T('w_game')}</button><button type="button" className="oj-btn" onClick={() => { tone('tap', sound); go('library'); }}>{T('n_lib')}</button></div>
            </div>
            <div className="hm-chars"><img src={omarImg} alt="عمر" className="hm-omar" /><div className="hm-nb"><Nabeeh mood="happy" /></div></div>
        </header>
        <section className="hm-worlds">{worlds.map(w => <button key={w.p} type="button" className={`wc ${w.cls}`} onClick={() => { tone('tap', sound); go(w.p); }}>
            <span className="wc-i">{w.ico}</span><span className="wc-t">{w.t}</span><span className="wc-d">{w.d}</span></button>)}</section>
        <section className="hm-areas"><h2 className="pg-h sm">{T('lib_areas')}</h2><div className="ar-chips">{AREAS.map(a => <button key={a.id} type="button" className="ar-chip" onClick={() => { tone('tap', sound); go(a.id as Page); }}><span aria-hidden="true">{a.ico}</span>{T(AREA_T[a.id])}</button>)}<button type="button" className="ar-chip" onClick={() => go('videos')}><span aria-hidden="true">🎬</span>{T('w_vid')}</button></div></section>
        <section className="hm-progress"><div className="hm-stars"><span>{T('stars')}</span><b>{total}</b><Stars n={Math.min(3, Math.ceil(total / 6))} /></div><h2 className="pg-h sm">{T('badges')}</h2><Badges /></section>
        <section className="hm-about"><img src={channelImg} alt="عمر ونبيه على القناة" /><p>{T('about')}</p></section>
    </>;
}

const CHANNEL = 'https://www.youtube.com/channel/UCYwkaDBmpEuqnHOly_V2oiA';
const vid = (u: string) => u.split('/').pop() as string;
function Videos({ onHome }: { onHome: () => void }) {
    const [open, setOpen] = useState<string | null>(null);
    return <section className="st-page"><button type="button" className="oj-back" onClick={onHome}>← الرئيسية</button>
        <h1 className="pg-h">حلقات عمر ونبيه</h1><p className="pg-sub">شوف الحلقة، وبعدها جرّب الكود بنفسك في مغامرة بايثون. الفيديو مش بيتحمل من يوتيوب إلا لما تدوس عليه.</p>
        <div className="st-list">{VIDEOS.map(v => <div key={v.n} className="st-card vd" style={{ display: 'block' }}>
            <span className="st-t">حلقة {v.n}: {v.title}</span> <span className="st-s">{v.when}</span>
            {open === v.url ? <iframe title={v.title} style={{ width: '100%', aspectRatio: '16/9', border: 0, marginTop: 8 }} src={'https://www.youtube-nocookie.com/embed/' + vid(v.url)} allow="encrypted-media; picture-in-picture" allowFullScreen /> :
                <div><button type="button" className="oj-btn oj-btn-go" style={{ marginTop: 8 }} onClick={() => setOpen(v.url)}>▶️ شغّل الحلقة هنا</button> <a href={v.url} target="_blank" rel="noopener noreferrer">أو افتحها على يوتيوب</a></div>}</div>)}</div>
        <p className="pg-note"><a href={CHANNEL} target="_blank" rel="noopener noreferrer">قناة عمر وصاحبه الروبوت نبيه على يوتيوب</a></p>
    </section>;
}

const NAV: { p: Page; ico: string; t: string }[] = [
    { p: 'home', ico: '🏠', t: T('n_home') }, { p: 'game', ico: '🏝️', t: T('n_game') }, { p: 'stories', ico: '📖', t: T('n_stories') },
    { p: 'puzzles', ico: '🧩', t: T('n_puz') }, { p: 'makers', ico: '🔧', t: T('n_mk') }, { p: 'library', ico: '📚', t: T('n_lib') }, { p: 'parents', ico: '👨‍👩‍👧', t: T('n_par') },
];

// الصفحات التلاتة دي بالعربي بس، عشان كده مكتوب (AR) في باقي اللغات
const FOOT: Record<string, string[]> = {
    ar: ['من نحن', 'الخصوصية', 'تواصل وإبلاغ'], en: ['About (AR)', 'Privacy (AR)', 'Contact (AR)'], de: ['Über uns (AR)', 'Datenschutz (AR)', 'Kontakt (AR)'],
    fr: ['À propos (AR)', 'Confidentialité (AR)', 'Contact (AR)'], it: ['Chi siamo (AR)', 'Privacy (AR)', 'Contatti (AR)'], es: ['Quiénes somos (AR)', 'Privacidad (AR)', 'Contacto (AR)'],
};

const FOOT_H: Record<string, string[]> = { ar: ['عن الموقع', 'الصوت'], en: ['About', 'Sound'], de: ['Über', 'Ton'], fr: ['À propos', 'Son'], it: ['Info', 'Audio'], es: ['Acerca de', 'Sonido'] };

export function App() {
    const [page, setPage] = useState<Page>(getPage());
    const [sound, setSound] = useState(true);
    useEffect(() => { const f = () => { setPage(getPage()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', f); window.addEventListener('popstate', f); return () => { window.removeEventListener('hashchange', f); window.removeEventListener('popstate', f); }; }, []);
    useEffect(() => { document.title = LANG === 'ar' ? TITLES[page] : T('kicker') + ' | ' + (page === 'home' ? T('h1') : page === 'library' ? T('n_lib') : T('a_mech')); }, [page]);
    const go = (p: Page) => { if (LANG !== 'ar' && !TR.includes(p) && !AR_ONLY.includes(p)) { location.assign(pathOf(p)); return; } if (LANG !== 'ar' && AR_ONLY.includes(p)) { location.assign('/' + p + '/'); return; } history.pushState(null, '', pathOf(p)); setPage(p); window.scrollTo(0, 0); };
    const home = () => go('home');
    const isOn = (p: Page) => page === p || (p === 'library' && LIB.includes(page));
    return <div className="site" dir={LANG === 'ar' ? 'rtl' : 'ltr'} lang={LANG}>
        <header className="topbar">
            <a className="brand" href={pathOf('home')} onClick={e => { e.preventDefault(); go('home'); }}><img src="/icons/icon-192.png" alt="" width="40" height="40" /><span>{T('kicker')}</span></a>
            <nav className="topnav" aria-label={T('n_home')}>{NAV.slice(1).map(n => <a key={n.p} href={pathOf(n.p)} className={isOn(n.p) ? 'on' : ''} aria-current={isOn(n.p) ? 'page' : undefined} onClick={e => { e.preventDefault(); go(n.p); }}>{n.t}</a>)}</nav>
            <div className="tb-actions">
                <details className="lang-menu"><summary><span aria-hidden="true">🌐</span> {LANGS.find(l => l.id === LANG)!.name}</summary>
                    <div className="lang-list">{LANGS.map(l => <a key={l.id} lang={l.id} hrefLang={l.id} className={l.id === LANG ? 'on' : ''} href={(l.id === 'ar' ? '' : '/' + l.id) + (TR.includes(page) ? (page === 'home' ? '/' : '/' + page + '/') : '/')}>{l.name}</a>)}</div></details>
                <button type="button" className="tb-snd" onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={FOOT_H[LANG][1]}>{sound ? '🔊' : '🔇'}</button>
            </div>
        </header>
        <main className="site-main">
            {page === 'home' && <Home go={go} sound={sound} />}
            {page === 'game' && <Game onHome={home} sound={sound} setSound={setSound} />}
            {page === 'stories' && <StoriesPage sound={sound} onHome={home} />}
            {page === 'puzzles' && <PuzzlesPage sound={sound} onHome={home} />}
            {page === 'makers' && <MakersPage sound={sound} onHome={home} />}
            {page === 'videos' && <Videos onHome={home} />}
            {page === 'parents' && <Parents onHome={home} />}
            {page === 'library' && <LibraryPage onHome={home} go={go} />}
            {LIB.includes(page) && <AreaPage id={page as Area['id']} sound={sound} onBack={() => go('library')} />}
        </main>
        <footer className="site-foot">
            <div className="sf-brand"><img src="/icons/icon-192.png" alt="" width="48" height="48" /><div><b>{T('kicker')}</b><p>{T('foot')}</p></div></div>
            <div className="sf-col"><p className="sf-h">{T('n_lib')}</p>{([['safety', T('a_saf')], ['values', T('a_val')], ['nature', T('a_nat')], ['mech', T('a_mech')], ['sport', T('a_sport')], ['shop', T('a_shop')], ['feel', T('a_feel')], ['body', T('a_body')], ['friends', T('a_friends')], ['safe', T('a_safe')], ['create', T('a_create')], ['videos', T('w_vid')]] as [Page, string][]).map(([p, t]) => <a key={p} href={pathOf(p)} onClick={e => { e.preventDefault(); go(p); }}>{t}</a>)}</div>
            <div className="sf-col"><p className="sf-h">{FOOT_H[LANG][0]}</p>{FOOT[LANG].map((t, i) => <a key={t} href={['/about/', '/privacy/', '/report/'][i]} hrefLang="ar">{t}</a>)}<a href={pathOf('parents')} onClick={e => { e.preventDefault(); go('parents'); }}>{T('w_par')}</a></div>
        </footer>
        <nav className="site-nav" aria-label="القائمة">{NAV.map(n => <a key={n.p} href={pathOf(n.p)} className={page === n.p || (n.p === 'library' && LIB.includes(page)) ? 'on' : ''} onClick={e => { e.preventDefault(); go(n.p); }}><span>{n.ico}</span>{n.t}</a>)}</nav>
    </div>;
}
