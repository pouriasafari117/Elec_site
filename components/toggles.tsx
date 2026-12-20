'use client';

import { useEffect, useRef, useState } from 'react';
import { PATTERNS, useApp, type PaperPattern } from './app-provider';
import { IconCheck, IconGlobe, IconMoon, IconSun } from './icons';

export function ThemeToggle() {
  const { theme, toggleTheme, t } = useApp();
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={t('c.theme')}
      title={t('c.theme')}
      className="group relative grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule bg-surface text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
    >
      <span className="sr-only">{t('c.theme')}</span>
      <span className="relative block h-[18px] w-[18px]">
        <IconSun
          size={18}
          className={`sig-yellow absolute inset-0 transition-all duration-500 [transition-timing-function:var(--ease-spring)] ${theme === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}
        />
        <IconMoon
          size={18}
          className={`sig-blue absolute inset-0 transition-all duration-500 [transition-timing-function:var(--ease-spring)] ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'}`}
        />
      </span>
    </button>
  );
}

export function LangToggle() {
  const { lang, setLang, t } = useApp();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
      aria-label={t('c.lang')}
      className="flex h-9 w-9 items-center justify-center gap-1.5 rounded-(--r-sm) border border-rule bg-surface px-2.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink sm:w-auto"
    >
      <IconGlobe size={15} />
      <span className={`hidden sm:inline ${lang === 'en' ? 'text-ink' : 'text-ink-3'}`}>EN</span>
      <span className="hidden text-rule-strong sm:inline">/</span>
      <span className={`hidden sm:inline ${lang === 'fa' ? 'text-ink' : 'text-ink-3'}`}>فا</span>
    </button>
  );
}

/* Pattern switch (rev 8): one button in the header bar cycles / picks between the
   three paper patterns. Shows three little swatch tiles, the active one ringed. */
const PAT_ICON: Record<PaperPattern, React.ReactNode> = {
  traces: (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 9h8l4 4h6l4-4" />
      <path d="M9 24V15l5-5h10" stroke="var(--green)" />
      <circle cx="22" cy="18" r="2.4" stroke="var(--blue)" />
      <circle cx="9" cy="9" r="2.4" />
    </svg>
  ),
  grid: (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M0 8.7h26M0 17.3h26M8.7 0v26M17.3 0v26" opacity=".45" />
      <path d="M13 9v8M9 13h8" stroke="var(--blue)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="5" cy="5" r="1.3" fill="var(--blue)" stroke="none" />
      <circle cx="21" cy="5" r="1.3" fill="var(--green)" stroke="none" />
      <circle cx="21" cy="21" r="1.3" fill="var(--yellow)" stroke="none" />
      <circle cx="5" cy="21" r="1.3" fill="var(--red)" stroke="none" />
    </svg>
  ),
  wave: (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M0 9h26M0 17h26" stroke="currentColor" strokeOpacity=".3" strokeWidth="1" />
      <path d="M1 13c3-6 6-6 9 0s6 6 9 0 4-4 6-2" stroke="var(--blue)" />
      <path d="M1 18c3-5 6-5 9 0s6 5 9 0 4-3 6-2" stroke="var(--green)" />
    </svg>
  ),
};

export function PatternToggle() {
  const { pattern, setPattern, t, lang } = useApp();
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('mousedown', onDown); window.removeEventListener('keydown', onKey); };
  }, [open]);

  const cycle = () => setPattern(PATTERNS[(PATTERNS.indexOf(pattern) + 1) % PATTERNS.length]);

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        onDoubleClick={cycle}
        aria-label={`${t('pat.label')}: ${t(`pat.${pattern}`)}`}
        aria-haspopup="menu"
        aria-expanded={open}
        title={t('pat.hint')}
        className="group grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule bg-surface text-ink-2 transition-colors hover:border-rule-strong hover:text-ink sm:flex sm:w-auto sm:gap-1 sm:px-2"
      >
        <span className="text-ink">{PAT_ICON[pattern]}</span>
        <span className="hidden text-[11.5px] font-medium 2xl:inline">{t(`pat.${pattern}`)}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={`hidden transition-transform duration-200 sm:block ${open ? 'rotate-180' : ''}`} aria-hidden="true">
          <path d="M2 3.5L5 6.5L8 3.5" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t('pat.label')}
          className="absolute end-0 top-[calc(100%+8px)] z-[70] w-[248px] overflow-hidden rounded-(--r-md) border border-rule-strong bg-surface p-1.5 shadow-[var(--shadow-lift)]" 
        >
          <p className="px-2 pb-1.5 pt-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('pat.label')}</p>
          {PATTERNS.map((p, i) => {
            const on = p === pattern;
            return (
              <button
                key={p}
                type="button"
                role="menuitemradio"
                aria-checked={on}
                onClick={() => { setPattern(p); setOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-(--r-sm) px-2 py-2 text-start transition-colors ${
                  on ? `sig-plate sig-plate-${['blue', 'green', 'yellow'][i]}` : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                }`}
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-(--r-xs) border ${on ? 'border-current bg-surface' : 'border-rule bg-surface-2'}`}>
                  {PAT_ICON[p]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-ink">{t(`pat.${p}`)}</span>
                  <span className="block truncate text-[10.5px] text-ink-3">
                    {p === 'traces'
                      ? (lang === 'fa' ? 'مسیرهای مسی و پدها' : 'Routed copper, pads & vias')
                      : p === 'grid'
                        ? (lang === 'fa' ? 'گرید مهندسی + نشان‌ها' : 'EDA grid + registration marks')
                        : (lang === 'fa' ? 'دو موج روی صفحه‌ی اسکوپ' : 'Two waves on a scope graticule')}
                  </span>
                </span>
                {on && <IconCheck size={15} className="shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
