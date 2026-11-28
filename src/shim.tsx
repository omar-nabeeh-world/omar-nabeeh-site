import React, { useState, useCallback } from 'react';
export function FileCard({ lang, dir, children }: any) { return <main lang={lang} dir={dir} className="shim-card">{children}</main>; }
export function TextLink({ href, children }: any) { return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>; }
export function useLocalState<T>(key: string, init: T): [T, (v: T) => void, { ready: boolean }] {
  const [v, setV] = useState<T>(() => { try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; } });
  const set = useCallback((n: T) => { setV(n); try { localStorage.setItem(key, JSON.stringify(n)); } catch {} }, [key]);
  return [v, set, { ready: true }];
}
