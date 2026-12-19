'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/components/app-provider';
import { IconArrow, Logo } from '@/components/icons';
import { LangToggle, ThemeToggle } from '@/components/toggles';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { t, lang } = useApp();
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-50 border-b border-rule bg-bg" style={{ backgroundColor: 'var(--bg-a88)', backdropFilter: 'blur(10px)' }}>
        <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-ink" aria-label="Dala home">
            <span className="text-ink"><Logo size={28} /></span>
            <span className="font-display text-[20px] font-bold leading-none">Dala</span>
            <span className="sig-quad mt-0.5" aria-hidden="true"><i /><i /><i /><i /></span>
          </Link>
          <span className="hidden h-5 w-px bg-rule sm:block" />
          <span className="hidden items-center gap-2 sm:flex">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-3">{t('adm.title')}</span>
            <span className="rounded-(--r-xs) border border-rule px-1.5 py-0.5 text-[10px] font-medium text-ink-3">{lang === 'fa' ? 'عملیات' : 'ops'}</span>
          </span>

          <div className="ms-auto flex items-center gap-1.5">
            <span className="me-1 hidden items-center gap-2 rounded-(--r-sm) border border-rule bg-surface px-2.5 py-1.5 text-[11.5px] text-ink-3 xl:inline-flex">
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-live probe-dot" />
              {t('adm.demo_banner')}
            </span>
            <LangToggle />
            <ThemeToggle />
            <Link href="/" className="sig-plate sig-plate-blue inline-flex h-9 items-center gap-1.5 rounded-(--r-sm) px-3 text-[12.5px] font-semibold">
              {t('adm.view_shop')}
              <IconArrow size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </header>
      <div key={pathname} className="page-enter">{children}</div>
    </div>
  );
}
