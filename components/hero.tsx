'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useApp } from './app-provider';
import { VizObject } from './viz-object';
import { IconArrow, IconPause, IconPlay } from './icons';
import { PRODUCTS, VIZ_LABEL, type VizId } from '@/lib/data';

const HERO_MODELS: VizId[] = ['meter', 'chip', 'capacitor', 'led', 'crystal', 'board'];
const MODEL_PART: Record<VizId, string> = {
  meter: 'DMM-117', chip: 'STM32F103C8T6', capacitor: 'GRM188R71H104KA93D',
  led: 'WS2812B', crystal: 'TXO-3225-8M', board: 'ESP32-WROOM-32E',
};

/* A fresh pick on every reload — the hero never opens with the same object twice in a row. */
function pickModel(): VizId {
  return HERO_MODELS[Math.floor(Math.random() * HERO_MODELS.length)];
}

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
  const [model, setModel] = useState<VizId | null>(null);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setModel(pickModel());
    setMounted(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/catalog?q=${encodeURIComponent(q.trim())}` : '/catalog');
  };

  const activeModel = model ?? 'meter';
  const activePart = PRODUCTS.find(p => p.mpn === MODEL_PART[activeModel]);

  return (
    <section className="relative overflow-hidden border-b border-rule">
      {/* the live object sits *behind* the copy, bleeding to the viewport edge — no frame, no card */}
      <div className="hero-model pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {mounted && (
          <VizObject
            key={activeModel}
            model={activeModel}
            paused={paused}
            align="end"
            density={0.88}
            lighten
            label={VIZ_LABEL[activeModel][lang === 'fa' ? 1 : 0]}
            className="h-full w-full"
          />
        )}
      </div>

      {/* soft paper veil so the copy stays readable on top of the particles */}
      <div className="hero-veil pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="pointer-events-none max-w-[640px]">
          {/* copy — only interactive bits re-enable pointer events */}
          <div className="pointer-events-none">
            <p className="mb-5 inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-2">
              <span className="sig-quad" aria-hidden="true"><i /><i /><i /><i /></span>
              {t('hero.kicker')}
            </p>
            <h1 className="font-display text-[clamp(46px,7.4vw,88px)] font-bold leading-[0.94] tracking-[-0.02em] text-ink">
              {t('hero.title1')}
              <br />
              <span className="relative inline-block">
                {t('hero.title2')}
                {/* hand-drawn underline, like a schematic trace */}
                <svg className="absolute -bottom-2 start-0 h-[10px] w-full" viewBox="0 0 240 10" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="hero-trace" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="var(--blue)" />
                      <stop offset="0.34" stopColor="var(--green)" />
                      <stop offset="0.67" stopColor="var(--yellow)" />
                      <stop offset="1" stopColor="var(--red)" />
                    </linearGradient>
                  </defs>
                  <path d="M2 7 C 40 2, 80 2, 120 6 S 200 9, 238 4" fill="none" stroke="url(#hero-trace)" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-7 max-w-[46ch] text-[16px] leading-[1.75] text-ink-2">
              {t('hero.sub')}
            </p>
          </div>

          {/* search */}
          <form onSubmit={submit} role="search" className="pointer-events-auto mt-8 max-w-[540px]">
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
            ].map((st, i) => (
              <div key={st.label} className="ps-3" style={{ borderInlineStartWidth: 2, borderInlineStartStyle: 'solid', borderInlineStartColor: `var(--${['blue','green','yellow'][i]})` }}>
                <dt className="sr-only">{st.label}</dt>
                <dd className="num ltr text-[26px] font-medium leading-none text-ink" dir="ltr">
                  {lang === 'fa' ? st.k.toLocaleString('fa-IR') : st.k}{st.s}
                </dd>
                <dd className="mt-1.5 text-[12px] text-ink-3">{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* model caption + swap row — floating, no card chrome */}
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 lg:mt-12">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="relative inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-live probe-dot" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">
              {t('hero.model_label')}
            </span>
            <span className="font-display text-[19px] font-bold leading-none text-ink">
              {VIZ_LABEL[activeModel][lang === 'fa' ? 1 : 0]}
            </span>
            {activePart && (
              <span className="mpn text-[12px] text-ink-2">· {activePart.mpn}</span>
            )}
            {activePart && (
              <Link href={`/product/${activePart.mpn}/`}
                className="shrink-0 text-[12px] font-medium text-accent transition-colors hover:underline">
                {lang === 'fa' ? 'دیدن قطعه' : 'Open part'} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
              </Link>
            )}
            <span className="hidden items-center gap-1.5 text-[11.5px] text-ink-3 md:inline-flex">
              · {activePart?.package} · {activePart?.mounting} ·{' '}
              <span className="num text-ink-2">{lang === 'fa' ? activePart?.stock.toLocaleString('fa-IR') : activePart?.stock.toLocaleString('en-US')}</span> {t('prod.stock_qty')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t('hero.model_label')}>
              {HERO_MODELS.map(m => {
                const on = m === activeModel;
                return (
                  <button
                    key={m}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setModel(m)}
                    className={`rounded-(--r-sm) border px-2.5 py-1.5 text-[11.5px] font-medium leading-tight transition-colors duration-200 ${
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
            <button
              type="button"
              onClick={() => setPaused(v => !v)}
              aria-pressed={paused}
              aria-label={paused ? (lang === 'fa' ? 'ادامه' : 'Resume') : (lang === 'fa' ? 'توقف' : 'Pause')}
              title={paused ? (lang === 'fa' ? 'ادامه' : 'Resume') : (lang === 'fa' ? 'توقف' : 'Pause')}
              className="grid h-8 w-8 place-items-center rounded-(--r-sm) border border-rule bg-surface text-ink-2 transition-colors hover:border-rule-strong hover:text-ink"
            >
              {paused ? <IconPlay size={14} /> : <IconPause size={14} />}
            </button>
          </div>
        </div>
      </div>
      <Rail />
    </section>
  );
}
