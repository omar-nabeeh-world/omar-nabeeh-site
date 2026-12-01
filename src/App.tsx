import React, { useEffect, useState } from 'react';
import { Game, Nabeeh, Stars, tone } from './Game';
import { StoriesPage, STORIES } from './Stories';
import { PuzzlesPage } from './Puzzles';
import { MakersPage } from './Makers';
import { Parents } from './Parents';
import { AreaPage, LibraryPage } from './Learn';
import { AREAS } from './content';
import { Emo } from './Emo';
import { WorldMap } from './Map';
import { AlbumPage, AlbumTeaser } from './Album';
import { CountryPicker } from './Country';
import { WeekPage } from './Week';
import type { Area } from './content';
import { gameStars, load, resetAll } from './store';
import omarImg from './photos/omar.jpg';
import channelImg from './photos/preview.jpg';
import { LANG, LANGS, T } from './i18n';
const TR = ['home', 'library', 'mech'];
const PFX = LANG === 'ar' ? '' : '/' + LANG;

type Page = 'home' | 'game' | 'stories' | 'puzzles' | 'makers' | 'videos' | 'parents' | 'library' | 'safety' | 'values' | 'nature' | 'mech' | 'sport' | 'shop' | 'feel' | 'body' | 'friends' | 'safe' | 'create' | 'album' | 'week';
const PAGES: Page[] = ['home', 'game', 'stories', 'puzzles', 'makers', 'videos', 'parents', 'library', 'safety', 'values', 'nature', 'mech', 'sport', 'shop', 'feel', 'body', 'friends', 'safe', 'create', 'album', 'week'];
const LIB: Page[] = ['safety', 'values', 'nature', 'mech', 'sport', 'shop', 'feel', 'body', 'friends', 'safe', 'create'];
const AREA_T: Record<string, string> = { safety: 'a_saf', values: 'a_val', nature: 'a_nat', mech: 'a_mech', sport: 'a_sport', shop: 'a_shop', feel: 'a_feel', body: 'a_body', friends: 'a_friends', safe: 'a_safe', create: 'a_create' };
const AR_ONLY: Page[] = [...LIB.filter(p => p !== 'mech'), 'album', 'week'];
const getPage = (): Page => { const seg = location.pathname.split('/').filter(Boolean).filter((x, i) => !(i === 0 && x === LANG && LANG !== 'ar'))[0] as Page || 'home'; if (PAGES.includes(seg) && seg !== 'home') return seg; const h = location.hash.replace(/^#\/?/, '') as Page; return PAGES.includes(h) ? h : 'home'; };
const pathOf = (p: Page) => { const base = p === 'home' ? '/' : '/' + p + '/'; return LANG !== 'ar' && TR.includes(p) ? PFX + base : base; };
const TITLES: Record<Page, string> = { home: 'تعليم البرمجة للأطفال بالعربي مجانا | ألعاب ذكاء وقصص | عمر ونبيه', game: 'تعليم بايثون للأطفال بالعربي من الصفر | مغامرة بايثون | عمر ونبيه', stories: 'قصص تفاعلية للأطفال بالعربي | عمر ونبيه', puzzles: 'ألعاب ذكاء للأطفال أونلاين | ألغاز وذاكرة وفروقات | عمر ونبيه', makers: 'تعليم الروبوت للأطفال: دوايِر ومشاريع من البيت | عمر ونبيه', videos: 'فيديوهات عمر ونبيه', parents: 'ركن الأهل: أدوات مجانية للأطفال حسب السن | عمر ونبيه', library: 'مكتبة عمر ونبيه: دروس أمان وأخلاق وطبيعة للأطفال', safety: 'أمان النت والسوشيال للأطفال | عمر ونبيه', values: 'دروس أخلاق وقيم للأطفال | عمر ونبيه', mech: 'ميكاترونيكس للأطفال: حساسات ومحركات وروبوتات | عمر ونبيه', shop: 'إزاي تشتري صح: نصايح شراء للأطفال | عمر ونبيه', sport: 'عالم الرياضة للأطفال: قوانين وتاريخ ونجوم | عمر ونبيه', nature: 'عجائب الطبيعة: معلومات غريبة عن الحيوانات والنباتات | عمر ونبيه', feel: 'مشاعري: نتعرف على مشاعرنا ونهدى | عمر ونبيه', body: 'جسمي وصحتي: نوم ونظافة وأكل صحي للأطفال | عمر ونبيه', friends: 'صحابي والناس: صداقة وتعامل وحل خلافات | عمر ونبيه', safe: 'السلامة في البيت والشارع للأطفال | عمر ونبيه', create: 'صنّاع المحتوى: إزاي تعمل فيديو وجرافيك ومونتاج | عمر ونبيه', album: 'ألبوم ملصقاتي | عمر ونبيه', week: 'تقرير الأسبوع للأهل | عمر ونبيه' };

const GREETS = LANG !== 'ar' ? ['g1', 'g2', 'g3', 'g4', 'g5'].map(k => T(k)) : ['يلا نلعب! اختار عالم.', 'النهارده هنتعلم كود جديد!', 'جاهز للمغامرة؟', 'أنا نبيه، وأنا مستنيك!', 'كل نجمة بتفتحلك حاجة جديدة.'];


function Home({ go, sound }: { go: (p: Page) => void; sound: boolean }) {
    const [greet] = useState(() => GREETS[Math.floor(Math.random() * GREETS.length)]);
    const g = gameStars(); const s = load();
    const total = g.reduce((a, b) => a + b, 0) + Object.values(s.stories).reduce((a, b) => a + b, 0) + s.puzzles + s.memory + Object.values(s.play || {}).reduce((a, b) => a + b, 0);
    const worlds: { p: Page; ico: string; t: string; d: string; cls: string }[] = [
        { p: 'game', ico: '🏝️', t: T('w_game'), d: T('w_game_d'), cls: 'w-game' },
        { p: 'stories', ico: '📖', t: T('w_stories'), d: T('w_stories_d'), cls: 'w-story' },
        { p: 'puzzles', ico: '🧩', t: T('w_puz'), d: T('w_puz_d'), cls: 'w-puz' },
        { p: 'makers', ico: '🔧', t: T('w_mk'), d: T('w_mk_d'), cls: 'w-mk' },
        { p: 'library', ico: '📚', t: T('n_lib'), d: T('w_lib_d'), cls: 'w-saf' },
        { p: 'create', ico: '🎬', t: T('a_create'), d: T('w_create_d'), cls: 'w-create' },
        { p: 'feel', ico: '💛', t: T('a_feel'), d: T('w_feel_d'), cls: 'w-feel' },
        { p: 'videos', ico: '📺', t: T('w_vid'), d: T('w_vid_d'), cls: 'w-vid' },
        { p: 'parents', ico: '👨‍👩‍👧', t: T('w_par'), d: T('w_par_d'), cls: 'w-par' },
    ];
    return <>
        <WorldMap places={worlds} go={p => go(p as Page)} sound={sound} title={T('h1')} greet={greet} omar={omarImg} />
        <section className="hm-areas"><h2 className="pg-h sm">{T('lib_areas')}</h2><div className="ar-chips">{AREAS.map(a => <button key={a.id} type="button" className="ar-chip" onClick={() => { tone('tap', sound); go(a.id as Page); }}><Emo e={a.ico} />{T(AREA_T[a.id])}</button>)}</div></section>
        {LANG === 'ar' && <button type="button" className="wk-promo nw-promo" onClick={() => { tone('tap', sound); go('puzzles'); }}><Emo e="🎮" /><span><b>جديد: ١٠ ألعاب ذكاء وكود</b><small>لغز، رتّب الخطوات، لقط الفروقات، آمن ولا خطر، الفلوس والفكّة… وكل مرة بتتغيّر!</small></span><span className="al-open">العب</span></button>}
        <section className="hm-progress"><div className="hm-stars"><span>{T('stars')}</span><b>{total}</b><Stars n={Math.min(3, Math.ceil(total / 6))} /></div><AlbumTeaser go={() => go('album')} /><button type="button" className="wk-link" onClick={() => go('week')}><Emo e="📊" />{T('wk_title')} ←</button></section>
        <CountryPicker />
        <section className="hm-about"><img src={channelImg} alt="عمر ونبيه على القناة" /><p>{T('about')}</p></section>
        <section className="hm-soc"><h2 className="pg-h sm">{({ ar: 'تابعنا', en: 'Follow us', de: 'Folge uns', fr: 'Suivez-nous', it: 'Seguici', es: 'Síguenos' } as Record<string, string>)[LANG] || 'تابعنا'}</h2><Social /></section>
    </>;
}

const CHANNEL = 'https://www.youtube.com/channel/UCYwkaDBmpEuqnHOly_V2oiA';
const IG = 'https://www.instagram.com/shatoorcode/';
function Social({ className = '' }: { className?: string }) {
    return <div className={`soc ${className}`}>
        <a className="soc-b soc-yt" href={CHANNEL} target="_blank" rel="noopener noreferrer" aria-label="قناة عمر ونبيه على يوتيوب (بتفتح في تبويب جديد)"><Emo e="📺" />يوتيوب</a>
        <a className="soc-b soc-ig" href={IG} target="_blank" rel="noopener noreferrer" aria-label="حساب عمر ونبيه على إنستجرام (بيفتح في تبويب جديد)"><Emo e="📷" />إنستجرام</a>
    </div>;
}

import { VIDEOS, VideoEmbed } from './videos';
function Videos({ onHome }: { onHome: () => void }) {
    return <section className="st-page"><button type="button" className="oj-back" onClick={onHome}>← الرئيسية</button>
        <h1 className="pg-h">حلقات عمر ونبيه</h1><p className="pg-sub">شوف الحلقة، وبعدها جرّب الكود بنفسك في مغامرة بايثون. الفيديو مش بيتحمل من يوتيوب إلا لما تدوس عليه.</p>
        <div className="st-list">{VIDEOS.map(v => <div key={v.id} className="st-card vd" style={{ display: 'block' }}>
            <span className="st-t">{v.n ? 'حلقة ' + v.n + ': ' : ''}{v.title}</span>
            <VideoEmbed v={v} /></div>)}</div>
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
    const [teen, setTeen] = useState(() => { try { return localStorage.getItem('omar-mode') === 'teen'; } catch { return false; } });
    useEffect(() => { document.documentElement.dataset.mode = teen ? 'teen' : 'kid'; try { localStorage.setItem('omar-mode', teen ? 'teen' : 'kid'); } catch { /* */ } }, [teen]);
    const isOn = (p: Page) => page === p || (p === 'library' && LIB.includes(page));
    return <div className="site" dir={LANG === 'ar' ? 'rtl' : 'ltr'} lang={LANG}>
        <header className="topbar">
            <a className="brand" href={pathOf('home')} onClick={e => { e.preventDefault(); go('home'); }}><img src="/icons/icon-192.png" alt="" width="40" height="40" /><span>{T('kicker')}</span></a>
            <nav className="topnav" aria-label={T('n_home')}>{NAV.slice(1).map(n => <a key={n.p} href={pathOf(n.p)} className={isOn(n.p) ? 'on' : ''} aria-current={isOn(n.p) ? 'page' : undefined} onClick={e => { e.preventDefault(); go(n.p); }}>{n.t}</a>)}</nav>
            <div className="tb-actions">
                <details className="lang-menu"><summary><span aria-hidden="true">🌐</span> <span className="lang-name">{LANGS.find(l => l.id === LANG)!.name}</span></summary>
                    <div className="lang-list">{LANGS.map(l => <a key={l.id} lang={l.id} hrefLang={l.id} className={l.id === LANG ? 'on' : ''} href={(l.id === 'ar' ? '' : '/' + l.id) + (TR.includes(page) ? (page === 'home' ? '/' : '/' + page + '/') : '/')}>{l.name}</a>)}</div></details>
                <button type="button" className={`tb-album${page === 'album' ? ' on' : ''}`} onClick={() => go('album')} aria-label={T('album')} title={T('album')}><Emo e="📒" /></button>
                <button type="button" className="tb-mode" onClick={() => setTeen(!teen)} aria-pressed={teen}><Emo e={teen ? '🧒' : '🧑'} /><span>{teen ? T('mode_kid') : T('mode_teen')}</span></button>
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
            {page === 'album' && <AlbumPage sound={sound} onHome={home} go={p => go(p as Page)} />}
            {page === 'week' && <WeekPage onHome={home} go={p => go(p as Page)} />}
            {page === 'parents' && <><Parents onHome={home} /><button type="button" className="wk-promo" onClick={() => go('week')}><Emo e="📊" /><span><b>{T('wk_title')}</b><small>{T('wk_promo')}</small></span><span className="al-open">{T('open')}</span></button></>}
            {page === 'library' && <LibraryPage onHome={home} go={go} />}
            {LIB.includes(page) && <AreaPage id={page as Area['id']} sound={sound} onBack={() => go('library')} />}
        </main>
        <footer className="site-foot">
            <div className="sf-top">
                <div className="sf-brand">
                    <div className="sf-logo"><img src="/icons/icon-192.png" alt="" width="56" height="56" /><b>{T('kicker')}</b></div>
                    <p>{T('foot')}</p>
                    <Social className="soc-foot" />
                    <ul className="sf-promise">{[['🎁', 'p_free'], ['🚫', 'p_noads'], ['🔒', 'p_noacc']].map(([e, k]) => <li key={k}><Emo e={e} />{T(k)}</li>)}</ul>
                </div>
                <nav className="sf-lib" aria-label={T('n_lib')}>
                    <p className="sf-h"><Emo e="📚" />{T('n_lib')}</p>
                    <div className="sf-chips">{[...AREAS.map(a => [a.id, a.ico, T(AREA_T[a.id])]), ['album', '📒', T('n_album')], ['videos', '📺', T('w_vid')]].map(([p, e, t]) => <a key={p} href={pathOf(p as Page)} onClick={ev => { ev.preventDefault(); go(p as Page); }}><Emo e={e} /><span>{t}</span></a>)}</div>
                </nav>
                <nav className="sf-about" aria-label={FOOT_H[LANG][0]}>
                    <p className="sf-h"><Emo e="💬" />{FOOT_H[LANG][0]}</p>
                    {FOOT[LANG].map((t, i) => <a key={t} href={['/about/', '/privacy/', '/report/'][i]} hrefLang="ar"><Emo e={['👋', '🛡️', '✉️'][i]} /><span>{t}</span></a>)}
                    <a href={pathOf('parents')} onClick={e => { e.preventDefault(); go('parents'); }}><Emo e="👨‍👩‍👧" /><span>{T('w_par')}</span></a>
                    <a href={pathOf('week')} onClick={e => { e.preventDefault(); go('week'); }}><Emo e="📊" /><span>{T('wk_title')}</span></a>
                </nav>
            </div>
            <div className="sf-bottom">
                <span>© 2026 {T('kicker')} · {T('lic_line')}</span>
                <button type="button" className="sf-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Emo e="🚀" />{T('to_top')}</button>
            </div>
        </footer>
        <nav className="site-nav" aria-label="القائمة">{NAV.map(n => <a key={n.p} href={pathOf(n.p)} className={page === n.p || (n.p === 'library' && LIB.includes(page)) ? 'on' : ''} onClick={e => { e.preventDefault(); go(n.p); }}><Emo e={n.ico} />{n.t}</a>)}</nav>
    </div>;
}
