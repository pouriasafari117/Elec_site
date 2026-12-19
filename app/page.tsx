'use client';

import Link from 'next/link';
import { Hero } from '@/components/hero';
import { useApp } from '@/components/app-provider';
import { IconArrow, IconBox, IconCheck, IconChip, IconDoc, IconLayers } from '@/components/icons';
import { CatGlyph, Kicker, PartArt, Price, SectionTitle, StockBadge, AddButton } from '@/components/ui';
import { CATEGORIES, PRODUCTS } from '@/lib/data';

export default function HomePage() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;

  const featured = PRODUCTS.filter(p => p.status === 'active' || p.status === 'low').slice(0, 8);
  const counts = CATEGORIES.map(c => ({
    ...c,
    n: PRODUCTS.filter(p => p.category === c.id).length,
  }));

  const why = [
    { icon: <IconChip size={21} />, t: t('home.why1_t'), d: t('home.why1_d'), n: '01' },
    { icon: <IconLayers size={21} />, t: t('home.why2_t'), d: t('home.why2_d'), n: '02' },
    { icon: <IconBox size={21} />, t: t('home.why3_t'), d: t('home.why3_d'), n: '03' },
    { icon: <IconDoc size={21} />, t: t('home.why4_t'), d: t('home.why4_d'), n: '04' },
  ];

  return (
    <>
      <Hero />

      {/* scrolling ticker of part numbers — light detail, schematic rail */}
      <div className="overflow-hidden border-b border-rule bg-surface-2 py-2.5" aria-hidden="true">
        <div className="marquee-track num text-[12px] text-ink-3">
          {[0, 1].map(dup => (
            <span key={dup} className="flex shrink-0 items-center">
              {PRODUCTS.map(p => (
                <span key={p.mpn + dup} className="mx-5 inline-flex items-center gap-2">
                  <span className="inline-block h-[5px] w-[5px] rotate-45 bg-accent opacity-70" />
                  {p.mpn}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker>{t('home.cats_kicker')}</Kicker>
            <h2 className="font-display text-[clamp(26px,3.4vw,40px)] font-bold leading-none tracking-[-0.01em]">
              {t('home.cats_title')}
            </h2>
          </div>
          <Link href="/catalog" className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-accent">
            {t('home.feat_all')}
            <IconArrow size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {counts.map((c, i) => (
            <Link
              key={c.id}
              href={`/catalog?cat=${c.id}`}
              className="group relative flex items-center gap-3.5 overflow-hidden rounded-(--r-md) border border-rule bg-surface p-4 transition-all duration-300 hover:border-rule-strong hover:bg-surface-2"
            >
              <span className="num absolute end-3 top-2.5 text-[11px] text-ink-3">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-(--r-sm) border border-rule bg-bg text-ink-2 transition-colors group-hover:border-accent group-hover:text-accent">
                <CatGlyph cat={c.id} size={23} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-semibold text-ink">{c.name[li]}</span>
                <span className="mt-0.5 block text-[11.5px] text-ink-3">
                  <span className="num">{lang === 'fa' ? c.n.toLocaleString('fa-IR') : c.n}</span>
                  {' '}
                  {lang === 'fa' ? 'قطعه' : c.n === 1 ? 'part' : 'parts'}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Selected parts */}
      <section className="border-y border-rule bg-surface-2">
        <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle sub={lang === 'fa' ? 'قطعه‌هایی که این هفته بیشتر از قفسه برداشته شده‌اند.' : 'The parts that left the reels most this week.'}>
              {t('home.feat_title')}
            </SectionTitle>
            <Link href="/catalog" className="group mb-7 inline-flex items-center gap-2 text-[13.5px] font-medium text-accent">
              {t('home.feat_all')}
              <IconArrow size={16} className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </Link>
          </div>

          {/* dense engineering list (first 4) + card grid (next 4) — two visual rhythms, one language */}
          <div className="grid gap-3 lg:grid-cols-2">
            {featured.slice(0, 4).map((p, i) => (
              <article key={p.id}
                className="group flex items-center gap-4 rounded-(--r-lg) border border-rule bg-surface p-3 transition-all duration-300 hover:border-rule-strong hover:shadow-[var(--shadow-pop)]">
                <div className="w-[104px] shrink-0 sm:w-[128px]">
                  <PartArt product={p} />
                </div>
                <div className="min-w-0 flex-1 py-1">
                  <div className="flex items-center gap-2">
                    <span className="num text-[11px] text-ink-3">{String(i + 1).padStart(2, '0')}</span>
                    <StockBadge product={p} />
                  </div>
                  <Link href={`/product/${encodeURIComponent(p.mpn)}`} className="mt-1 block">
                    <p className="mpn truncate text-[12.5px] font-medium text-accent">{p.mpn}</p>
                    <h3 className="mt-0.5 truncate text-[15.5px] font-semibold text-ink">{p.name[li]}</h3>
                  </Link>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <Price value={p.price} />
                    <div className="flex items-center gap-2">
                      <Link href={`/product/${encodeURIComponent(p.mpn)}`}
                        className="hidden rounded-(--r-sm) border border-rule px-2.5 py-1.5 text-[12px] font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent sm:inline-block">
                        {t('prod.view')}
                      </Link>
                      <AddButton product={p} compact />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            {featured.slice(4, 8).map((p, i) => (
              <article key={p.id} className="group rounded-(--r-lg) border border-rule bg-surface p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-rule-strong">
                <PartArt product={p} />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="num text-[11px] text-ink-3">{String(i + 5).padStart(2, '0')}</span>
                  <StockBadge product={p} />
                </div>
                <Link href={`/product/${encodeURIComponent(p.mpn)}`} className="mt-1.5 block px-0.5">
                  <p className="mpn truncate text-[12px] font-medium text-accent">{p.mpn}</p>
                  <h3 className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug text-ink">{p.name[li]}</h3>
                </Link>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Price value={p.price} size="sm" />
                  <AddButton product={p} compact />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dala — numbered schematic notes, not feature cards */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8">
        <Kicker>{t('home.why_kicker')}</Kicker>
        <SectionTitle>{t('home.why_title')}</SectionTitle>
        <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
          {why.map((w, i) => (
            <div key={i} className="group flex gap-5 border-t border-rule py-6">
              <span className="num mt-0.5 shrink-0 text-[12px] text-ink-3">{w.n}</span>
              <span className="mt-0.5 shrink-0 text-accent">{w.icon}</span>
              <div>
                <h3 className="text-[16px] font-semibold text-ink">{w.t}</h3>
                <p className="mt-1.5 max-w-[44ch] text-[14px] leading-relaxed text-ink-2">{w.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-(--r-md) border border-rule bg-surface px-4 py-3.5 text-[12.5px] text-ink-2">
          <span className="inline-flex items-center gap-2"><IconCheck size={15} className="text-ok" /> {lang === 'fa' ? 'ESD-safe packing on every IC order' : 'ESD-safe packing on every IC order'}</span>
          <span className="inline-flex items-center gap-2"><IconCheck size={15} className="text-ok" /> {lang === 'fa' ? 'Pick list printed in the box' : 'Pick list printed in the box'}</span>
          <span className="inline-flex items-center gap-2"><IconCheck size={15} className="text-ok" /> {lang === 'fa' ? 'Datasheet link on every product page' : 'Datasheet link on every product page'}</span>
        </div>
      </section>
    </>
  );
}
