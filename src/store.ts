export type Save = { stories: Record<string, number>; puzzles: number; memory: number; visited: string[]; maker: Record<string, number>; learn?: Record<string, number>; lastPlace?: string; daily?: { last?: string; streak?: number; got?: string[] } };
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
export function resetAll() { try { localStorage.removeItem(KEY); localStorage.removeItem('omar-journey.v1'); } catch { /* */ } }

// ملصق المفاجأة اليومي: أول درس صح في اليوم بيدي ملصق من المجموعة دي
export const DAILY = ['🦊', '🐼', '🦁', '🐯', '🐨', '🐸', '🐵', '🦄', '🐙', '🦋', '🐢', '🦉', '🐧', '🦒', '🐘', '🦓', '🐬', '🦜', '🐝', '🐞', '🦔', '🦩', '🐳', '🦕', '🐲', '🌈', '🚀', '🪐', '🍉', '🌻'];
const day = (d: Date) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
export const today = () => day(new Date());
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return day(d); };
export function dailyState() { const d = load().daily || {}; const streak = d.last === today() || d.last === yesterday() ? d.streak || 0 : 0; return { got: d.got || [], today: d.last === today(), streak }; }
export function claimDaily(): string | null {
    const d = load().daily || {}; const t = today(); if (d.last === t) return null;
    const got = d.got || []; const left = DAILY.filter(e => !got.includes(e));
    const h = [...t].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const pick = left.length ? left[h % left.length] : DAILY[h % DAILY.length];
    save({ daily: { last: t, streak: d.last === yesterday() ? (d.streak || 0) + 1 : 1, got: got.includes(pick) ? got : [...got, pick] } });
    return pick;
}
