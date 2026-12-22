'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useApp } from './app-provider';
import {
  IconCart, IconClose, IconMenu, IconArrow, Logo,
} from './icons';
import { LangToggle, PatternToggle, ThemeToggle } from './toggles';
import { CATEGORIES, PRODUCTS } from '@/lib/data';
import { catSignal, cycleSignal } from '@/lib/signal';

function Header() {
  const { t, lang, cartCount } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState('');
  const [suggest, setSuggest] = useState(false);
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  const nav = [
    { href: '/', label: t('nav.shop') },
    { href: '/catalog', label: t('nav.catalog') },
    { href: '/account', label: t('nav.account') },
    { href: '/admin', label: t('nav.admin') },
  ];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const needle = q.trim();
    setSuggest(false);
    setOpen(false);
    router.push(needle ? `/catalog?q=${encodeURIComponent(needle)}` : '/catalog');
  };

  /* quick suggestions under the header search: MPN, name (both languages) and brand */
  const needle = q.trim().toLowerCase();
  const hits = needle
    ? PRODUCTS
        .filter(p => p.status !== 'draft' && (
          p.mpn.toLowerCase().includes(needle) ||
          p.name[0].toLowerCase().includes(needle) ||
          p.name[1].includes(needle) ||
          p.brand.toLowerCase().includes(needle)
        ))
        .slice(0, 6)
    : [];

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b border-rule transition-[background-color,border-color,backdrop-filter] duration-300"
        style={scrolled ? { backgroundColor: 'var(--bg-a88)', viewTransitionName: 'none' } : { viewTransitionName: 'none' }}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-2 px-4 sm:gap-3 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5 text-ink" aria-label="Dala home">
            <span className="text-ink transition-transform duration-500 group-hover:rotate-[-8deg]">
              <Logo size={30} />
            </span>
            <span className="font-display text-[22px] font-bold leading-none tracking-[-0.01em]">
              Dala
            </span>
            <span className="sig-quad mt-0.5 hidden sm:inline-grid" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-[0.16em] text-ink-3 sm:inline">
              {lang === 'fa' ? 'دالا' : 'schematic supply'}
            </span>
          </Link>

          <nav className="ms-4 hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {nav.map(n => (
              <Link
                key={n.href}
                href={n.href}
                className={`relative rounded-(--r-sm) px-3 py-2 text-[14px] font-medium transition-colors ${
                  isActive(n.href) ? 'text-ink' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {n.label}
                <span
                  className={`absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-accent transition-all duration-300 ${
                    isActive(n.href) ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </Link>
            ))}
          </nav>

          <form onSubmit={submit} className="ms-auto hidden min-w-0 flex-1 max-w-[360px] md:block" role="search">
            <label className="relative block">
              <span className="sr-only">{t('nav.search')}</span>
              <input
                type="search"
                value={q}
                onChange={e => { setQ(e.target.value); setSuggest(true); }}
                onFocus={() => setSuggest(true)}
                onBlur={() => window.setTimeout(() => setSuggest(false), 140)}
                placeholder={t('nav.search')}
                autoComplete="off"
                spellCheck={false}
                className="h-10 w-full rounded-(--r-sm) border border-rule bg-surface ps-9 pe-11 text-[14px] text-ink placeholder:text-ink-3 transition-colors focus:border-accent focus:outline-none"
              />
              <svg className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.3-4.3" />
              </svg>
              <button
                type="submit"
                aria-label={t('hero.search_btn')}
                className="absolute end-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-[9px] bg-accent text-accent-ink transition-all before:absolute before:-inset-2 before:content-[''] hover:brightness-110 active:scale-95"
              >
                <IconArrow size={15} className="rtl:-scale-x-100" />
              </button>
              {suggest && q.trim() && (
                <div className="absolute inset-x-0 top-[calc(100%+6px)] z-[55] overflow-hidden rounded-(--r-md) border border-rule-strong bg-surface shadow-[var(--shadow-lift)]">
                  {hits.length > 0 ? (
                    <ul className="max-h-[320px] overflow-y-auto py-1">
                      {hits.map(p => (
                        <li key={p.id}>
                          <Link
                            href={`/product/${p.mpn}/`}
                            onClick={() => { setSuggest(false); setQ(''); }}
                            className="flex items-center justify-between gap-3 px-3 py-2 text-start transition-colors hover:bg-surface-2"
                          >
                            <span className="min-w-0">
                              <span className={`mpn block truncate text-[12.5px] font-medium sig-${catSignal(p.category)}`}>{p.mpn}</span>
                              <span className="block truncate text-[12.5px] text-ink-2">{p.name[lang === 'fa' ? 1 : 0]}</span>
                            </span>
                            <span className="num shrink-0 text-[11px] text-ink-3">{p.package}</span>
                          </Link>
                        </li>
                      ))}
                      <li className="border-t border-rule">
                        <button type="submit" className="flex w-full items-center justify-between px-3 py-2 text-start text-[12.5px] font-medium text-accent hover:bg-surface-2">
                          {lang === 'fa' ? `همه‌ی نتایج برای «${q.trim()}»` : `All results for “${q.trim()}”`}
                          <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
                        </button>
                      </li>
                    </ul>
                  ) : (
                    <button type="submit" className="flex w-full items-center px-3 py-2.5 text-start text-[12.5px] text-ink-2 hover:bg-surface-2">
                      {lang === 'fa' ? 'چیزی پیدا نشد — جست‌وجوی کامل' : 'No match — search the full catalog'}
                    </button>
                  )}
                </div>
              )}
            </label>
          </form>

          <div className="ms-auto flex items-center gap-1.5 md:ms-2">
            <PatternToggle />
            <LangToggle />
            <ThemeToggle />
            <Link
              href="/cart"
              aria-label={t('nav.cart')}
              className="relative grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule bg-surface text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
            >
              <IconCart size={18} />
              {cartCount > 0 && (
                <span className={`absolute -end-1.5 -top-1.5 grid min-w-[18px] place-items-center rounded-full bg-accent px-1 text-[10.5px] font-semibold leading-[18px] text-accent-ink ${lang === 'fa' ? '' : 'num'}`}>
                  {lang === 'fa' ? cartCount.toLocaleString('fa-IR') : cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(v => !v)}
              aria-label={open ? t('nav.close') : t('nav.menu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule bg-surface text-ink-2 transition-colors hover:border-rule-strong hover:text-ink lg:hidden"
            >
              {open ? <IconClose size={18} /> : <IconMenu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile / tablet sheet */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${open ? '' : 'pointer-events-none invisible'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundColor: 'var(--ink-a30)' }}
        />
        <div
          className={`absolute inset-y-0 end-0 flex w-[min(92vw,400px)] flex-col overflow-y-auto border-s border-rule bg-bg transition-[transform,visibility] duration-[420ms] [transition-timing-function:var(--ease-out)] ${
            open ? 'translate-x-0' : lang === 'fa' ? '-translate-x-full rtl:translate-x-full' : 'translate-x-full'
          }`}
          style={{ boxShadow: 'var(--shadow-lift)' }}
        >
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <span className="font-display text-[20px] font-bold">Dala</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule text-ink-2"
              aria-label={t('nav.close')}
            >
              <IconClose size={18} />
            </button>
          </div>

          <form onSubmit={submit} className="px-5 pt-4" role="search">
            <label className="relative block">
              <span className="sr-only">{t('nav.search')}</span>
              <input
                type="search"
                value={q}
                onChange={e => setQ(e.target.value)}
                onSubmit={submit}
                placeholder={t('nav.search')}
                autoComplete="off"
                spellCheck={false}
                className="h-11 w-full rounded-(--r-sm) border border-rule bg-surface ps-9 pe-12 text-[14px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
              />
              <svg className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.3-4.3" />
              </svg>
              <button
                type="submit"
                aria-label={t('hero.search_btn')}
                className="absolute end-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-[10px] bg-accent text-accent-ink before:absolute before:-inset-2 before:content-['']"
              >
                <IconArrow size={16} className="rtl:-scale-x-100" />
              </button>
            </label>
          </form>

          <nav className="mt-2 px-3 py-2" aria-label="Mobile">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-(--r-sm) px-3 py-3 text-[16px] font-medium transition-colors ${
                  isActive(n.href) ? 'bg-surface-2 text-ink' : 'text-ink-2 hover:bg-surface hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="num text-[11px] text-ink-3">0{i + 1}</span>
                  {n.label}
                </span>
                {isActive(n.href)
                  ? <span className={`sig-dot-${cycleSignal(i)} h-1.5 w-1.5 rounded-full`} />
                  : <IconArrow size={16} className="text-ink-3 rtl:-scale-x-100" />}
              </Link>
            ))}
          </nav>

          <div className="mt-1 border-t border-rule px-5 py-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              {t('home.cats_title')}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {CATEGORIES.map(c => (
                <Link
                  key={c.id}
                  href={`/catalog?cat=${c.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-(--r-sm) border border-transparent px-2 py-1.5 text-[13px] text-ink-2 transition-colors hover:border-rule hover:bg-surface hover:text-ink"
                >
                  <span className={`num w-5 text-[10.5px] sig-${catSignal(c.id)}`}>{c.code}</span>
                  <span className="truncate">{c.name[lang === 'fa' ? 1 : 0]}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-rule px-5 py-4 text-[12px] text-ink-3">
            {t('foot.rights')}
          </div>
        </div>
      </div>
    </>
  );
}

function Footer() {
  const { t, lang } = useApp();
  const cols = [
    {
      title: t('foot.shop'),
      links: [
        { href: '/catalog', label: t('nav.catalog') },
        { href: '/catalog?cat=mcu', label: CATEGORIES[0].name[lang === 'fa' ? 1 : 0] },
        { href: '/cart', label: t('nav.cart') },
      ],
    },
    {
      title: t('foot.help'),
      links: [
        { href: '/info/faq', label: t('foot.faq') },
        { href: '/info/shipping', label: t('foot.ship') },
        { href: '/info/returns', label: t('foot.returns') },
        { href: '/info/contact', label: t('foot.contact') },
      ],
    },
    {
      title: t('foot.about'),
      links: [
        { href: '/account', label: t('nav.account') },
        { href: '/admin', label: t('nav.admin') },
        { href: '/info/about', label: t('foot.about') },
      ],
    },
  ];
  return (
    <footer className="mt-20 border-t border-rule">
      <div className="h-[3px] w-full sig-rule" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-ink"><Logo size={28} /></span>
            <span className="font-display text-[21px] font-bold">Dala</span>
            <span className="sig-quad ml-1" aria-hidden="true"><i /><i /><i /><i /></span>
          </div>
          <p className="mt-3 max-w-[30ch] text-[14px] leading-relaxed text-ink-2">{t('foot.tag')}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-(--r-sm) border border-rule px-2.5 py-1.5 text-[12px] text-ink-3">
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-live probe-dot" />
            {t('foot.rights')}
          </p>
        </div>
        {cols.map(col => (
          <div key={col.title}>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{col.title}</p>
            <ul className="space-y-2">
              {col.links.map(l => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-[14px] text-ink-2 transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1.5 px-4 py-4 text-[12px] text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© 2026 Dala · {t('foot.preview')}</span>
          <span className="inline-flex items-center gap-3">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              {(['blue', 'green', 'yellow', 'red'] as const).map(c => (
                <span key={c} className="inline-flex items-center gap-1">
                  <span className={`sig-dot-${c} inline-block h-1.5 w-1.5 rounded-full`} />
                  <span className="text-[10.5px] uppercase tracking-[0.1em]">{c}</span>
                </span>
              ))}
            </span>
            <span className="num">EN / FA · Rev 0.1</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

function Toast() {
  const { toast } = useApp();
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4 transition-all duration-300 ${
        toast ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      {toast && (
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-(--r-md) border border-rule-strong bg-ink px-4 py-2.5 text-[13.5px] font-medium text-bg shadow-[var(--shadow-pop)]">
          <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-live" />
          {toast}
        </div>
      )}
    </div>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  if (isAdmin) {
    /* admin has its own shell with sidebar */
    return (
      <>
        {children}
        <Toast />
      </>
    );
  }
  return (
    <>
      <a href="#main" className="skip-link">{'Skip to content'}</a>
      <Header />
      <main id="main">
        {/* keyed by pathname → remounts on every route change so the enter animation replays */}
        <div key={pathname} className="page-enter">{children}</div>
      </main>
      <Footer />
      <Toast />
    </>
  );
}
