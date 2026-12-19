'use client';

import Link from 'next/link';
import { useApp } from './app-provider';
import { fmtNum, fmtPrice } from '@/lib/i18n';
import { CATEGORIES, PRODUCTS, VIZ_LABEL, type CategoryId, type OrderStatus, type PaymentStatus, type Product } from '@/lib/data';
import { IconPlus, IconMinus } from './icons';

export function Kicker({ children, tone = 'accent' }: { children: React.ReactNode; tone?: 'accent' | 'ink' }) {
  return (
    <p className={`mb-3 flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.16em] ${tone === 'accent' ? 'text-accent' : 'text-ink-3'}`}>
      <span className="inline-block h-[7px] w-[7px] rotate-45 border border-current" />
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

/* Schematic part art: each part gets a drawing plate — designator, board grid, glyph, pins.
   Not a photo, not a stock illustration: a drawn component plate. */
export function PartArt({ product, tall = false }: { product: Product; tall?: boolean }) {
  const { lang } = useApp();
  const cat = CATEGORIES.find(c => c.id === product.category);
  const tone = product.status === 'out' ? 'text-ink-3' : product.viz === 'led' ? 'text-amber' : 'text-accent';
  return (
    <div className={`relative overflow-hidden rounded-(--r-md) border border-rule bg-surface-2 ${tall ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
      <svg className="absolute inset-0 h-full w-full opacity-[0.5]" aria-hidden="true">
        <defs>
          <pattern id={`g-${product.id}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M14 0H0V14" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-rule" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#g-${product.id})`} />
      </svg>
      {/* pins along top and bottom */}
      <div className="absolute inset-x-0 top-0 flex justify-around px-8" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="h-[7px] w-px bg-rule-strong" />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around px-8" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="h-[7px] w-px bg-rule-strong" />
        ))}
      </div>
      <div className={`absolute inset-0 grid place-items-center transition-transform duration-500 ${tone}`}>
        <span className="grid h-[38%] max-h-[86px] w-[38%] max-w-[86px] min-h-[46px] min-w-[46px] place-items-center rounded-(--r-md) border border-rule bg-surface">
          <CatGlyph cat={product.category} size={tall ? 40 : 30} />
        </span>
      </div>
      <span className="num absolute start-2.5 top-2.5 rounded-(--r-xs) bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-2">
        {cat?.code} · {product.package}
      </span>
      <span className="num absolute end-2.5 top-2.5 rounded-(--r-xs) bg-surface px-1.5 py-0.5 text-[10px] font-medium text-ink-3">
        {product.mounting}
      </span>
      <span className="num absolute bottom-2.5 start-2.5 rounded-(--r-xs) px-1.5 py-0.5 text-[10px] font-medium text-ink-3 bg-surface">
        {VIZ_LABEL[product.viz][lang === 'fa' ? 1 : 0]}
      </span>
    </div>
  );
}

export function StockBadge({ product, compact }: { product: Product; compact?: boolean }) {
  const { t, lang } = useApp();
  const map: Record<Product['status'], { label: string; style: React.CSSProperties; dot: string }> = {
    active: { label: t('prod.in_stock'), style: { color: 'var(--ok)', backgroundColor: 'var(--ok-a10)', borderColor: 'var(--ok-a30)' }, dot: 'bg-ok' },
    low: { label: t('prod.low'), style: { color: 'var(--warn)', backgroundColor: 'var(--warn-a10)', borderColor: 'var(--warn-a35)' }, dot: 'bg-warn' },
    out: { label: t('prod.out'), style: {}, dot: 'bg-ink-3' },
    draft: { label: t('prod.draft'), style: {}, dot: 'bg-ink-3' },
  };
  const m = map[product.status];
  const base = product.status === 'out' || product.status === 'draft' ? 'border-rule-strong bg-surface-2 text-ink-3' : 'border';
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
      ? { color: 'var(--ok)', backgroundColor: 'var(--ok-a10)', borderColor: 'var(--ok-a30)' }
      : value === 'shipped' || value === 'processing' || value === 'confirmed'
      ? { color: 'var(--accent)', backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent-a30)' }
      : value === 'pending_payment' || value === 'pending_review' || value === 'initiated'
      ? { color: 'var(--warn)', backgroundColor: 'var(--warn-a10)', borderColor: 'var(--warn-a35)' }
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

export function AddButton({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { t, addToCart, toastWith, lang } = useApp();
  const disabled = product.status === 'out' || product.status === 'draft';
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
          : 'bg-accent text-accent-ink hover:brightness-110 active:scale-[0.98]'
      }`}
    >
      <IconPlus size={compact ? 15 : 17} />
      {disabled ? t(`prod.${product.status}`) : t('prod.add')}
      {!disabled && product.moq > 1 && (
        <span className={`num rounded-(--r-xs) px-1.5 py-0.5 text-[10.5px] ${lang === 'fa' ? '' : ''}`}
          style={{ backgroundColor: 'var(--accent-chip)' }}>
          ×{fmtNum(product.moq, lang)}
        </span>
      )}
    </button>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { lang, t } = useApp();
  return (
    <article
      className="group relative flex flex-col rounded-(--r-lg) border border-rule bg-surface p-3 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-rule-strong"
    >
      <Link href={`/product/${encodeURIComponent(product.mpn)}`} className="block" aria-label={product.mpn}>
        <PartArt product={product} />
      </Link>
      <div className="flex items-center justify-between gap-2 px-1.5 pt-3">
        <span className="num text-[12px] text-ink-3">{String(index + 1).padStart(2, '0')}</span>
        <StockBadge product={product} />
      </div>
      <div className="mt-1.5 px-1.5">
        <p className="mpn text-[13px] font-medium text-accent">{product.mpn}</p>
        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-ink">
          {product.name[lang === 'fa' ? 1 : 0]}
        </h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-ink-2">
          {product.brief[lang === 'fa' ? 1 : 0]}
        </p>
      </div>
      <div className="mt-auto flex items-end justify-between gap-2 px-1.5 pt-4">
        <div>
          <Price value={product.price} />
          {product.moq > 1 && (
            <p className="mt-0.5 text-[11px] text-ink-3">
              {t('prod.moq')}: <span className="num">{fmtNum(product.moq, lang)}</span>
            </p>
          )}
        </div>
        <AddButton product={product} compact />
      </div>
    </article>
  );
}

export function DemoTag() {
  const { t } = useApp();
  return (
    <span className="inline-flex items-center gap-1.5 rounded-(--r-xs) border border-rule px-2 py-1 text-[11px] font-medium text-ink-3">
      <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-amber probe-dot" />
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
