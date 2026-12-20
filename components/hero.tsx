'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useApp } from './app-provider';
import { VizObject } from './viz-object';
import { PRODUCTS, VIZ_LABEL, type VizId } from '@/lib/data';
import { cycleSignal } from '@/lib/signal';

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
    <div className="pointer-events-none absolute inset-y-0 end-0 hidden w-10 border-s border-rule xl:block" aria-hidden="true">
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
  const [model, setModel] = useState<VizId | null>(null);
  const [mounted, setMounted] = useState(false);
  /* random hero object per load; keep the same one while the language toggles (the
     canvas re-mounts for the LTR/RTL align swap, so re-picking would feel like a glitch) */
  const pickRef = useRef<VizId | null>(null);

  useEffect(() => {
    if (!pickRef.current) pickRef.current = pickModel();
    setModel(pickRef.current);
    setMounted(true);
  }, []);

  const activeModel = model ?? 'meter';
  const activePart = PRODUCTS.find(p => p.mpn === MODEL_PART[activeModel]);
  const li = lang === 'fa' ? 1 : 0;
  /* three spec callouts taken from the live part — they hug the model and make the
     hero feel wired up instead of empty (rev 7) */
  const callouts = activePart ? activePart.specs.slice(0, 3) : [];

  return (
    <section className="hero-backdrop relative overflow-hidden border-b border-rule">
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="relative grid items-center gap-4 py-9 lg:min-h-[620px] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-0 lg:py-14">
          {/* ---- copy column ---- */}
          <div className="pointer-events-none relative z-10 max-w-[620px]">
            <p className="mb-5 inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.18em] text-ink-2">
              <span className="sig-quad" aria-hidden="true"><i /><i /><i /><i /></span>
              {t('hero.kicker')}
            </p>
            <h1 className="font-display text-[clamp(46px,6.6vw,84px)] font-bold leading-[0.94] tracking-[-0.02em]">
              <span className="hero-title-grad">{t('hero.title1')}</span>
              <br />
              <span className="relative inline-block">
                <span className="hero-title-grad">{t('hero.title2')}</span>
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
            <p className="mt-7 max-w-[46ch] text-[15px] leading-[1.75] text-ink-2 sm:text-[16px]">
              {t('hero.sub')}
            </p>

            {/* stats + search shortcut */}
            <div className="mt-8 flex flex-wrap items-end gap-x-9 gap-y-5">
              <dl className="flex flex-wrap gap-x-8 gap-y-4">
                {[
                  { k: 18, s: '+', label: t('hero.stat_parts') },
                  { k: 11, s: '', label: t('hero.stat_brands') },
                  { k: 236, s: '', label: t('hero.stat_ship') },
                ].map((st, i) => (
                  <div key={st.label} className="ps-3" style={{ borderInlineStartWidth: 2, borderInlineStartStyle: 'solid', borderInlineStartColor: `var(--${['blue', 'green', 'yellow'][i]})` }}>
                    <dt className="sr-only">{st.label}</dt>
                    <dd className="num ltr text-[24px] font-medium leading-none text-ink sm:text-[26px]" dir="ltr">
                      {lang === 'fa' ? st.k.toLocaleString('fa-IR') : st.k}{st.s}
                    </dd>
                    <dd className="mt-1.5 text-[12px] text-ink-3">{st.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-2.5">
              <Link href="/catalog"
                className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[14px] font-semibold text-accent-ink transition-all hover:brightness-110 active:scale-[0.98]">
                {t('home.feat_all')}
                <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
              </Link>
              <Link href="/info/about"
                className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) border border-rule bg-surface px-4 text-[13.5px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
                {lang === 'fa' ? 'درباره‌ی دالا' : 'About Dala'}
              </Link>
            </div>
          </div>

          {/* ---- live model frame ----
               lg: it fills the whole right side of the hero, up to the edge of the copy column
               (start-[52%] = where the 1.04fr copy column ends), top to bottom of the hero row.
               below lg: it becomes a soft backdrop BEHIND the copy (absolute, full hero) —
               see the (max-width: 1023px) block in app/globals.css. */}
          <div className="hero-stage absolute inset-0 lg:inset-y-0 lg:start-[52%] lg:end-0 lg:w-auto">
            {/* corner registration marks — schematic crop marks around the live model */}
            <div className="hero-marks pointer-events-none absolute inset-2" aria-hidden="true">
              <span className="absolute start-0 top-0 h-4 w-4 border-s-2 border-t-2 border-rule-strong" />
              <span className="absolute end-0 top-0 h-4 w-4 border-e-2 border-t-2 border-rule-strong" />
              <span className="absolute bottom-0 start-0 h-4 w-4 border-b-2 border-s-2 border-rule-strong" />
              <span className="absolute bottom-0 end-0 h-4 w-4 border-b-2 border-e-2 border-rule-strong" />
            </div>
            {mounted && (
              <div className="hero-model absolute inset-0 z-0" data-hero-model aria-hidden="true">
                <VizObject
                  key={activeModel}
                  model={activeModel}
                  align="center"
                  density={0.92}
                  scale={1.34}
                  lighten
                  label={VIZ_LABEL[activeModel][li]}
                  className="h-full w-full"
                />
              </div>
            )}

            {/* spec chips floating on the model plate */}
            {callouts.length > 0 && (
              <div className="hero-chips pointer-events-none absolute bottom-3 start-3 z-10 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5" aria-hidden="true">
                {callouts.map((sp, i) => (
                  <span key={sp.label[0]}
                    className={`inline-flex items-center gap-1.5 rounded-(--r-xs) border bg-surface px-2 py-1 text-[11px] font-medium shadow-[var(--shadow-pop)] ${`sig-plate sig-plate-${cycleSignal(i)}`}`}>
                    <span className={`sig-dot-${cycleSignal(i)} inline-block h-1.5 w-1.5 rounded-full`} />
                    <span className="text-ink-2">{sp.label[li]}</span>
                    <span className="num text-ink">{sp.value}{sp.unit ? ` ${sp.unit}` : ''}</span>
                  </span>
                ))}
              </div>
            )}

            {/* model caption — anchored to the model column (shown only where the model has its own column) */}
            <div className="hero-caption pointer-events-none absolute start-3 top-3 z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="relative inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-live probe-dot" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">
                {t('hero.model_label')}
              </span>
              <span className="font-display text-[16px] font-bold leading-none text-ink sm:text-[18px]">
                {VIZ_LABEL[activeModel][li]}
              </span>
              {activePart && (
                <span className="mpn text-[12px] text-ink-2">· {activePart.mpn}</span>
              )}
            </div>
          </div>
        </div>

        {/* strip of the live part's identity under the hero body */}
        {activePart && (
          <div className="pointer-events-auto relative z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule py-3.5 text-[12px] text-ink-3">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className={`sig-dot-${cycleSignal(0)} inline-block h-1.5 w-1.5 rounded-full`} />
              <span className="mpn text-ink-2">{activePart.mpn}</span>
              <span aria-hidden="true">·</span>
              <span>{activePart.package}</span>
              <span aria-hidden="true">·</span>
              <span>{activePart.mounting}</span>
              <span aria-hidden="true">·</span>
              <span><span className="num text-ink-2">{lang === 'fa' ? activePart.stock.toLocaleString('fa-IR') : activePart.stock.toLocaleString('en-US')}</span> {t('prod.stock_qty')}</span>
            </span>
            <Link href={`/product/${activePart.mpn}/`}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent transition-colors hover:underline">
              {lang === 'fa' ? 'دیدن قطعه' : 'Open part'}
              <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </div>
        )}
      </div>
      <Rail />
    </section>
  );
}
