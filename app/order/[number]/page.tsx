'use client';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useApp } from '@/components/app-provider';
import { IconArrow, IconCheck, IconTruck } from '@/components/icons';
import { Kicker } from '@/components/ui';
import { StatusPill } from '@/components/ui';

function OrderInner() {
  const params = useParams<{ number: string }>();
  const sp = useSearchParams();
  const paid = sp.get('paid') === '1';
  const { t, lang } = useApp();
  const number = decodeURIComponent(params.number ?? '');

  return (
    <div className="mx-auto max-w-[860px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-(--r-xl) border border-rule bg-schematic p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-(--r-md)" style={{ backgroundColor: 'var(--ok)', color: 'var(--on-color)' }}>
              <IconCheck size={24} />
            </span>
            <Kicker>{t('res.ok_title')}</Kicker>
            <h1 className="font-display text-[clamp(30px,4.4vw,46px)] font-bold leading-none tracking-[-0.015em]">
              {t('res.ok_title')}
            </h1>
            <p className="mt-3 max-w-[46ch] text-[14.5px] text-ink-2">{t('res.ok_sub')}</p>
          </div>
          <Link href="/" className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) border border-rule bg-surface px-3.5 text-[13px] font-medium text-ink-2 hover:border-rule-strong hover:text-ink">
            {t('res.back')}
          </Link>
        </div>

        <dl className="mt-8 grid gap-px overflow-hidden rounded-(--r-md) border border-rule bg-rule sm:grid-cols-3">
          <div className="bg-surface p-4">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('res.number')}</dt>
            <dd className="mpn mt-1.5 text-[15px] font-medium text-ink">{number}</dd>
          </div>
          <div className="bg-surface p-4">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('res.status')}</dt>
            <dd className="mt-1.5"><StatusPill kind="order" value={paid ? 'confirmed' : 'pending_payment'} /></dd>
          </div>
          <div className="bg-surface p-4">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('res.pay')}</dt>
            <dd className="mt-1.5"><StatusPill kind="pay" value={paid ? 'paid' : 'pending_review'} /></dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-(--r-md) border border-rule bg-surface px-4 py-3.5 text-[13px] text-ink-2">
          <IconTruck size={17} className="text-accent" />
          {lang === 'fa'
            ? 'بعد از تأیید پرداخت، سفارش در صف بسته‌بندی قرار می‌گیرد و کد رهگیری برایتان پیامک می‌شود.'
            : 'Once payment is confirmed, the order enters the packing queue and a tracking code is sent to you.'}
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link href="/" className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[14px] font-semibold text-accent-ink">
            {t('res.back')}
            <IconArrow size={16} className="rtl:-scale-x-100" />
          </Link>
          <Link href="/account" className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) border border-rule bg-surface px-5 text-[13.5px] font-medium text-ink-2 hover:border-rule-strong hover:text-ink">
            {t('acc.orders')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return <Suspense fallback={<div className="mx-auto min-h-[40vh] max-w-[860px] px-4 py-12"><div className="skeleton h-10 w-48 rounded-(--r-md)" /></div>}><OrderInner /></Suspense>;
}
