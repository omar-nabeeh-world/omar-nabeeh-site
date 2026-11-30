export type Save = { stories: Record<string, number>; puzzles: number; memory: number; play?: Record<string, number>; visited: string[]; maker: Record<string, number>; learn?: Record<string, number>; lastPlace?: string; daily?: { last?: string; got?: string[] }; age?: string; when?: Record<string, number>; homeDone?: Record<string, number>; kid?: string };
const KEY = 'omar-site.v1';
const empty = (): Save => ({ stories: {}, puzzles: 0, memory: 0, visited: [], maker: {} });
export function load(): Save {
    try { const s = localStorage.getItem(KEY); return s ? { ...empty(), ...JSON.parse(s) } : empty(); } catch { return empty(); }
}
export function save(p: Partial<Save>): Save {
    const n = { ...load(), ...p };
    try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* optional */ }
    return n;
}
export function gameStars(): number[] {
    try { const s = JSON.parse(localStorage.getItem('omar-journey.v1') || 'null'); return Array.isArray(s?.stars) ? s.stars : []; } catch { return []; }
}
export function resetAll() { try { localStorage.removeItem(KEY); localStorage.removeItem('omar-journey.v1'); localStorage.removeItem('omar-passport'); } catch { /* */ } }

// ملصق المفاجأة اليومي: أول درس صح في اليوم بيدي ملصق من المجموعة دي
export const DAILY = ['🦊', '🐼', '🦁', '🐯', '🐨', '🐸', '🐵', '🦄', '🐙', '🦋', '🐢', '🦉', '🐧', '🦒', '🐘', '🦓', '🐬', '🦜', '🐝', '🐞', '🦔', '🦩', '🐳', '🦕', '🐲', '🌈', '🚀', '🪐', '🍉', '🌻'];
const day = (d: Date) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
export const today = () => day(new Date());
export function dailyState() { const d = load().daily || {}; return { got: d.got || [], today: d.last === today() }; }
export function claimDaily(): string | null {
    const d = load().daily || {}; const t = today(); if (d.last === t) return null;
    const got = d.got || []; const left = DAILY.filter(e => !got.includes(e));
    const h = [...t].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const pick = left.length ? left[h % left.length] : DAILY[h % DAILY.length];
    save({ daily: { last: t, got: got.includes(pick) ? got : [...got, pick] } });
    return pick;
}

export const WEEK = 7 * 24 * 3600 * 1000;
export function toggleHome(id: string): boolean { const h = { ...(load().homeDone || {}) }; if (h[id]) delete h[id]; else h[id] = Date.now(); save({ homeDone: h }); return !!h[id]; }

export type Age = '6-8' | '9-12' | 'teens';
export const AGE: Age = (() => { const a = load().age; return a === '6-8' || a === 'teens' ? a : '9-12'; })();
export function setAge(a: Age) { save({ age: a }); try { location.reload(); } catch { /* optional */ } }
