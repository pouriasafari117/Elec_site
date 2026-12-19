'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from './app-provider';
import { IconArrow, IconBox, IconCog, IconDash, IconLayers, IconPin, IconUser, Logo } from './icons';
import { cycleSignal, onSignal } from '@/lib/signal';

export interface PanelNavItem { href: string; label: string; icon: React.ReactNode; num: string; badge?: number }

export function PanelShell({
  kind, nav, title, subtitle, children, headerRight,
}: {
  kind: 'account' | 'admin';
  nav: PanelNavItem[];
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  headerRight?: React.ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useApp();

  const isActive = (href: string) =>
    pathname === href || (href !== '/account' && href !== '/admin' && pathname.startsWith(href));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[230px_1fr] lg:items-start">
        {/* sidebar */}
        <aside className="min-w-0 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2 lg:block">
            <div className="flex items-center gap-2.5 lg:px-1">
              <span className={`sig-plate grid h-9 w-9 place-items-center rounded-(--r-sm) ${kind === 'admin' ? 'sig-plate-blue' : 'sig-plate-green'}`}>
                {kind === 'admin' ? <IconBox size={18} /> : <IconUser size={18} />}
              </span>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {kind === 'admin' ? t('adm.title') : t('acc.title')}
                </p>
                <p className="font-display text-[17px] font-bold leading-none text-ink">
                  {kind === 'admin' ? 'Dala · ops' : 'Sara Ahmadi'}
                </p>
              </div>
            </div>
          </div>

          <nav className="mt-4 flex w-full min-w-0 max-w-full gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" aria-label={kind === 'admin' ? t('adm.title') : t('acc.title')}>
            {nav.map((it, i) => {
              const on = isActive(it.href);
              const sig = cycleSignal(i);
              return (
                <Link key={it.href} href={it.href}
                  className={`group relative flex shrink-0 items-center gap-2.5 rounded-(--r-sm) px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                    on ? `sig-plate sig-plate-${sig} font-semibold` : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                  }`}>
                  <span className={`num text-[10.5px] ${on ? '' : `sig-${sig}`}`}>{it.num}</span>
                  <span className={on ? '' : 'text-ink-3 group-hover:text-ink-2'}>{it.icon}</span>
                  <span className="whitespace-nowrap">{it.label}</span>
                  {typeof it.badge === 'number' && it.badge > 0 && (
                    <span className={`num ms-auto grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold sig-dot-${sig}`}
                      style={{ color: onSignal(sig) }}>{it.badge}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 hidden border-t border-rule pt-4 lg:block">
            <Link href="/" className="flex items-center gap-2 px-3 py-2 text-[12.5px] text-ink-3 transition-colors hover:text-ink">
              <IconArrow size={14} className="rtl:-scale-x-100 rotate-180" />
              {t('adm.view_shop')}
            </Link>
          </div>
        </aside>

        {/* content */}
        <div className="min-w-0">
          <header className="flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-5">
            <div>
              <h1 className="font-display text-[clamp(26px,3.4vw,38px)] font-bold leading-none tracking-[-0.015em] text-ink">{title}</h1>
              {subtitle && <p className="mt-2 max-w-[60ch] text-[14px] text-ink-2">{subtitle}</p>}
            </div>
            {headerRight}
          </header>
          <div className="pt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function panelNav(kind: 'account' | 'admin', t: (k: string) => string): PanelNavItem[] {
  if (kind === 'admin') {
    return [
      { href: '/admin', label: t('adm.dashboard'), icon: <IconDash size={17} />, num: '01' },
      { href: '/admin/products', label: t('adm.products'), icon: <IconLayers size={17} />, num: '02' },
      { href: '/admin/inventory', label: t('adm.inventory'), icon: <IconBox size={17} />, num: '03' },
      { href: '/admin/orders', label: t('adm.orders'), icon: <IconCog size={17} />, num: '04', badge: 3 },
      { href: '/admin/settings', label: t('adm.settings'), icon: <IconCog size={17} />, num: '05' },
    ];
  }
  return [
    { href: '/account', label: t('acc.overview'), icon: <IconDash size={17} />, num: '01' },
    { href: '/account/orders', label: t('acc.orders'), icon: <IconBox size={17} />, num: '02' },
    { href: '/account/addresses', label: t('acc.addresses'), icon: <IconPin size={17} />, num: '03' },
    { href: '/account/settings', label: t('acc.settings'), icon: <IconCog size={17} />, num: '04' },
  ];
}
