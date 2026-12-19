'use client';

import { useEffect, useRef } from 'react';
import { createViz, type VizHandle } from '@/lib/viz/core';
import { MODELS, MODEL_CFG, type ModelKey } from '@/lib/viz/models';

/* one shared rAF loop for every particle canvas on the page */
interface Entry { h: VizHandle }
const entries = new Set<Entry>();
let raf = 0;
let last = 0;

let frozen = false;
function loop(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!frozen) entries.forEach(e => { if (e.h.active) e.h.draw(now, dt); });
  raf = requestAnimationFrame(loop);
}
function ensureLoop() {
  if (typeof document === 'undefined') return;
  const shouldRun = entries.size > 0 && !document.hidden;
  if (shouldRun && !raf) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  } else if (!shouldRun && raf) {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', ensureLoop);
  /* theme reveal: stop drawing while the snapshot / veil is on screen, resume after */
  window.addEventListener('dala:viz-transition', (e) => {
    frozen = (e as CustomEvent<'start' | 'end'>).detail === 'start';
  });
}

interface Props {
  model: ModelKey;
  className?: string;
  label?: string;
  paused?: boolean;
  /** Where the object sits horizontally inside its canvas. */
  align?: 'center' | 'end' | 'start';
  /** Fraction of the source model's particles to keep (0–1). Lower = lighter. */
  density?: number;
  /** Slightly thinner / more transparent particles, for models sitting behind text. */
  lighten?: boolean;
  /** Object size multiplier relative to the old fit. */
  scale?: number;
}

export function VizObject({ model, className = '', label, paused = false, align = 'center', density = 1, lighten = false, scale = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<VizHandle | null>(null);
  const inViewRef = useRef(true);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const h = handleRef.current;
    if (!h) return;
    h.active = inViewRef.current && !paused;
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let handle: VizHandle | null = null;
    let io: IntersectionObserver | null = null;
    let ro: ResizeObserver | null = null;
    let entry: Entry | null = null;
    const onResize = () => handle?.resize();

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 640px)').matches;
    const themeNow = (document.documentElement.dataset.theme as 'light' | 'dark') || 'light';

    const create = () => {
      if (cancelled || !ref.current) return;
      try {
        handle = createViz(canvas, MODELS[model](), MODEL_CFG[model], {
          reducedMotion: reduce,
          theme: themeNow,
          dprCap: small ? 1.2 : 1.5,
          align,
          density,
          lighten,
          scale,
        });
      } catch {
        canvas.style.display = 'none';
        return;
      }
      entry = { h: handle };
      handleRef.current = handle;
      if (pausedRef.current) handle.active = false;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(es => {
          es.forEach(e => {
            inViewRef.current = e.isIntersecting;
            if (handle) handle.active = e.isIntersecting && !pausedRef.current;
          });
        }, { rootMargin: '120px' });
        io.observe(canvas);
      } else {
        handle.active = !pausedRef.current;
      }
      if ('ResizeObserver' in window) {
        ro = new ResizeObserver(() => { handle?.resize(); });
        ro.observe(canvas);
      } else {
        (window as Window).addEventListener('resize', onResize);
      }
      entries.add(entry);
      ensureLoop();
      canvas.style.opacity = '1';
    };

    /* let fonts and layout settle before building the particle model */
    if (document.fonts && document.fonts.ready) {
      Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))]).then(create);
    } else {
      create();
    }

    return () => {
      cancelled = true;
      io?.disconnect();
      ro?.disconnect();
      (window as Window).removeEventListener('resize', onResize);
      if (entry) {
        entries.delete(entry);
        handle?.destroy();
        handleRef.current = null;
        ensureLoop();
      }
    };
  }, [model, align, density, lighten, scale]);

  /* recolor particles when the theme changes */
  useEffect(() => {
    const onTheme = (e: Event) => {
      const th = (e as CustomEvent<'light' | 'dark'>).detail;
      entries.forEach(en => en.h.rebuild(th));
    };
    window.addEventListener('dala:theme', onTheme);
    return () => window.removeEventListener('dala:theme', onTheme);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-label={label}
      role="img"
      className={`dala-viz ${className}`}
      style={{ transition: 'opacity .9s var(--ease-out)', opacity: 0 }}
    />
  );
}
