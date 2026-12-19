'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DEFAULT_LANG, makeT, type Lang } from '@/lib/i18n';
import { PRODUCTS, type Product } from '@/lib/data';

type Theme = 'light' | 'dark';

interface CartLine { mpn: string; qty: number }

interface AppCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: string) => string;
  theme: Theme;
  toggleTheme: (origin?: { x: number; y: number }) => void;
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
    setLangState(nextLang);
    setTheme(nextTheme);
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

  useEffect(() => {
    if (!hydrated) return;
    try { window.localStorage.setItem('dala:cart', JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart, hydrated]);

  /* theme transition: View Transitions API circular reveal from the click point */
  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    type VT = { finished: Promise<void> };
    const vt = (document as unknown as { startViewTransition?: (cb: () => void) => VT }).startViewTransition;
    if (typeof vt === 'function' && !reduce) {
      const x = origin?.x ?? window.innerWidth - 48;
      const y = origin?.y ?? 24;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const styleId = 'dala-vt-style';
      let s = document.getElementById(styleId) as HTMLStyleElement | null;
      if (!s) {
        s = document.createElement('style');
        s.id = styleId;
        document.head.appendChild(s);
      }
      s.textContent = `
        ::view-transition-old(root) { animation: none; z-index: 1; }
        ::view-transition-new(root) { z-index: 2; animation: dala-reveal 640ms cubic-bezier(.22,1,.36,1) both; }
        @keyframes dala-reveal {
          from { clip-path: circle(0px at ${x}px ${y}px); }
          to   { clip-path: circle(${r}px at ${x}px ${y}px); }
        }
      `;
      const transition = vt.call(document, () => setTheme(next));
      transition.finished.finally(() => {
        window.dispatchEvent(new CustomEvent('dala:theme', { detail: next }));
      });
      return;
    }
    /* fallback: coordinated colour cross-fade */
    document.documentElement.classList.add('theme-fade');
    setTheme(next);
    window.setTimeout(() => document.documentElement.classList.remove('theme-fade'), 480);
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
    cart, addToCart, setQty, removeFromCart, clearCart, cartCount, cartLines, cartSubtotal,
    hydrated, toast, toastWith,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
