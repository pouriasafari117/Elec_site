'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { IconArrow } from '@/components/icons';

export default function NotFound() {
  const { t } = useApp();
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-[1280px] place-items-center px-4 py-20 text-center">
      <div>
        <p className="num text-[13px] tracking-[0.2em] text-accent">ERR · 404</p>
        <h1 className="mt-3 font-display text-[clamp(34px,6vw,64px)] font-bold leading-none">{t('c.not_found')}</h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-[15px] text-ink-2">{t('c.not_found_sub')}</p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-(--r-sm) bg-accent px-5 py-3 text-[14px] font-semibold text-accent-ink">
          {t('c.go_home')}
          <IconArrow size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    </div>
  );
}
