'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DEFAULT_LANG, makeT, type Lang } from '@/lib/i18n';
import { PRODUCTS, type Product } from '@/lib/data';

type Theme = 'light' | 'dark';
export type PaperPattern = 'grid' | 'traces' | 'wave';
export const PATTERNS: PaperPattern[] = ['traces', 'grid', 'wave'];

interface CartLine { mpn: string; qty: number }

interface AppCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  pattern: PaperPattern;
  setPattern: (p: PaperPattern) => void;
  cart: CartLine[];
  addToCart: (mpn: string, qty: number) => void;
  setQty: (mpn: string, qty: number) => void;
  removeFromCart: (mpn: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartLines: { product: Product; qty: number }[];
  cartSubtotal: number;
  hydrated: boolean;
  toast: string | null;
  toastWith: (msg: string) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function useApp(): AppCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside <AppProvider>');
  return v;
}

function readStore<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);
  const [theme, setTheme] = useState<Theme>('light');
  const [pattern, setPatternState] = useState<PaperPattern>('traces');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  /* restore prefs then sync <html> */
  useEffect(() => {
    const savedLang = readStore<Lang | null>('dala:lang', null);
    const savedTheme = readStore<Theme | null>('dala:theme', null);
    const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const nextLang: Lang = savedLang === 'fa' || savedLang === 'en' ? savedLang : DEFAULT_LANG;
    const nextTheme: Theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : (sysDark ? 'dark' : 'light');
    const savedCart = readStore<CartLine[]>('dala:cart', []);
    const savedPat = readStore<PaperPattern | null>('dala:pattern', null);
    setLangState(nextLang);
    setTheme(nextTheme);
    if (savedPat === 'grid' || savedPat === 'traces' || savedPat === 'wave') setPatternState(savedPat);
    setCart(Array.isArray(savedCart) ? savedCart : []);
    setHydrated(true);
  }, []);

  /* apply to <html> */
  useEffect(() => {
    if (!hydrated) return;
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === 'fa' ? 'rtl' : 'ltr';
    el.dataset.theme = theme;
    el.classList.toggle('dark', theme === 'dark');
    el.classList.toggle('light', theme === 'light');
    try {
      window.localStorage.setItem('dala:lang', JSON.stringify(lang));
      window.localStorage.setItem('dala:theme', JSON.stringify(theme));
    } catch { /* ignore */ }
    /* particles redraw after the old view-transition snapshot fades */
    window.dispatchEvent(new CustomEvent('dala:theme', { detail: theme }));
  }, [lang, theme, hydrated]);

  /* paper pattern → attribute on <html>; CSS picks the matching --pat tile */
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.pattern = pattern;
    try { window.localStorage.setItem('dala:pattern', JSON.stringify(pattern)); } catch { /* ignore */ }
  }, [pattern, hydrated]);

  const setPattern = useCallback((p: PaperPattern) => setPatternState(p), []);

  useEffect(() => {
    if (!hydrated) return;
    try { window.localStorage.setItem('dala:cart', JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart, hydrated]);

  /* Theme switch — cheap by design:
     · View Transitions API does a single GPU-only clip-path circle from the toggle.
       The old page stays as a still image and the new page is revealed on top (no
       per-element CSS transitions, so 1000+ nodes don't repaint mid-animation).
     · Browsers without View Transitions get a small full-screen cross-fade veil.
     · prefers-reduced-motion → instant. */
  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const x = origin?.x ?? window.innerWidth - 40;
    const y = origin?.y ?? 32;
    const fire = (detail: 'start' | 'end') =>
      window.dispatchEvent(new CustomEvent('dala:viz-transition', { detail }));

    const apply = () => {
      setTheme(next);
      root.dataset.theme = next;
      root.classList.toggle('dark', next === 'dark');
      root.classList.toggle('light', next === 'light');
      try { window.localStorage.setItem('dala:theme', JSON.stringify(next)); } catch { /* ignore */ }
      window.dispatchEvent(new CustomEvent('dala:theme', { detail: next }));
    };

    if (reduce) { apply(); return; }

    type VT = { finished: Promise<void> };
    const vt = (document as unknown as { startViewTransition?: (cb: () => void) => VT }).startViewTransition;

    if (typeof vt !== 'function') {
      /* Fallback (no View Transitions): one composited veil fades to the page colour,
         the theme swaps while fully covered, then the veil fades away. No per-node repaints. */
      const veil = document.createElement('div');
      veil.className = 'theme-veil';
      root.appendChild(veil);
      void veil.offsetWidth; /* commit opacity:0 so the fade-in transitions */
      fire('start');
      veil.classList.add('is-in');
      window.setTimeout(() => {
        apply();
        veil.classList.remove('is-in');
        veil.classList.add('is-out');
      }, 150);
      window.setTimeout(() => { veil.remove(); fire('end'); }, 430);
      return;
    }

    /* View Transitions: the old page stays a still snapshot and the new theme is revealed by a
       single GPU clip-path circle from the toggle. Particles freeze for the duration, and
       per-node colour transitions are disabled so the "new" snapshot is already final. */
    const styleId = 'dala-vt-style';
    let st = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!st) {
      st = document.createElement('style');
      st.id = styleId;
      document.head.appendChild(st);
    }
    st.textContent = `
      ::view-transition-old(root) { animation: none; }
      ::view-transition-new(root) { animation: dala-vt-reveal 480ms cubic-bezier(.22,1,.36,1) both; }
    `;
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 24}px`);
    root.classList.add('theme-vt');

    fire('start');
    const transition = vt.call(document, apply);
    transition.finished.finally(() => {
      root.classList.remove('theme-vt');
      root.style.removeProperty('--vt-x');
      root.style.removeProperty('--vt-y');
      root.style.removeProperty('--vt-r');
      fire('end');
    });
  }, [theme]);

  const t = useMemo(() => makeT(lang), [lang]);

  const toastWith = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = useCallback((mpn: string, qty: number) => {
    setCart(prev => {
      const found = prev.find(l => l.mpn === mpn);
      if (found) return prev.map(l => l.mpn === mpn ? { ...l, qty: l.qty + qty } : l);
      return [...prev, { mpn, qty }];
    });
  }, []);

  const setQty = useCallback((mpn: string, qty: number) => {
    setCart(prev => prev.map(l => l.mpn === mpn ? { ...l, qty: Math.max(1, qty) } : l));
  }, []);

  const removeFromCart = useCallback((mpn: string) => {
    setCart(prev => prev.filter(l => l.mpn !== mpn));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartLines = useMemo(
    () =>
      cart
        .map(l => ({ product: PRODUCTS.find(p => p.mpn === l.mpn), qty: l.qty }))
        .filter((x): x is { product: Product; qty: number } => Boolean(x.product)),
    [cart]
  );
  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cartLines.reduce((s, l) => s + l.product.price * l.qty, 0),
    [cartLines]
  );

  /* toast timer cleanup */
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

  /* close toast on route change */
  useEffect(() => { setToast(null); }, [pathname]);

  const value: AppCtx = {
    lang, setLang: setLangState, t,
    theme, toggleTheme,
    pattern, setPattern,
    cart, addToCart, setQty, removeFromCart, clearCart, cartCount, cartLines, cartSubtotal,
    hydrated, toast, toastWith,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
