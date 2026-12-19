'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { IconArrow, IconCart, IconPlus, IconTrash } from '@/components/icons';
import { Bread, DemoTag, Kicker, PartArt, Price, QtyStepper } from '@/components/ui';
import { fmtNum, fmtPrice } from '@/lib/i18n';
import { VIZ_LABEL } from '@/lib/data';
import { catSignal } from '@/lib/signal';

export default function CartPage() {
  const { t, lang, cartLines, cartSubtotal, setQty, removeFromCart, clearCart, hydrated } = useApp();
  const li = lang === 'fa' ? 1 : 0;

  if (!hydrated) {
    return <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8"><div className="skeleton h-10 w-40 rounded-(--r-md)" /></div>;
  }

  if (cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <Bread items={[{ label: t('nav.shop'), href: '/' }, { label: t('cart.title') }]} />
        <div className="mt-8 grid place-items-center rounded-(--r-xl) border border-rule bg-schematic py-20 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-(--r-lg) border border-rule bg-surface text-ink-3">
            <IconCart size={28} />
          </span>
          <h1 className="mt-5 font-display text-[34px] font-bold leading-none">{t('cart.empty')}</h1>
          <p className="mx-auto mt-3 max-w-[40ch] text-[14.5px] text-ink-2">{t('cart.empty_sub')}</p>
          <Link href="/catalog" className="mt-7 inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[14px] font-semibold text-accent-ink">
            {t('nav.catalog')}
            <IconArrow size={16} className="rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <Bread items={[{ label: t('nav.shop'), href: '/' }, { label: t('cart.title') }]} />
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Kicker signal="blue">{t('cart.title')}</Kicker>
          <h1 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-none tracking-[-0.015em]">
            {t('cart.title')}
          </h1>
        </div>
        <DemoTag />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        {/* lines */}
        <div>
          <div className="hidden grid-cols-[1fr_130px_150px_120px_40px] items-center gap-3 border-b border-rule px-2 pb-3 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3 lg:grid">
            <span>{t('cart.item')}</span>
            <span>{t('cart.unit')}</span>
            <span>{t('cart.qty')}</span>
            <span className="text-end">{t('cart.total')}</span>
            <span />
          </div>

          <ul className="divide-y divide-rule">
            {cartLines.map(({ product: p, qty }) => (
              <li key={p.mpn} className="grid grid-cols-[64px_1fr] items-start gap-3 px-1 py-4 sm:grid-cols-[64px_1fr] lg:grid-cols-[64px_1fr_130px_150px_120px_40px] lg:items-center">
                <Link href={`/product/${p.mpn}/`} className="block w-16">
                  <PartArt product={p} />
                </Link>
                <div className="min-w-0 lg:col-start-2">
                  <Link href={`/product/${p.mpn}/`} className="block">
                    <p className={`mpn text-[12px] font-medium sig-${catSignal(p.category)}`}>{p.mpn}</p>
                    <p className="mt-0.5 truncate text-[14.5px] font-semibold text-ink">{p.name[li]}</p>
                    <p className="mt-0.5 text-[11.5px] text-ink-3">
                      {p.package} · {p.mounting} · {VIZ_LABEL[p.viz][li]}
                    </p>
                  </Link>
                </div>

                {/* mobile layout: price + qty + total under item */}
                <div className="col-span-2 mt-2 flex flex-wrap items-center justify-between gap-3 lg:contents">
                  <Price value={p.price} size="sm" />
                  <QtyStepper value={qty} onChange={v => setQty(p.mpn, v)} min={p.moq} size="sm" />
                  <p className="num text-[14.5px] font-medium text-ink lg:text-end">{fmtPrice(p.price * qty, lang)}</p>
                  <button type="button" onClick={() => removeFromCart(p.mpn)}
                    aria-label={`${t('cart.remove')} ${p.mpn}`}
                    className="grid h-8 w-8 place-items-center justify-self-end rounded-(--r-sm) text-ink-3 transition-colors hover:bg-surface-2 hover:text-err">
                    <IconTrash size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link href="/catalog" className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) border border-rule px-3.5 text-[13px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
              {t('cart.continue')}
            </Link>
            <button type="button" onClick={clearCart}
              className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) px-3 text-[13px] font-medium text-ink-3 transition-colors hover:text-err">
              <IconTrash size={15} />
              {t('cart.remove_all')}
            </button>
          </div>
        </div>

        {/* summary */}
        <aside className="rounded-(--r-lg) border border-rule-strong bg-surface p-5 lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('co.summary')}</p>
          <dl className="mt-4 space-y-3 text-[14px]">
            <div className="flex items-center justify-between">
              <dt className="text-ink-2">{t('cart.subtotal')}</dt>
              <dd className="num text-ink">{fmtPrice(cartSubtotal, lang)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-ink-2">{t('cart.shipping')}</dt>
              <dd className="text-[12px] text-ink-3">{t('cart.shipping_note')}</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-rule pt-4">
            <span className="text-[13px] font-semibold text-ink">{t('cart.grand')}</span>
            <Price value={cartSubtotal} size="lg" />
          </div>
          <Link href="/checkout"
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-(--r-sm) bg-accent text-[14px] font-semibold text-accent-ink transition-all duration-200 hover:brightness-110 active:scale-[0.99]">
            {t('cart.checkout')}
            <IconArrow size={17} className="rtl:-scale-x-100" />
          </Link>
          <p className="mt-3 text-center text-[11.5px] text-ink-3">{t('cart.demo_note')}</p>
          <div className="mt-4 flex items-center justify-between rounded-(--r-sm) border border-rule bg-bg px-3 py-2.5 text-[12px] text-ink-2">
            <span>{lang === 'fa' ? 'تعداد اقلام' : 'Line items'}</span>
            <span className="num">{fmtNum(cartLines.length, lang)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
