export type Save = { stories: Record<string, number>; puzzles: number; memory: number; visited: string[]; maker: Record<string, number>; learn?: Record<string, number>; lastPlace?: string };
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
