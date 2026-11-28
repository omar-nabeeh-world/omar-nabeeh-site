// A tiny interpreter for the episode commands: print, variables, for/range, if/elif/else, input, lists.
export type RunResult = { lines: string[]; error: string | null; capped: boolean };

type Val = string | number | boolean | Val[];
type Tok = { t: 'str' | 'num' | 'id' | 'op'; v: string };

const MAX_LINES = 200;
const MAX_STEPS = 20000;

class Stop extends Error {}
class Fail extends Error {}

function norm(src: string): string {
    return src.replace(/[\u201C\u201D\u00AB\u00BB]/g, '"').replace(/[\u2018\u2019]/g, "'").replace(/\u060C/g, ',').replace(/\u00A0/g, ' ');
}

function tokenize(s: string, ln: number): Tok[] {
    const out: Tok[] = [];
    let i = 0;
    while (i < s.length) {
        const c = s[i];
        if (c === ' ' || c === '\t') { i++; continue; }
        if (c === '#') break;
        if (c === '"' || c === "'") {
            let j = i + 1; let buf = '';
            while (j < s.length && s[j] !== c) { buf += s[j]; j++; }
            if (j >= s.length) throw new Fail(`في السطر ${ln}: ناقص علامة التنصيص في آخر الكلمة. لازم الكلمة تبدأ وتنتهي بنفس العلامة.`);
            out.push({ t: 'str', v: buf }); i = j + 1; continue;
        }
        if (/[0-9]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; out.push({ t: 'num', v: s.slice(i, j) }); i = j; continue; }
        if (/[A-Za-z_]/.test(c)) { let j = i; while (j < s.length && /[A-Za-z_0-9]/.test(s[j])) j++; out.push({ t: 'id', v: s.slice(i, j) }); i = j; continue; }
        const two = s.slice(i, i + 2);
        if (['==', '!=', '<=', '>='].includes(two)) { out.push({ t: 'op', v: two }); i += 2; continue; }
        if ('+-*(),=:[].<>'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
        throw new Fail(`في السطر ${ln}: الرمز "${c}" مش بيشتغل هنا.`);
    }
    return out;
}

function show(v: Val): string {
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (Array.isArray(v)) return '[' + v.map(x => (typeof x === 'string' ? `'${x}'` : show(x))).join(', ') + ']';
    return typeof v === 'number' ? String(v) : v;
}

function truthy(v: Val): boolean {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (Array.isArray(v)) return v.length > 0;
    return v.length > 0;
}

export function run(source: string, answers: string[] = []): RunResult {
    const lines: string[] = [];
    let capped = false; let steps = 0; let inputIdx = 0;
    const vars = new Map<string, Val>();
    const raw = norm(source).split('\n');
    const prog: { ind: number; text: string; ln: number }[] = [];
    raw.forEach((l, k) => {
        const expanded = l.replace(/\t/g, '    ');
        if (expanded.trim() === '' || expanded.trim().startsWith('#')) return;
        prog.push({ ind: expanded.length - expanded.trimStart().length, text: expanded.trim(), ln: k + 1 });
    });

    const out = (s: string) => {
        if (lines.length >= MAX_LINES) { capped = true; throw new Stop(); }
        lines.push(s);
    };

    function evalTokens(toks: Tok[], ln: number): Val {
        let p = 0;
        const peek = () => toks[p];
        const take = () => toks[p++];
        const isId = (v: string) => !!peek() && peek().t === 'id' && peek().v === v;
        const isOp = (v: string) => !!peek() && peek().t === 'op' && peek().v === v;
        const orExpr = (): Val => {
            let l = andExpr();
            while (isId('or')) { take(); const r = andExpr(); l = truthy(l) || truthy(r); }
            return l;
        };
        const andExpr = (): Val => {
            let l = notExpr();
            while (isId('and')) { take(); const r = notExpr(); l = truthy(l) && truthy(r); }
            return l;
        };
        const notExpr = (): Val => {
            if (isId('not')) { take(); return !truthy(notExpr()); }
            return cmp();
        };
        const cmp = (): Val => {
            const l = expr();
            const k = peek();
            if (k && k.t === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(k.v)) {
                take(); const r = expr();
                if (k.v === '==') return JSON.stringify(l) === JSON.stringify(r);
                if (k.v === '!=') return JSON.stringify(l) !== JSON.stringify(r);
                const bothNum = typeof l === 'number' && typeof r === 'number';
                const bothStr = typeof l === 'string' && typeof r === 'string';
                if (!bothNum && !bothStr) throw new Fail(`في السطر ${ln}: المقارنة بـ ${k.v} بتشتغل بين رقمين أو بين كلمتين بس. لو واحد منهم جاي من input حوّله بـ int(...).`);
                const a = l as number; const b = r as number;
                return k.v === '<' ? a < b : k.v === '>' ? a > b : k.v === '<=' ? a <= b : a >= b;
            }
            return l;
        };
        const expr = (): Val => {
            let l = term();
            while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
                const op = take().v; const r = term();
                if (op === '+') {
                    if (typeof l === 'number' && typeof r === 'number') l = l + r;
                    else if (typeof l === 'string' && typeof r === 'string') l = l + r;
                    else if (Array.isArray(l) && Array.isArray(r)) l = [...l, ...r];
                    else throw new Fail(`في السطر ${ln}: مش ينفع نجمع كلمة مع رقم. جرّب str(الرقم) عشان يتحول لكلمة.`);
                } else {
                    if (typeof l === 'number' && typeof r === 'number') l = l - r;
                    else throw new Fail(`في السطر ${ln}: الطرح بيشتغل مع الأرقام بس.`);
                }
            }
            return l;
        };
        const term = (): Val => {
            let l = postfix();
            while (peek() && peek().t === 'op' && peek().v === '*') {
                take(); const r = postfix();
                if (typeof l === 'number' && typeof r === 'number') l = l * r;
                else if (typeof l === 'string' && typeof r === 'number') l = r > 0 ? l.repeat(Math.min(r, 500)) : '';
                else if (typeof l === 'number' && typeof r === 'string') l = l > 0 ? r.repeat(Math.min(l, 500)) : '';
                else throw new Fail(`في السطر ${ln}: الضرب مش بيشتغل بين كلمتين.`);
            }
            return l;
        };
        const postfix = (): Val => {
            let v = atom();
            while (isOp('[')) {
                take(); const idx = orExpr(); const c = take();
                if (!c || c.v !== ']') throw new Fail(`في السطر ${ln}: ناقص قوس مربع ] تقفل بيه.`);
                if (typeof idx !== 'number') throw new Fail(`في السطر ${ln}: رقم الخانة لازم يبقى رقم.`);
                if (!Array.isArray(v) && typeof v !== 'string') throw new Fail(`في السطر ${ln}: الأقواس المربعة بتشتغل مع القوايم والكلمات بس.`);
                const n = (v as string | Val[]).length;
                const k = idx < 0 ? n + idx : idx;
                if (k < 0 || k >= n) throw new Fail(`في السطر ${ln}: مفيش خانة رقم ${idx}. القايمة فيها ${n} حاجات، وأول خانة رقمها 0.`);
                v = Array.isArray(v) ? v[k] : v[k];
            }
            return v;
        };
        const atom = (): Val => {
            const k = take();
            if (!k) throw new Fail(`في السطر ${ln}: السطر ناقص حاجة في آخره.`);
            if (k.t === 'str') return k.v;
            if (k.t === 'num') return Number(k.v);
            if (k.t === 'op' && k.v === '-') { const v = atom(); if (typeof v !== 'number') throw new Fail(`في السطر ${ln}: علامة الناقص مع الأرقام بس.`); return -v; }
            if (k.t === 'op' && k.v === '(') { const v = orExpr(); const c = take(); if (!c || c.v !== ')') throw new Fail(`في السطر ${ln}: ناقص قوس تقفل بيه.`); return v; }
            if (k.t === 'op' && k.v === '[') {
                const items: Val[] = [];
                if (isOp(']')) { take(); return items; }
                for (;;) {
                    items.push(orExpr());
                    const c = take();
                    if (c && c.v === ']') break;
                    if (!c || c.v !== ',') throw new Fail(`في السطر ${ln}: في القايمة، افصل بين الحاجات بفاصلة وقفل بـ ].`);
                }
                return items;
            }
            if (k.t === 'id') {
                if (k.v === 'True') return true;
                if (k.v === 'False') return false;
                if (peek() && peek().v === '(') {
                    take();
                    let a: Val | undefined;
                    if (!isOp(')')) a = orExpr();
                    const c = take();
                    if (!c || c.v !== ')') throw new Fail(`في السطر ${ln}: ناقص قوس تقفل بيه.`);
                    if (k.v === 'input') {
                        const prompt = a === undefined ? '' : show(a);
                        if (inputIdx >= answers.length || answers[inputIdx].trim() === '') throw new Fail(`في السطر ${ln}: الروبوت مستني جوابك. اكتب جواب في خانة "جوابك على input" وشغّل تاني.`);
                        const ans = answers[inputIdx++];
                        out(prompt + ans);
                        return ans;
                    }
                    if (a === undefined) throw new Fail(`في السطر ${ln}: ${k.v} محتاج حاجة جوه القوسين.`);
                    if (k.v === 'str') return show(a);
                    if (k.v === 'len') { if (typeof a !== 'string' && !Array.isArray(a)) throw new Fail(`في السطر ${ln}: len بتشتغل مع الكلمات والقوايم.`); return a.length; }
                    if (k.v === 'int') {
                        if (Array.isArray(a) || (typeof a === 'string' && a.trim() === '')) throw new Fail(`في السطر ${ln}: مش قادر أحوّل ده لرقم.`);
                        const n = Math.trunc(Number(typeof a === 'boolean' ? (a ? 1 : 0) : a)); if (Number.isNaN(n)) throw new Fail(`في السطر ${ln}: مش قادر أحوّل "${show(a)}" لرقم.`); return n;
                    }
                    throw new Fail(`في السطر ${ln}: الأمر ${k.v} لسه مش موجود عند الروبوت.`);
                }
                if (!vars.has(k.v)) throw new Fail(`في السطر ${ln}: الصندوق "${k.v}" فاضي. لازم تحط فيه حاجة الأول، زي ${k.v} = "..." .`);
                return vars.get(k.v) as Val;
            }
            throw new Fail(`في السطر ${ln}: الروبوت مش فاهم "${k.v}" هنا.`);
        };
        const v = orExpr();
        if (p < toks.length) {
            if (toks[p].v === '=') throw new Fail(`في السطر ${ln}: للمقارنة استخدم == (علامتين). علامة = واحدة بتحط حاجة في صندوق.`);
            throw new Fail(`في السطر ${ln}: فيه حاجة زيادة بعد "${toks[p].v}". لو عايز تكتب أكتر من حاجة في print، افصل بينهم بفاصلة.`);
        }
        return v;
    }

    function splitArgs(toks: Tok[]): Tok[][] {
        const parts: Tok[][] = [[]]; let depth = 0;
        for (const t of toks) {
            if (t.t === 'op' && (t.v === '(' || t.v === '[')) depth++;
            if (t.t === 'op' && (t.v === ')' || t.v === ']')) depth--;
            if (t.v === ',' && t.t === 'op' && depth === 0) parts.push([]); else parts[parts.length - 1].push(t);
        }
        return parts;
    }

    function bodyEnd(start: number, indent: number, ln: number): { start: number; indent: number; end: number } {
        if (start >= prog.length || prog[start].ind <= indent) throw new Fail(`في السطر ${ln}: بعد النقطتين لازم سطر تحته بمسافة، زي أربع مسافات قبل print.`);
        const bi = prog[start].ind;
        let end = start;
        while (end < prog.length && prog[end].ind >= bi) end++;
        return { start, indent: bi, end };
    }

    function block(start: number, indent: number): number {
        let i = start;
        while (i < prog.length && prog[i].ind >= indent) {
            if (prog[i].ind > indent) throw new Fail(`في السطر ${prog[i].ln}: المسافة هنا زيادة عن اللازم.`);
            if (++steps > MAX_STEPS) throw new Stop();
            const { text, ln } = prog[i];
            const toks = tokenize(text, ln);
            const first = toks[0] && toks[0].t === 'id' ? toks[0].v : '';
            const last = toks[toks.length - 1];
            if (first === 'elif' || first === 'else') throw new Fail(`في السطر ${ln}: ${first} لازم يجي بعد if بنفس المسافة.`);
            if (first === 'if') {
                let done = false;
                let cur = i;
                for (;;) {
                    const t = tokenize(prog[cur].text, prog[cur].ln);
                    const kw = t[0].v;
                    const l2 = prog[cur].ln;
                    if (!t[t.length - 1] || t[t.length - 1].v !== ':') throw new Fail(`في السطر ${l2}: ناقص النقطتين : في آخر سطر ${kw}.`);
                    let cond = true;
                    if (kw !== 'else') {
                        if (t.length < 3) throw new Fail(`في السطر ${l2}: بعد ${kw} لازم شرط، زي ${kw} score >= 5:`);
                        cond = truthy(evalTokens(t.slice(1, -1), l2));
                    } else if (t.length !== 2) throw new Fail(`في السطر ${l2}: else لوحدها ومعاها النقطتين: else:`);
                    const b = bodyEnd(cur + 1, indent, l2);
                    if (!done && cond) { done = true; block(b.start, b.indent); }
                    cur = b.end;
                    if (kw === 'else') break;
                    if (cur < prog.length && prog[cur].ind === indent) {
                        const nt = tokenize(prog[cur].text, prog[cur].ln);
                        if (nt[0] && nt[0].t === 'id' && (nt[0].v === 'elif' || nt[0].v === 'else')) continue;
                    }
                    break;
                }
                i = cur; continue;
            }
            if (first === 'for') {
                if (!last || last.v !== ':') throw new Fail(`في السطر ${ln}: ناقص النقطتين : في آخر سطر for.`);
                if (toks.length < 5 || toks[1].t !== 'id' || toks[2].v !== 'in') throw new Fail(`في السطر ${ln}: شكل for هنا: for i in range(5):`);
                const name = toks[1].v;
                const mid = toks.slice(3, -1);
                let seq: Val[];
                if (mid[0].t === 'id' && mid[0].v === 'range' && mid[1] && mid[1].v === '(' && mid[mid.length - 1].v === ')') {
                    const args = splitArgs(mid.slice(2, -1)).map(a => evalTokens(a, ln));
                    if (args.length < 1 || args.length > 3 || args.some(a => typeof a !== 'number')) throw new Fail(`في السطر ${ln}: جوه range لازم أرقام، زي range(5).`);
                    const nums = args as number[];
                    const [a, b, st] = nums.length === 1 ? [0, nums[0], 1] : [nums[0], nums[1], nums[2] ?? 1];
                    if (st === 0) throw new Fail(`في السطر ${ln}: الخطوة مينفعش تبقى صفر.`);
                    seq = [];
                    for (let x = a; st > 0 ? x < b : x > b; x += st) { seq.push(x); if (seq.length > MAX_STEPS) throw new Stop(); }
                } else {
                    const v = evalTokens(mid, ln);
                    if (Array.isArray(v)) seq = [...v]; else if (typeof v === 'string') seq = v.split(''); else throw new Fail(`في السطر ${ln}: بعد in لازم قايمة أو range(...).`);
                }
                const b = bodyEnd(i + 1, indent, ln);
                for (const x of seq) {
                    vars.set(name, x);
                    block(b.start, b.indent);
                    if (++steps > MAX_STEPS) throw new Stop();
                }
                i = b.end; continue;
            }
            if (first === 'print') {
                if (!toks[1] || toks[1].v !== '(' || toks[toks.length - 1].v !== ')') throw new Fail(`في السطر ${ln}: print لازم يتكتب كده: print("كلمة") بالأقواس.`);
                const inner = toks.slice(2, -1);
                const vals = inner.length === 0 ? [] : splitArgs(inner).map(a => evalTokens(a, ln));
                out(vals.map(show).join(' '));
                i++; continue;
            }
            if (toks.length >= 5 && first && toks[1].v === '.' && toks[2].v === 'append' && toks[3].v === '(' && last.v === ')') {
                const target = vars.get(first);
                if (!Array.isArray(target)) throw new Fail(`في السطر ${ln}: append بتشتغل مع القوايم بس، و "${first}" مش قايمة.`);
                target.push(evalTokens(toks.slice(4, -1), ln));
                i++; continue;
            }
            if (toks.length >= 3 && toks[0].t === 'id' && toks[1].t === 'op' && toks[1].v === '=') {
                vars.set(toks[0].v, evalTokens(toks.slice(2), ln));
                i++; continue;
            }
            throw new Fail(`في السطر ${ln}: الروبوت مش فاهم السطر ده. لازم يبدأ بـ print أو اسم صندوق وعلامة = أو for أو if.`);
        }
        return i;
    }

    try {
        if (prog.length && prog[0].ind > 0) throw new Fail(`في السطر ${prog[0].ln}: السطر ده فيه مسافة في أوله. شيلها.`);
        let i = 0;
        while (i < prog.length) i = block(i, 0);
        return { lines, error: null, capped };
    } catch (e) {
        if (e instanceof Stop) return { lines, error: null, capped: true };
        if (e instanceof Fail) return { lines, error: e.message, capped };
        return { lines, error: 'حصلت مشكلة غير متوقعة في المشغّل.', capped };
    }
}
