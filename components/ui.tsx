'use client';

import Link from 'next/link';
import { useApp } from './app-provider';
import { fmtNum, fmtPrice } from '@/lib/i18n';
import { CATEGORIES, PRODUCTS, VIZ_LABEL, type CategoryId, type OrderStatus, type PaymentStatus, type Product } from '@/lib/data';
import { IconPlus, IconMinus } from './icons';
import { catSignal, cycleSignal, onSignal, type Signal } from '@/lib/signal';

/* A section kicker. By default it walks the four signals so consecutive
   sections never repeat a colour: blue → green → yellow → red. */
export function Kicker({ children, tone, signal }: {
  children: React.ReactNode;
  tone?: 'accent' | 'ink';
  signal?: Signal;
}) {
  const sig = signal ?? (tone === 'ink' ? null : 'blue');
  const cls = sig ? `sig-${sig}` : 'text-ink-3';
  return (
    <p className={`mb-3 flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] ${cls}`}>
      <span className="sig-quad" aria-hidden="true"><i /><i /><i /><i /></span>
      {children}
    </p>
  );
}

export function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-7 max-w-[60ch]">
      <h2 className="font-display text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.08] tracking-[-0.01em] text-ink">
        {children}
      </h2>
      {sub && <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{sub}</p>}
    </div>
  );
}

export function CatGlyph({ cat, size = 22 }: { cat: CategoryId; size?: number }) {
  const c = CATEGORIES.find(x => x.id === cat);
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={c?.glyph ?? ''} />
    </svg>
  );
}

/* Category tile: glyph plate tinted with the category's signal colour. */
export function CatPlate({ cat, size = 44, glyph = 22, rounded = 'rounded-(--r-sm)' }: {
  cat: CategoryId; size?: number; glyph?: number; rounded?: string;
}) {
  const sig = catSignal(cat);
  return (
    <span
      className={`sig-plate sig-plate-${sig} grid shrink-0 place-items-center ${rounded}`}
      style={{ width: size, height: size }}
    >
      <CatGlyph cat={cat} size={glyph} />
    </span>
  );
}

/* Part photo: real studio photo from /public/products (rev 6).
   The old schematic plate stays as the fallback while the image loads or if it is missing. */
export function PartArt({ product, tall = false }: { product: Product; tall?: boolean }) {
  const { lang } = useApp();
  const cat = CATEGORIES.find(c => c.id === product.category);
  const sig = product.status === 'out' ? null : catSignal(product.category);
  const tone = sig ? `sig-${sig}` : 'text-ink-3';
  const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const src = product.photo ? `${base}${product.photo}` : null;
  return (
    <div className={`part-art relative overflow-hidden rounded-(--r-md) border border-rule bg-surface-2 ${tall ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
      {src ? (
        <img
          src={src}
          alt={product.name[lang === 'fa' ? 1 : 0]}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <>
          <svg className="absolute inset-0 h-full w-full opacity-[0.5]" aria-hidden="true">
            <defs>
              <pattern id={`g-${product.id}`} width="14" height="14" patternUnits="userSpaceOnUse">
                <path d="M14 0H0V14" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-rule" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#g-${product.id})`} />
          </svg>
          <div className={`absolute inset-0 grid place-items-center transition-transform duration-500 ${tone}`}>
            <span className={`sig-plate pa-glyph ${sig ? `sig-plate-${sig}` : 'border-rule bg-surface'} grid h-[38%] max-h-[86px] w-[38%] max-w-[86px] min-h-[46px] min-w-[46px] place-items-center rounded-(--r-md)`}>
              <CatGlyph cat={product.category} size={tall ? 40 : 30} />
            </span>
          </div>
        </>
      )}
      {/* subtle top/bottom scrim so the designator chips stay readable over any photo */}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.20)_0%,transparent_22%,transparent_78%,rgba(0,0,0,0.22)_100%)]" aria-hidden="true" />
      <span className="pa-chip num absolute start-2.5 top-2.5 rounded-(--r-xs) bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-2">
        {cat?.code} · {product.package}
      </span>
      <span className="pa-chip num absolute end-2.5 top-2.5 rounded-(--r-xs) bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-3">
        {product.mounting}
      </span>
      <span className="pa-chip num absolute bottom-2.5 start-2.5 rounded-(--r-xs) px-1.5 py-0.5 text-[10px] font-medium text-ink-3 bg-surface">
        {VIZ_LABEL[product.viz][lang === 'fa' ? 1 : 0]}
      </span>
    </div>
  );
}

export function StockBadge({ product, compact }: { product: Product; compact?: boolean }) {
  const { t, lang } = useApp();
  const map: Record<Product['status'], { label: string; style: React.CSSProperties; dot: string }> = {
    active: { label: t('prod.in_stock'), style: { color: 'var(--green)', backgroundColor: 'var(--green-a10)', borderColor: 'var(--green-a30)' }, dot: 'bg-green' },
    low: { label: t('prod.low'), style: { color: 'var(--yellow)', backgroundColor: 'var(--yellow-a10)', borderColor: 'var(--yellow-a35)' }, dot: 'bg-yellow' },
    out: { label: t('prod.out'), style: { color: 'var(--red)', backgroundColor: 'var(--red-a10)', borderColor: 'var(--red-a30)' }, dot: 'bg-red' },
    draft: { label: t('prod.draft'), style: {}, dot: 'bg-ink-3' },
  };
  const m = map[product.status];
  const base = product.status === 'draft' ? 'border-rule-strong bg-surface-2 text-ink-3' : 'border';
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-(--r-xs) px-2 py-[3px] text-[11px] font-medium ${base}`} style={m.style}>
      <span className={`h-1.5 w-1.5 rounded-full ${m.dot}`} />
      {m.label}
      {!compact && product.status !== 'out' && product.status !== 'draft' && (
        <span className="num opacity-80">· {fmtNum(product.stock, lang)}</span>
      )}
    </span>
  );
}

export function StatusPill({ kind, value }: { kind: 'order' | 'pay'; value: OrderStatus | PaymentStatus }) {
  const { t } = useApp();
  const label = t(`${kind === 'order' ? 'st' : 'pay'}.${value}`);
  const style: React.CSSProperties =
    value === 'delivered' || value === 'paid'
      ? { color: 'var(--green)', backgroundColor: 'var(--green-a10)', borderColor: 'var(--green-a30)' }
      : value === 'shipped' || value === 'processing' || value === 'confirmed'
      ? { color: 'var(--blue)', backgroundColor: 'var(--blue-a10)', borderColor: 'var(--blue-a30)' }
      : value === 'pending_payment' || value === 'pending_review' || value === 'initiated'
      ? { color: 'var(--yellow)', backgroundColor: 'var(--yellow-a10)', borderColor: 'var(--yellow-a35)' }
      : value === 'canceled' || value === 'failed' || value === 'refunded'
      ? { color: 'var(--red)', backgroundColor: 'var(--red-a10)', borderColor: 'var(--red-a30)' }
      : {};
  const base = Object.keys(style).length ? 'border' : 'border border-rule-strong bg-surface-2 text-ink-3';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-(--r-xs) px-2 py-[3px] text-[11px] font-medium ${base}`} style={style}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

export function Price({ value, size = 'md' }: { value: number; size?: 'sm' | 'md' | 'lg' }) {
  const { lang } = useApp();
  const cls = size === 'lg' ? 'text-[22px]' : size === 'sm' ? 'text-[13.5px]' : 'text-[15.5px]';
  const parts = fmtPrice(value, lang);
  return <span className={`num font-medium text-ink ${cls}`}>{parts}</span>;
}

export function QtyStepper({ value, onChange, min = 1, max = 99999, size = 'md' }: {
  value: number; onChange: (v: number) => void; min?: number; max?: number; size?: 'sm' | 'md';
}) {
  const h = size === 'sm' ? 'h-8' : 'h-10';
  const b = size === 'sm' ? 'w-8' : 'w-10';
  return (
    <div className={`inline-flex items-center overflow-hidden rounded-(--r-sm) border border-rule bg-surface ${h}`}>
      <button type="button" aria-label="−1" onClick={() => onChange(Math.max(min, value - 1))}
        className={`${b} grid h-full place-items-center text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink`}>
        <IconMinus size={15} />
      </button>
      <input
        aria-label="Quantity"
        inputMode="numeric"
        value={value}
        onChange={e => {
          const n = parseInt(e.target.value.replace(/[^\d]/g, ''), 10);
          if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
        }}
        className="num h-full w-[52px] border-x border-rule bg-transparent text-center text-[13.5px] text-ink focus:outline-none"
      />
      <button type="button" aria-label="+1" onClick={() => onChange(Math.min(max, value + 1))}
        className={`${b} grid h-full place-items-center text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink`}>
        <IconPlus size={15} />
      </button>
    </div>
  );
}

export function AddButton({ product, compact = false, index }: { product: Product; compact?: boolean; index?: number }) {
  const { t, addToCart, toastWith, lang } = useApp();
  const disabled = product.status === 'out' || product.status === 'draft';
  /* In lists, the button rotates through the four signals so no single colour dominates.
     A lone button (product page) is the primary action: the day accent (orange) and the
     night accent (blue) — rev 12. */
  const primary = index === undefined;
  const sig: Signal | null = primary ? null : cycleSignal(index);
  const solid = primary ? 'var(--accent)' : (sig === 'yellow' ? 'var(--yellow-fill)' : `var(--${sig})`);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        addToCart(product.mpn, product.moq);
        toastWith(`${t('prod.added_toast')} · ${product.mpn}`);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-(--r-sm) text-[13.5px] font-medium transition-all duration-200 ${
        compact ? 'h-9 px-3' : 'h-11 px-5'
      } ${
        disabled
          ? 'cursor-not-allowed border border-rule bg-surface-2 text-ink-3'
          : 'hover:brightness-110 active:scale-[0.98]'
      }`}
      style={disabled ? undefined : { backgroundColor: solid, color: primary ? 'var(--accent-ink)' : onSignal(sig as Signal) }}
    >
      <IconPlus size={compact ? 15 : 17} />
      {disabled ? t(`prod.${product.status}`) : t('prod.add')}
      {!disabled && product.moq > 1 && (
        <span className={`num rounded-(--r-xs) px-1.5 py-0.5 text-[10.5px]`}
          style={{ backgroundColor: !primary && sig === 'yellow' ? 'rgba(0,0,0,0.22)' : primary ? 'var(--accent-chip)' : 'rgba(255,255,255,0.22)' }}>
          ×{fmtNum(product.moq, lang)}
        </span>
      )}
    </button>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { lang, t } = useApp();
  const sig = catSignal(product.category);
  return (
    <article
      className="group relative flex flex-col rounded-(--r-lg) border border-rule bg-surface p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-rule-strong focus-within:border-rule-strong"
    >
      {/* whole card is the link: a stretched overlay sits under the Add button (z-10),
          so clicking anywhere on the card opens the product page — rev 14 */}
      <Link
        href={`/product/${product.mpn}/`}
        aria-label={product.mpn}
        className="absolute inset-0 z-0 rounded-(--r-lg) focus-visible:outline-offset-4"
      />
      <div className="pointer-events-none relative z-0">
        <PartArt product={product} />
      </div>
      <div className="pointer-events-none relative z-0 flex items-center justify-between gap-2 px-1.5 pt-3">
        <span className={`num text-[12px] sig-${cycleSignal(index)}`}>{String(index + 1).padStart(2, '0')}</span>
        <StockBadge product={product} />
      </div>
      <div className="pointer-events-none relative z-0 mt-1.5 px-1.5">
        <p className={`mpn text-[13px] font-medium sig-${sig}`}>{product.mpn}</p>
        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-ink">
          {product.name[lang === 'fa' ? 1 : 0]}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-2">
          {product.brief[lang === 'fa' ? 1 : 0]}
        </p>
      </div>
      <div className="pointer-events-none relative z-10 mt-auto flex items-end justify-between gap-2 px-1.5 pt-4">
        <div>
          <Price value={product.price} />
          {product.moq > 1 && (
            <p className="mt-0.5 text-[11px] text-ink-3">
              {t('prod.moq')}: <span className="num">{fmtNum(product.moq, lang)}</span>
            </p>
          )}
        </div>
        <span className="pointer-events-auto">
          <AddButton product={product} compact index={index} />
        </span>
      </div>
    </article>
  );
}

export function DemoTag() {
  const { t } = useApp();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-(--r-xs) border border-rule px-2 py-1 text-[11px] font-medium text-ink-3">
      <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-live probe-dot" />
      {t('c.demo')}
    </span>
  );
}

export function Bread({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-3">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-rule-strong">/</span>}
          {it.href ? (
            <Link href={it.href} className="transition-colors hover:text-accent">{it.label}</Link>
          ) : (
            <span className="text-ink-2">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* look up helper shared by pages */
export function findProductByMpn(mpn: string): Product | undefined {
  return PRODUCTS.find(p => p.mpn.toLowerCase() === mpn.toLowerCase());
}
