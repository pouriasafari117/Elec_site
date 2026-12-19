'use client';

import { useApp } from './app-provider';
import { IconGlobe, IconMoon, IconSun } from './icons';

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
      className="flex h-9 items-center gap-1.5 rounded-(--r-sm) border border-rule bg-surface px-2.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
    >
      <IconGlobe size={15} />
      <span className={lang === 'en' ? 'text-ink' : 'text-ink-3'}>EN</span>
      <span className="text-rule-strong">/</span>
      <span className={lang === 'fa' ? 'text-ink' : 'text-ink-3'}>فا</span>
    </button>
  );
}
