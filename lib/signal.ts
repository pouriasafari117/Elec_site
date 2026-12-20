import type { CSSProperties } from 'react';
import type { CategoryId } from './data';

/* The four signal colours, shared by every section of the site.
   Each one carries a job AND they rotate so no single colour dominates a page:
     blue   — primary action, links, selection
     green  — stock, live data, success
     yellow — notes, pending work, ratings
     red    — errors, destructive actions, out of stock
   Values come from the CSS tokens in app/globals.css (light + dark). */

export type Signal = 'blue' | 'green' | 'yellow' | 'red';

export const SIGNALS: Signal[] = ['blue', 'green', 'yellow', 'red'];

export const SIG_VAR: Record<Signal, string> = {
  blue: 'var(--blue)',
  green: 'var(--green)',
  yellow: 'var(--yellow)',
  red: 'var(--red)',
};

export const SIG_SOFT: Record<Signal, string> = {
  blue: 'var(--blue-a10)',
  green: 'var(--green-a10)',
  yellow: 'var(--yellow-a10)',
  red: 'var(--red-a10)',
};

export const SIG_LINE: Record<Signal, string> = {
  blue: 'var(--blue-a30)',
  green: 'var(--green-a30)',
  yellow: 'var(--yellow-a35)',
  red: 'var(--red-a30)',
};

/** Rotate through the four signals by index — guarantees an even 1:1:1:1 spread. */
export function cycleSignal(i: number, offset: number = 0): Signal {
  return SIGNALS[(((i + offset) % 4) + 4) % 4];
}

/* Eight categories across four signals → exactly two each. */
const CAT_SIGNAL: Record<CategoryId, Signal> = {
  mcu: 'blue',
  analog: 'green',
  power: 'yellow',
  passive: 'red',
  sensor: 'blue',
  opto: 'green',
  connector: 'yellow',
  instrument: 'red',
};

export function catSignal(id: CategoryId): Signal {
  return CAT_SIGNAL[id] ?? 'blue';
}

/** Text colour on a solid signal fill — every signal carries white (rev 7: user asked for white on yellow too). */
export function onSignal(_s: Signal): string {
  return 'var(--on-color)';
}

/** Inline style for coloured text. */
export function sigText(s: Signal): CSSProperties {
  return { color: SIG_VAR[s] };
}

/** Inline style for a tinted chip / icon plate (fill + border + text). */
export function sigChip(s: Signal): CSSProperties {
  return { color: SIG_VAR[s], backgroundColor: SIG_SOFT[s], borderColor: SIG_LINE[s] };
}
