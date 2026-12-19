import type { SVGProps } from 'react';

/* Line icons drawn on a 24-grid with a 1.6 stroke — schematic stroke weights,
   no fills, no rounded-corner emoji stand-ins. */

type P = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 20, children, ...rest }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {children}
    </svg>
  );
}

export const IconSearch = (p: P) => (
  <Svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.3-4.3" /></Svg>
);
export const IconCart = (p: P) => (
  <Svg {...p}><path d="M3 4h2.2l2.1 10.5a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6.2" /><circle cx="9.5" cy="19.5" r="1.2" /><circle cx="17" cy="19.5" r="1.2" /></Svg>
);
export const IconSun = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" /></Svg>
);
export const IconMoon = (p: P) => (
  <Svg {...p}><path d="M20 14.2A8 8 0 0 1 9.8 4 8.2 8.2 0 1 0 20 14.2z" /></Svg>
);
export const IconMenu = (p: P) => (
  <Svg {...p}><path d="M3.5 7h17M3.5 12h17M3.5 17h11" /></Svg>
);
export const IconClose = (p: P) => (
  <Svg {...p}><path d="M5.5 5.5l13 13M18.5 5.5l-13 13" /></Svg>
);
export const IconArrow = (p: P) => (
  <Svg {...p}><path d="M4 12h15M13 6l6 6-6 6" /></Svg>
);
export const IconCheck = (p: P) => (
  <Svg {...p}><path d="M4.5 12.5l5 5L20 6.5" /></Svg>
);
export const IconPlus = (p: P) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
);
export const IconMinus = (p: P) => (
  <Svg {...p}><path d="M5 12h14" /></Svg>
);
export const IconTrash = (p: P) => (
  <Svg {...p}><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.9 12.2a1.2 1.2 0 0 0 1.2 1.1h6.8a1.2 1.2 0 0 0 1.2-1.1L17.5 7M10 11v5.5M14 11v5.5" /></Svg>
);
export const IconGrid = (p: P) => (
  <Svg {...p}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></Svg>
);
export const IconDash = (p: P) => (
  <Svg {...p}><path d="M4 13.5h4l2-6 4 10 2-4h4" /></Svg>
);
export const IconBox = (p: P) => (
  <Svg {...p}><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5" /></Svg>
);
export const IconLayers = (p: P) => (
  <Svg {...p}><path d="M12 3.5l9 4.7-9 4.7-9-4.7 9-4.7zM3 12.5l9 4.7 9-4.7M3 16.7l9 4.7 9-4.7" /></Svg>
);
export const IconCog = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" /></Svg>
);
export const IconUser = (p: P) => (
  <Svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.2-3.5 4-5.2 7.5-5.2s6.3 1.7 7.5 5.2" /></Svg>
);
export const IconPin = (p: P) => (
  <Svg {...p}><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21z" /><circle cx="12" cy="10" r="2.3" /></Svg>
);
export const IconDoc = (p: P) => (
  <Svg {...p}><path d="M6 3.5h8l4 4V20.5H6V3.5zM14 3.5v4h4M9 12h6M9 15.5h6M9 8.5h2" /></Svg>
);
export const IconChip = (p: P) => (
  <Svg {...p}><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3" /></Svg>
);
export const IconRefresh = (p: P) => (
  <Svg {...p}><path d="M20 5v5h-5M4 19v-5h5M19.2 10A7.5 7.5 0 0 0 5.6 7.4M4.8 14a7.5 7.5 0 0 0 13.6 2.6" /></Svg>
);
export const IconTruck = (p: P) => (
  <Svg {...p}><path d="M3 6.5h11v9.5H3zM14 9.5h4l3 3v3.5h-7" /><circle cx="7" cy="17.5" r="1.7" /><circle cx="17" cy="17.5" r="1.7" /></Svg>
);
export const IconEye = (p: P) => (
  <Svg {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.8" /></Svg>
);
export const IconWarn = (p: P) => (
  <Svg {...p}><path d="M12 4l9 15.5H3L12 4zM12 10v4M12 16.7v.4" /></Svg>
);
export const IconDownload = (p: P) => (
  <Svg {...p}><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M4 19.5h16" /></Svg>
);
export const IconGlobe = (p: P) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.3 4 5.3 4 8.5s-1.4 6.2-4 8.5c-2.6-2.3-4-5.3-4-8.5s1.4-6.2 4-8.5z" /></Svg>
);
export const IconPencil = (p: P) => (
  <svg viewBox="0 0 24 24" width={p.size ?? 18} height={p.size ?? 18} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden="true">
    <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
    <path d="M13.5 6.5l3 3" />
  </svg>
);
export const IconClipboard = (p: P) => (
  <Svg {...p}><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V3h6v1.5M9 10h6M9 13.5h6M9 17h4" /></Svg>
);

/* Brand mark — "D" as a diode symbol inside a rounded square. */
export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="currentColor" strokeWidth="1.8" opacity=".28" />
      <path d="M17 9.5v13M17 16h6M17 16h-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9.5 11.5l6 4.5-6 4.5V11.5z" fill="currentColor" />
      <circle cx="23.2" cy="8.6" r="1.5" fill="var(--blue)" />
      <circle cx="26.2" cy="12.4" r="1.5" fill="var(--green)" />
      <circle cx="26.2" cy="19.6" r="1.5" fill="var(--yellow)" />
      <circle cx="23.2" cy="23.4" r="1.5" fill="var(--red)" />
    </svg>
  );
}

export const IconPause = (p: P) => (
  <Svg {...p}><path d="M9 5v14M15 5v14" /></Svg>
);
export const IconPlay = (p: P) => (
  <Svg {...p}><path d="M8 5.5l10 6.5-10 6.5V5.5z" /></Svg>
);
