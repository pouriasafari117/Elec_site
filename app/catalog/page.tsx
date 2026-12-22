'use client';

import { useMemo, useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { IconClose, IconSearch } from '@/components/icons';
import { AddButton, Bread, CatGlyph, DemoTag, Kicker, PartArt, Price, StockBadge } from '@/components/ui';
import { catSignal, cycleSignal } from '@/lib/signal';
import { BRANDS, CATEGORIES, PRODUCTS, type CategoryId, type Product } from '@/lib/data';

type SortKey = 'new' | 'price_asc' | 'price_desc' | 'stock';

function CatalogInner() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const sp = useSearchParams();
  const router = useRouter();

  const qParam = sp.get('q') ?? '';
  const catParam = sp.get('cat') as CategoryId | null;
  const brandParam = sp.get('brand') ?? '';

  const [q, setQ] = useState(qParam);
  const [cats, setCats] = useState<CategoryId[]>(catParam ? [catParam] : []);
  const [brands, setBrands] = useState<string[]>(brandParam ? [brandParam] : []);
  const [mount, setMount] = useState<'all' | 'SMD' | 'THT'>('all');
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<SortKey>('new');
  const [openFilters, setOpenFilters] = useState(false);

  useEffect(() => { setQ(qParam); }, [qParam]);
  useEffect(() => { setCats(catParam ? [catParam] : []); }, [catParam]);
  useEffect(() => { setBrands(brandParam ? [brandParam] : []); }, [brandParam]);

  const toggleCat = (c: CategoryId) => setCats(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  const toggleBrand = (b: string) => setBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = PRODUCTS.filter(p => p.status !== 'draft');
    if (needle) {
      list = list.filter(p =>
        p.mpn.toLowerCase().includes(needle) ||
        p.name[0].toLowerCase().includes(needle) ||
        p.name[1].includes(needle) ||
        p.brand.toLowerCase().includes(needle) ||
        p.brief[0].toLowerCase().includes(needle)
      );
    }
    if (cats.length) list = list.filter(p => cats.includes(p.category));
    if (brands.length) list = list.filter(p => brands.includes(p.brand));
    if (mount !== 'all') list = list.filter(p => p.mounting === mount);
    if (inStock) list = list.filter(p => p.status === 'active' || p.status === 'low');
    const sorted = list.slice().sort((a, b) => {
      if (sort === 'price_asc') return a.price - b.price;
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'stock') return b.stock - a.stock;
      return b.added.localeCompare(a.added);
    });
    return sorted;
  }, [q, cats, brands, mount, inStock, sort]);

  const activeCount = cats.length + brands.length + (mount !== 'all' ? 1 : 0) + (inStock ? 1 : 0);
  const clear = () => { setQ(''); setCats([]); setBrands([]); setMount('all'); setInStock(false); router.replace('/catalog'); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.replace(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog');
  };

  const Filters = (
    <div className="space-y-7">
      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('cat.category')}</p>
        <div className="space-y-1">
          {CATEGORIES.map(c => {
            const n = PRODUCTS.filter(p => p.category === c.id && p.status !== 'draft').length;
            const on = cats.includes(c.id);
            return (
              <button key={c.id} type="button" onClick={() => toggleCat(c.id)} aria-pressed={on}
                className={`flex w-full items-center gap-2.5 rounded-(--r-sm) px-2.5 py-2 text-start text-[13.5px] transition-colors ${on ? `sig-plate sig-plate-${catSignal(c.id)}` : 'text-ink-2 hover:bg-surface-2 hover:text-ink'}`}>
                <span className={`sig-plate sig-plate-${catSignal(c.id)} grid h-7 w-7 shrink-0 place-items-center rounded-(--r-xs)`}>
                  <CatGlyph cat={c.id} size={15} />
                </span>
                <span className="flex-1 truncate">{c.name[li]}</span>
                <span className="num text-[11px] text-ink-3">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('cat.brand')}</p>
        <div className="space-y-1">
          {BRANDS.map(b => {
            const n = PRODUCTS.filter(p => p.brand === b.name && p.status !== 'draft').length;
            if (!n) return null;
            const on = brands.includes(b.name);
            return (
              <button key={b.id} type="button" onClick={() => toggleBrand(b.name)} aria-pressed={on}
                className={`flex w-full items-center gap-2.5 rounded-(--r-sm) px-2.5 py-1.5 text-start text-[13.5px] transition-colors ${on ? 'sig-plate sig-plate-blue' : 'text-ink-2 hover:bg-surface-2 hover:text-ink'}`}>
                <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-(--r-xs) border ${on ? 'border-accent bg-accent text-accent-ink' : 'border-rule-strong'}`}>
                  {on && <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 6.5l2.5 2.5L10 3" /></svg>}
                </span>
                <span className="flex-1 truncate">{b.name}</span>
                <span className="num text-[11px] text-ink-3">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('cat.mounting')}</p>
        <div className="inline-flex w-full rounded-(--r-sm) border border-rule bg-surface p-0.5">
          {(['all', 'SMD', 'THT'] as const).map(m => (
            <button key={m} type="button" onClick={() => setMount(m)} aria-pressed={mount === m}
              className={`flex-1 rounded-(--r-xs) px-2 py-1.5 text-[12.5px] font-medium transition-colors ${mount === m ? 'bg-ink text-bg' : 'text-ink-2 hover:text-ink'}`}>
              {m === 'all' ? t('cat.all') : m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('cat.availability')}</p>
        <button type="button" onClick={() => setInStock(v => !v)} aria-pressed={inStock}
          className="flex w-full items-center justify-between gap-2.5 rounded-(--r-sm) px-1 py-1.5 text-start text-[13.5px] text-ink-2">
          <span>{t('cat.available_only')}</span>
          <span
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${inStock ? 'border-accent bg-accent' : 'border-rule-strong bg-surface-2'}`}>
            <span className={`absolute h-3.5 w-3.5 rounded-full transition-all duration-200 ${inStock ? 'start-[18px] bg-accent-ink' : 'start-[2px] bg-ink-3'}`} />
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <Bread items={[{ label: t('nav.shop'), href: '/' }, { label: t('cat.title') }]} />

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Kicker signal="blue">{t('cat.title')}</Kicker>
          <h1 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-none tracking-[-0.015em]">{t('cat.title')}</h1>
          <p className="mt-3 max-w-[56ch] text-[15px] text-ink-2">{t('cat.sub')}</p>
        </div>
        <DemoTag />
      </div>

      {/* quick category chips — one tap to narrow the shelf */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((c, i) => {
          const on = cats.includes(c.id);
          return (
            <button key={c.id} type="button" onClick={() => toggleCat(c.id)} aria-pressed={on}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                on ? `sig-plate sig-plate-${catSignal(c.id)}` : 'border-rule bg-surface text-ink-2 hover:border-rule-strong hover:text-ink'
              }`}>
              <CatGlyph cat={c.id} size={14} />
              {c.name[li]}
            </button>
          );
        })}
      </div>

      {/* search bar */}
      <form onSubmit={submit} role="search" className="mt-7 flex flex-stretch gap-2">
        <label className="relative flex-1">
          <span className="sr-only">{t('nav.search')}</span>
          <IconSearch size={18} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-ink-3" />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={t('hero.search_placeholder')}
            className="h-12 w-full rounded-(--r-md) border border-rule bg-surface ps-10 pe-10 text-[15px] text-ink placeholder:text-ink-3 transition-colors focus:border-accent focus:outline-none"
          />
          {q && (
            <button type="button" onClick={() => { setQ(''); router.replace('/catalog'); }}
              aria-label={t('cat.clear')}
              className="absolute end-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-(--r-xs) text-ink-3 hover:bg-surface-2 hover:text-ink">
              <IconClose size={15} />
            </button>
          )}
        </label>
        <button type="submit" className="hidden h-12 items-center rounded-(--r-md) bg-accent px-5 text-[14px] font-semibold text-accent-ink transition-all hover:brightness-110 sm:inline-flex">
          {t('hero.search_btn')}
        </button>
      </form>

      <div className="mt-7 grid gap-8 lg:grid-cols-[248px_1fr]">
        {/* desktop filters */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <p className="text-[13px] font-semibold text-ink">{t('cat.filters')}</p>
              {activeCount > 0 && (
                <button type="button" onClick={clear} className="text-[12px] font-medium text-accent hover:underline">{t('cat.clear')}</button>
              )}
            </div>
            <div className="pt-5">{Filters}</div>
          </div>
        </aside>

        <div>
          {/* toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
            <p className="text-[13px] text-ink-2">
              <span className="num font-medium text-ink">{lang === 'fa' ? results.length.toLocaleString('fa-IR') : results.length}</span> {t('cat.results')}
              {q && <span> · <span className="mpn text-accent">{q}</span></span>}
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setOpenFilters(true)}
                className="inline-flex h-9 items-center gap-2 rounded-(--r-sm) border border-rule bg-surface px-3 text-[12.5px] font-medium text-ink-2 lg:hidden">
                {t('cat.filters')}{activeCount > 0 && <span className="num grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] text-accent-ink">{activeCount}</span>}
              </button>
              <label className="flex items-center gap-2 text-[12.5px] text-ink-3">
                <span className="hidden sm:inline">{t('cat.sort')}</span>
                <select value={sort} onChange={e => setSort(e.target.value as SortKey)}
                  className="h-9 rounded-(--r-sm) border border-rule bg-surface px-2.5 text-[12.5px] font-medium text-ink focus:border-accent focus:outline-none">
                  <option value="new">{t('cat.sort_new')}</option>
                  <option value="price_asc">{t('cat.sort_price_asc')}</option>
                  <option value="price_desc">{t('cat.sort_price_desc')}</option>
                  <option value="stock">{t('cat.sort_stock')}</option>
                </select>
              </label>
            </div>
          </div>

          {/* active chips */}
          {(cats.length > 0 || brands.length > 0 || mount !== 'all' || inStock) && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {cats.map(c => (
                <button key={c} type="button" onClick={() => toggleCat(c)}
                  className={`sig-plate sig-plate-${catSignal(c)} inline-flex items-center gap-1.5 rounded-(--r-xs) px-2 py-1 text-[12px] font-medium`}>
                  {CATEGORIES.find(x => x.id === c)?.name[li]} <IconClose size={12} />
                </button>
              ))}
              {brands.map(b => (
                <button key={b} type="button" onClick={() => toggleBrand(b)}
                  className="inline-flex items-center gap-1.5 rounded-(--r-xs) border border-rule bg-surface px-2 py-1 text-[12px] text-ink-2 hover:border-rule-strong">
                  {b} <IconClose size={12} />
                </button>
              ))}
              {mount !== 'all' && (
                <button type="button" onClick={() => setMount('all')}
                  className="inline-flex items-center gap-1.5 rounded-(--r-xs) border border-rule bg-surface px-2 py-1 text-[12px] text-ink-2">
                  {mount} <IconClose size={12} />
                </button>
              )}
              {inStock && (
                <button type="button" onClick={() => setInStock(false)}
                  className="inline-flex items-center gap-1.5 rounded-(--r-xs) border border-rule bg-surface px-2 py-1 text-[12px] text-ink-2">
                  {t('cat.available_only')} <IconClose size={12} />
                </button>
              )}
            </div>
          )}

          {/* results */}
          {results.length === 0 ? (
            <div className="mt-16 rounded-(--r-lg) border border-rule bg-surface px-6 py-16 text-center">
              <p className="num text-[12px] tracking-[0.2em] text-ink-3">0 / {PRODUCTS.length}</p>
              <h2 className="mt-3 font-display text-[28px] font-bold">{t('cat.empty_title')}</h2>
              <p className="mx-auto mt-2 max-w-[40ch] text-[14px] text-ink-2">{t('cat.empty_sub')}</p>
              <button type="button" onClick={clear}
                className="mt-6 inline-flex h-10 items-center rounded-(--r-sm) bg-accent px-4 text-[13.5px] font-semibold text-accent-ink">
                {t('cat.clear')}
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <article key={p.id} className="group relative flex flex-col rounded-(--r-lg) border border-rule bg-surface p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-rule-strong focus-within:border-rule-strong">
                  {/* whole card is the link (rev 14): stretched overlay under the Add button */}
                  <Link
                    href={`/product/${p.mpn}/`}
                    aria-label={p.mpn}
                    className="absolute inset-0 z-0 rounded-(--r-lg) focus-visible:outline-offset-4"
                  />
                  <div className="pointer-events-none relative z-0">
                    <PartArt product={p} />
                    <span className="num absolute end-2.5 top-2.5 hidden" aria-hidden="true" />
                  </div>
                  <div className="pointer-events-none relative z-0 mt-3 flex items-center justify-between gap-2 px-0.5">
                    <span className={`num text-[11px] sig-${cycleSignal(i)}`}>{String(i + 1).padStart(2, '0')}</span>
                    <StockBadge product={p} />
                  </div>
                  <div className="pointer-events-none relative z-0 mt-1.5 flex-1 px-0.5">
                    <p className={`mpn text-[12.5px] font-medium sig-${catSignal(p.category)}`}>{p.mpn}</p>
                    <h3 className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">{p.name[li]}</h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-2">{p.brief[li]}</p>
                    <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-rule pt-2.5 text-[11.5px]">
                      {p.specs.slice(0, 2).map(sp => (
                        <div key={sp.label[0]} className="min-w-0">
                          <dt className="truncate text-ink-3">{sp.label[li]}</dt>
                          <dd className="num truncate text-ink-2">{sp.value}{sp.unit ? ` ${sp.unit}` : ''}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="pointer-events-none relative z-10 mt-4 flex items-end justify-between gap-2 border-t border-rule px-0.5 pt-3">
                    <div>
                      <Price value={p.price} />
                      <p className="mt-0.5 text-[11px] text-ink-3">
                        {t('prod.moq')}: <span className="num">{lang === 'fa' ? p.moq.toLocaleString('fa-IR') : p.moq}</span>
                      </p>
                    </div>
                    <span className="pointer-events-auto">
                      <AddButton product={p} compact index={i} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* mobile filters sheet */}
      <div className={`fixed inset-0 z-[70] overflow-hidden lg:hidden ${openFilters ? '' : 'pointer-events-none invisible'}`} aria-hidden={!openFilters}>
        <div onClick={() => setOpenFilters(false)}
          className={`absolute inset-0 transition-opacity duration-300 ${openFilters ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundColor: 'var(--ink-a30)' }} />
        <div className={`absolute inset-x-0 bottom-0 max-h-[86vh] overflow-y-auto rounded-t-(--r-xl) border-t border-rule bg-bg p-5 transition-transform duration-[420ms] [transition-timing-function:var(--ease-out)] ${openFilters ? 'translate-y-0' : 'translate-y-full'}`}
          style={{ boxShadow: 'var(--shadow-lift)' }}>
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-rule-strong" />
          <div className="flex items-center justify-between">
            <p className="font-display text-[22px] font-bold">{t('cat.filters')}</p>
            <button type="button" onClick={() => setOpenFilters(false)} aria-label={t('c.close')}
              className="grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule text-ink-2">
              <IconClose size={17} />
            </button>
          </div>
          <div className="mt-5">{Filters}</div>
          <div className="sticky bottom-0 mt-6 flex gap-2 bg-bg pt-4">
            <button type="button" onClick={clear}
              className="h-11 flex-1 rounded-(--r-sm) border border-rule bg-surface text-[13.5px] font-medium text-ink-2">
              {t('cat.clear')}
            </button>
            <button type="button" onClick={() => setOpenFilters(false)}
              className="h-11 flex-[1.4] rounded-(--r-sm) bg-accent text-[13.5px] font-semibold text-accent-ink">
              {lang === 'fa' ? `نمایش ${results.length.toLocaleString('fa-IR')} نتیجه` : `Show ${results.length} results`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[50vh] max-w-[1280px] px-4 py-10"><div className="skeleton h-10 w-48 rounded-(--r-md)" /></div>}>
      <CatalogInner />
    </Suspense>
  );
}

export type { Product };
