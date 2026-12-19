'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useApp } from './app-provider';
import { VizObject } from './viz-object';
import { IconArrow } from './icons';
import { PRODUCTS, VIZ_LABEL, type VizId } from '@/lib/data';

const HERO_MODELS: VizId[] = ['meter', 'chip', 'capacitor', 'led', 'crystal', 'board'];
const MODEL_PART: Record<VizId, string> = {
  meter: 'DMM-117', chip: 'STM32F103C8T6', capacitor: 'GRM188R71H104KA93D',
  led: 'WS2812B', crystal: 'TXO-3225-8M', board: 'ESP32-WROOM-32E',
};

/* Schematic ticks: the hero's measurement rail — pure decoration, hidden from AT */
function Rail() {
  return (
    <div className="pointer-events-none absolute inset-y-0 end-0 hidden w-10 border-s border-rule lg:block" aria-hidden="true">
      <div className="relative h-full">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="absolute end-0 h-px bg-rule-strong"
            style={{ top: `${(i / 13) * 100}%`, width: i % 4 === 0 ? 16 : 8 }} />
        ))}
        <span className="num absolute end-[18px] top-[12%] text-[9.5px] tracking-widest text-ink-3" style={{ writingMode: 'vertical-rl' }}>
          SIG · 3V3 · GND · CLK
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const { t, lang } = useApp();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [model, setModel] = useState<VizId>('meter');
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog');
  };

  const activePart = PRODUCTS.find(p => p.mpn === MODEL_PART[model]);

  return (
    <section className="relative overflow-hidden border-b border-rule bg-schematic-fine">
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8 lg:pb-20 lg:pt-16">
        {/* copy */}
        <div className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-2">
            <span className="inline-block h-[9px] w-[9px] rotate-45 border border-accent bg-accent-soft" />
            {t('hero.kicker')}
          </p>
          <h1 className="font-display text-[clamp(46px,7.4vw,88px)] font-bold leading-[0.94] tracking-[-0.02em] text-ink">
            {t('hero.title1')}
            <br />
            <span className="relative inline-block">
              {t('hero.title2')}
              {/* hand-drawn underline, like a schematic trace */}
              <svg className="absolute -bottom-2 start-0 h-[10px] w-full text-accent" viewBox="0 0 240 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 7 C 40 2, 80 2, 120 6 S 200 9, 238 4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-[46ch] text-[16px] leading-[1.75] text-ink-2">
            {t('hero.sub')}
          </p>

          {/* search */}
          <form onSubmit={submit} role="search" className="mt-8 max-w-[540px]">
            <label htmlFor="hero-search" className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              {t('hero.search_label')}
            </label>
            <div className="group relative flex items-stretch gap-2 rounded-(--r-lg) border border-rule-strong bg-surface p-2 shadow-[var(--shadow-pop)] transition-colors focus-within:border-accent">
              <span className="pointer-events-none grid w-10 shrink-0 place-items-center text-ink-3">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.3-4.3" />
                </svg>
              </span>
              <input
                id="hero-search"
                type="search"
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder={t('hero.search_placeholder')}
                autoComplete="off"
                spellCheck={false}
                className="mpn min-w-0 flex-1 bg-transparent ps-0 text-[17px] text-ink placeholder:font-sans placeholder:text-[15px] placeholder:tracking-normal placeholder:text-ink-3 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-(--r-md) bg-accent px-4 text-[14px] font-semibold text-accent-ink transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:px-5"
              >
                <span className="hidden sm:inline">{t('hero.search_btn')}</span>
                <IconArrow size={17} className="rtl:-scale-x-100" />
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-3">
              <span>{lang === 'fa' ? 'زودبرش:' : 'Quick hits:'}</span>
              {['STM32F103', 'NE555P', 'LM358DR', 'BME280'].map(m => (
                <Link key={m} href={`/catalog?q=${m}`}
                  className="mpn rounded-(--r-xs) border border-rule bg-surface px-1.5 py-0.5 text-[11.5px] text-ink-2 transition-colors hover:border-accent hover:text-accent">
                  {m}
                </Link>
              ))}
            </div>
          </form>

          {/* stats */}
          <dl className="mt-9 flex flex-wrap gap-x-9 gap-y-4">
            {[
              { k: 18, s: '+', label: t('hero.stat_parts') },
              { k: 11, s: '', label: t('hero.stat_brands') },
              { k: 236, s: '', label: t('hero.stat_ship') },
            ].map(st => (
              <div key={st.label} className="border-s-2 border-accent ps-3">
                <dt className="sr-only">{st.label}</dt>
                <dd className="num ltr text-[26px] font-medium leading-none text-ink" dir="ltr">
                  {lang === 'fa' ? st.k.toLocaleString('fa-IR') : st.k}{st.s}
                </dd>
                <dd className="mt-1.5 text-[12px] text-ink-3">{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* interactive model */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-(--r-xl) border border-rule bg-surface shadow-[var(--shadow-pop)]">
            {/* corner registration marks */}
            <span className="pointer-events-none absolute start-3 top-3 h-3 w-3 border-s border-t border-rule-strong" aria-hidden="true" />
            <span className="pointer-events-none absolute end-3 top-3 h-3 w-3 border-e border-t border-rule-strong" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 start-3 h-3 w-3 border-b border-s border-rule-strong" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-3 end-3 h-3 w-3 border-b border-e border-rule-strong" aria-hidden="true" />

            {/* card header: live caption + part facts */}
            <div className="flex items-center justify-between gap-3 border-b border-rule bg-surface px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber probe-dot" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                  {t('hero.model_label')}
                </span>
                <span className="font-display text-[19px] font-bold leading-none text-ink">
                  {VIZ_LABEL[model][lang === 'fa' ? 1 : 0]}
                </span>
              </div>
              {activePart && (
                <span className="mpn hidden shrink-0 text-[12px] text-ink-2 sm:inline">{activePart.mpn}</span>
              )}
            </div>

            <div className="relative aspect-[16/11] w-full sm:aspect-[16/10] lg:aspect-[10/9] lg:min-h-[340px]">
              {mounted && (
                <VizObject
                  key={model}
                  model={model}
                  paused={paused}
                  label={t('hero.fallback')}
                  className="h-full w-full cursor-crosshair"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-schematic opacity-60" aria-hidden="true" />

              {/* bottom caption */}
              <div className="pointer-events-none absolute bottom-4 start-5 end-5 flex items-end justify-between gap-3">
                <p className="max-w-[24ch] text-[11.5px] leading-snug text-ink-3">{t('hero.drag_hint')}</p>
                {activePart && (
                  <p className="hidden text-end text-[11.5px] leading-snug text-ink-3 sm:block">
                    <span className="num text-ink-2">{activePart.package}</span> · {activePart.mounting}
                    <br />
                    <span className="num text-ink-2">{lang === 'fa' ? activePart.stock.toLocaleString('fa-IR') : activePart.stock.toLocaleString('en-US')}</span> {t('prod.stock_qty')}
                  </p>
                )}
              </div>
            </div>

            {/* model chips */}
            <div className="border-t border-rule bg-surface p-3">
              <div className="flex items-center justify-between gap-2 px-1 pb-2">
                <span className="text-[11.5px] text-ink-3">{t('hero.model_hint')}</span>
                {activePart && (
                  <Link href={`/product/${encodeURIComponent(activePart.mpn)}`}
                    className="shrink-0 text-[12px] font-medium text-accent transition-colors hover:underline">
                    {lang === 'fa' ? 'دیدن قطعه' : 'Open part'} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
                  </Link>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6" role="tablist" aria-label={t('hero.model_label')}>
                {HERO_MODELS.map(m => {
                  const on = m === model;
                  return (
                    <button
                      key={m}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setModel(m)}
                      className={`rounded-(--r-sm) border px-2 py-2 text-center text-[11.5px] font-medium leading-tight transition-all duration-200 ${
                        on
                          ? 'border-accent bg-accent-soft text-accent'
                          : 'border-rule bg-surface text-ink-2 hover:border-rule-strong hover:text-ink'
                      }`}
                    >
                      {VIZ_LABEL[m][lang === 'fa' ? 1 : 0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPaused(v => !v)}
            aria-pressed={paused}
            className="absolute top-3 end-3 z-10 hidden h-7 items-center gap-1.5 rounded-full border border-rule bg-surface px-2.5 text-[11px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink sm:inline-flex"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${paused ? 'bg-ink-3' : 'bg-amber'}`} />
            {paused ? (lang === 'fa' ? 'ادامه' : 'Resume') : (lang === 'fa' ? 'توقف' : 'Pause')}
          </button>
        </div>
      </div>
      <Rail />
    </section>
  );
}
