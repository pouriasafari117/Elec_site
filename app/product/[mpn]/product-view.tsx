'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/components/app-provider';
import { IconArrow, IconCheck, IconDoc, IconDownload, IconMinus, IconPlus, IconWarn } from '@/components/icons';
import { AddButton, Bread, CatGlyph, DemoTag, PartArt, Price, QtyStepper, StockBadge } from '@/components/ui';
import { CATEGORIES, PRODUCTS, VIZ_LABEL } from '@/lib/data';
import { catSignal, cycleSignal, onSignal, SIGNALS, type Signal } from '@/lib/signal';
import { VizObject } from '@/components/viz-object';
import { useEffect, useMemo, useState } from 'react';
import { fmtNum } from '@/lib/i18n';

export function ProductView({ mpn }: { mpn: string }) {
  const { t, lang, addToCart } = useApp();
  const router = useRouter();
  const li = lang === 'fa' ? 1 : 0;

  const product = useMemo(
    () => PRODUCTS.find(p => p.mpn.toLowerCase() === mpn.toLowerCase()),
    [mpn]
  );

  const [qty, setQty] = useState(() => product?.moq ?? 1);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (product) setQty(product.moq); }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
        <p className="num text-[12px] tracking-[0.2em] sig-red">ERR · MPN 404</p>
        <h1 className="mt-3 font-display text-[42px] font-bold leading-none">
          {lang === 'fa' ? 'این قطعه پیدا نشد' : 'This part is not on the map'}
        </h1>
        <p className="mt-4 max-w-[46ch] text-[15px] text-ink-2">
          {lang === 'fa'
            ? 'شماره‌ی فنی وارد شده در کاتالوگ نمایشی وجود ندارد.'
            : 'The part number you entered is not in the preview catalog.'}
        </p>
        <Link href="/catalog" className="mt-8 inline-flex items-center gap-2 rounded-(--r-sm) bg-accent px-5 py-3 text-[14px] font-semibold text-accent-ink">
          {t('nav.catalog')}
          <IconArrow size={16} className="rtl:-scale-x-100" />
        </Link>
      </div>
    );
  }

  const cat = CATEGORIES.find(c => c.id === product.category);
  const similar = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id && p.status !== 'draft').slice(0, 3);
  const out = product.status === 'out';

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <Bread items={[
        { label: t('nav.shop'), href: '/' },
        { label: t('nav.catalog'), href: '/catalog' },
        { label: cat?.name[li] ?? '', href: `/catalog?cat=${product.category}` },
        { label: product.mpn },
      ]} />

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        {/* left: part plate + live model */}
        <div>
          <div className="overflow-hidden rounded-(--r-xl) border border-rule bg-surface">
            <div className="relative aspect-[4/3] w-full">
              {mounted && (
                <VizObject model={product.viz} label={VIZ_LABEL[product.viz][li]} scale={1.12} className="h-full w-full" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-schematic opacity-60" aria-hidden="true" />
              <span className="num absolute start-4 top-4 rounded-(--r-xs) border border-rule bg-surface px-2 py-1 text-[11px] text-ink-2">
                {cat?.code} · {product.package}
              </span>
              <span className="num absolute end-4 top-4 rounded-(--r-xs) border border-rule bg-surface px-2 py-1 text-[11px] text-ink-3">
                {product.mounting}
              </span>
              <span className="absolute bottom-4 start-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {VIZ_LABEL[product.viz][li]} · {lang === 'fa' ? 'مدل زنده' : 'live model'}
              </span>
              {/* real photo strip — the part as it ships, pinned to the plate corner */}
              {product.photo && (
                <div className="pointer-events-none absolute end-4 bottom-4 h-[76px] w-[76px] overflow-hidden rounded-(--r-md) border border-rule bg-surface shadow-[var(--shadow-pop)]">
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}${product.photo}`}
                    alt={product.name[li]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* spec callouts under the plate */}
            <div className="grid grid-cols-2 border-t border-rule sm:grid-cols-4">
              {product.specs.slice(0, 4).map((sp, i) => (
                <div key={sp.label[0]} className={`px-4 py-3.5 ${i > 0 ? 'border-s border-rule' : ''} ${i >= 2 ? 'border-t border-rule sm:border-t-0' : ''}`}>
                  <p className="flex items-center gap-1.5 truncate text-[11px] text-ink-3">
                    <span className={`sig-dot-${cycleSignal(i)} inline-block h-1.5 w-1.5 rounded-full`} />
                    {sp.label[li]}
                  </p>
                  <p className={`num mt-1 text-[15px] font-medium sig-${cycleSignal(i)}`}>
                    {sp.value}{sp.unit ? <span className="ms-1 text-[11px] font-normal text-ink-3">{sp.unit}</span> : null}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* brand + datasheet strip */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-(--r-md) border border-rule bg-surface px-4 py-3.5">
              <span className={`sig-plate sig-plate-${catSignal(product.category)} grid h-10 w-10 shrink-0 place-items-center rounded-(--r-sm)`}>
                <CatGlyph cat={product.category} size={20} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('cat.brand')}</p>
                <p className="truncate text-[14.5px] font-semibold text-ink">{product.brand}</p>
              </div>
            </div>
            <button type="button"
              onClick={(e) => e.preventDefault()}
              title={lang === 'fa' ? 'در پیش‌نمایش، دیتاشیت نمایشی است' : 'Preview only — datasheet is a placeholder'}
              className="flex items-center gap-3 rounded-(--r-md) border border-rule bg-surface px-4 py-3.5 text-start transition-colors hover:border-rule-strong">
              <span className="sig-plate sig-plate-yellow grid h-10 w-10 shrink-0 place-items-center rounded-(--r-sm)">
                <IconDoc size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('prod.datasheet')}</p>
                <p className="num truncate text-[14px] font-medium text-ink">{product.datasheet}</p>
              </div>
              <IconDownload size={18} className="shrink-0 text-ink-3" />
            </button>
          </div>
        </div>

        {/* right: info + purchase */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <StockBadge product={product} />
            <DemoTag />
            <span className="num text-[11.5px] text-ink-3">{t('prod.added')} · {product.added}</span>
          </div>

          <p className={`mpn mt-4 text-[15px] font-medium sig-${catSignal(product.category)}`}>{product.mpn}</p>
          <h1 className="mt-1.5 font-display text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.04] tracking-[-0.015em] text-ink">
            {product.name[li]}
          </h1>
          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.75] text-ink-2">{product.brief[li]}</p>

          {/* purchase block */}
          <div className="mt-7 rounded-(--r-lg) border border-rule-strong bg-surface p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-ink-3">
                  {lang === 'fa' ? 'قیمت واحد' : 'Unit price'}
                </p>
                <Price value={product.price} size="lg" />
              </div>
              <div>
                <p className="mb-1.5 text-[11px] uppercase tracking-[0.12em] text-ink-3">{t('prod.qty')}</p>
                <QtyStepper value={qty} onChange={setQty} min={product.moq} max={product.stock || 1} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-4">
              <p className="text-[12.5px] text-ink-3">
                {t('prod.moq')}: <span className="num text-ink-2">{fmtNum(product.moq, lang)}</span>
                {' · '}
                {t('prod.stock_qty')}: <span className="num text-ink-2">{fmtNum(product.stock, lang)}</span>
              </p>
              <p className="num text-[17px] font-medium text-ink">
                {lang === 'fa' ? (product.price * qty).toLocaleString('fa-IR') + ' تومان' : (product.price * qty).toLocaleString('en-US') + ' T'}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {out ? (
                <button type="button" disabled
                  className="inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-(--r-sm) border border-rule bg-surface-2 px-5 text-[14px] font-semibold text-ink-3">
                  <IconWarn size={17} />
                  {t('prod.out')}
                </button>
              ) : (
                <BuyButton mpn={product.mpn} qty={qty} signal={catSignal(product.category)} />
              )}
              <Link href="/catalog" className="inline-flex h-12 items-center gap-2 rounded-(--r-sm) border border-rule px-4 text-[13.5px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
                {t('cart.continue')}
              </Link>
              <button type="button"
                onClick={() => { addToCart(product.mpn, qty); router.push('/cart'); }}
                className="inline-flex h-12 items-center rounded-(--r-sm) border border-rule px-4 text-[13.5px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
                {lang === 'fa' ? 'خرید سریع' : 'Buy now'}
              </button>
              <button type="button"
                onClick={() => { setQty(Math.max(product.moq, 10)); }}
                className="inline-flex h-12 items-center rounded-(--r-sm) border border-rule px-4 text-[13.5px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
                {lang === 'fa' ? 'بسته‌ی ۱۰ تایی' : 'Pack of 10'}
              </button>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-ink-3">
              <IconCheck size={14} className="sig-green" />
              {lang === 'fa' ? 'بسته‌بندی ضدالکتریسیته‌ی ساکن و لیست برداشت در هر سفارش' : 'Anti-static packing and a printed pick list on every order'}
            </p>
          </div>

          {/* specs table */}
          <div className="mt-7">
            <h2 className="mb-3 flex items-center justify-between text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              {t('prod.specs')}
              <span className="num text-[11px] font-normal normal-case tracking-normal">{cat?.name[li]}</span>
            </h2>
            <dl className="overflow-hidden rounded-(--r-md) border border-rule bg-surface">
              {product.specs.map((sp, i) => (
                <div key={sp.label[0]} className={`grid grid-cols-[1fr_auto] items-baseline gap-4 px-4 py-3 text-[13.5px] ${i > 0 ? 'border-t border-rule' : ''}`}>
                  <dt className="text-ink-3">{sp.label[li]}</dt>
                  <dd className={`num text-end font-medium ${sp.tone === 'accent' ? `sig-${cycleSignal(i)}` : 'text-ink'}`}>
                    {sp.value}{sp.unit ? <span className="ms-1 text-[11.5px] font-normal text-ink-3">{sp.unit}</span> : null}
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-rule bg-surface-2 px-4 py-3 text-[13.5px]">
                <dt className="text-ink-3">{t('adm.pkg')}</dt>
                <dd className="num text-end font-medium text-ink">{product.package}</dd>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-rule bg-surface-2 px-4 py-3 text-[13.5px]">
                <dt className="text-ink-3">{t('adm.mount')}</dt>
                <dd className="num text-end font-medium text-ink">{product.mounting}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* similar parts */}
      {similar.length > 0 && (
        <section className="mt-16">
          <div className="mb-5 flex items-end justify-between gap-3">
            <h2 className="font-display text-[clamp(22px,2.6vw,32px)] font-bold leading-none">
              {lang === 'fa' ? 'از همان قفسه' : 'From the same shelf'}
            </h2>
            <Link href={`/catalog?cat=${product.category}`} className="text-[13px] font-medium text-accent hover:underline">
              {cat?.name[li]}
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {similar.map((p, i) => (
              <Link key={p.id} href={`/product/${p.mpn}/`}
                className="group flex items-center gap-4 rounded-(--r-lg) border border-rule bg-surface p-3 transition-all duration-300 hover:border-rule-strong">
                <div className="w-[92px] shrink-0"><PartArt product={p} /></div>
                <div className="min-w-0">
                  <p className={`mpn truncate text-[12px] font-medium sig-${SIGNALS[i % 4]}`}>{p.mpn}</p>
                  <p className="mt-0.5 truncate text-[14px] font-semibold text-ink">{p.name[li]}</p>
                  <div className="mt-2"><Price value={p.price} size="sm" /></div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function BuyButton({ mpn, qty, signal }: { mpn: string; qty: number; signal: Signal }) {
  const { addToCart, toastWith, t, lang } = useApp();
  return (
    <button type="button"
      onClick={() => { addToCart(mpn, qty); toastWith(`${t('prod.added_toast')} · ${mpn}`); }}
      className="group inline-flex h-12 items-center gap-2 rounded-(--r-sm) px-5 text-[14px] font-semibold transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
      style={{ backgroundColor: signal === 'yellow' ? 'var(--yellow-fill)' : `var(--${signal})`, color: onSignal(signal) }}>
      <IconPlus size={18} />
      {t('prod.add')}
      <span className="num rounded-(--r-xs) px-1.5 py-0.5 text-[11px] font-medium" style={{ backgroundColor: 'rgba(255,255,255,0.22)' }}>
        {lang === 'fa' ? qty.toLocaleString('fa-IR') : qty}
      </span>
    </button>
  );
}
