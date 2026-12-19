'use client';

import { useMemo, useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconClose, IconPencil, IconPlus, IconSearch } from '@/components/icons';
import { CatGlyph, StockBadge } from '@/components/ui';
import { catSignal } from '@/lib/signal';
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from '@/lib/data';
import { fmtNum } from '@/lib/i18n';

function EditorDrawer({ product, onClose, isNew }: { product: Product | null; onClose: () => void; isNew: boolean }) {
  const { t, lang, toastWith } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [specs, setSpecs] = useState(() =>
    (product?.specs ?? [{ label: ['', ''], value: '', unit: '' }]).map(s => ({ label: s.label[li], value: s.value, unit: s.unit ?? '' }))
  );
  const [nameEn, setNameEn] = useState(product?.name[0] ?? '');
  const [nameFa, setNameFa] = useState(product?.name[1] ?? '');
  const [mpn, setMpn] = useState(product?.mpn ?? '');
  const [brand, setBrand] = useState(product?.brand ?? '');
  const [cat, setCat] = useState<CategoryId>(product?.category ?? 'mcu');
  const [pkg, setPkg] = useState(product?.package ?? '');
  const [mount, setMount] = useState<Product['mounting']>(product?.mounting ?? 'SMD');
  const [price, setPrice] = useState(product ? String(product.price) : '');
  const [stock, setStock] = useState(product ? String(product.stock) : '');
  const [moq, setMoq] = useState(product ? String(product.moq) : '1');
  const [status, setStatus] = useState<Product['status']>(product?.status ?? 'active');
  const [brief, setBrief] = useState(product?.brief[li] ?? '');

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    toastWith(t('adm.saved'));
    onClose();
  };

  const inputCls = 'h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none';
  const labelCls = 'mb-1.5 block text-[11.5px] font-medium text-ink-2';

  return (
    <div className="fixed inset-0 z-[70]">
      <div onClick={onClose} className="absolute inset-0" style={{ backgroundColor: 'var(--ink-a30)' }} />
      <div className="absolute inset-y-0 end-0 flex w-[min(94vw,640px)] flex-col border-s border-rule bg-bg" style={{ boxShadow: 'var(--shadow-lift)' }}>
        <header className="flex items-center justify-between gap-3 border-b border-rule px-5 py-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-3">{t('adm.title')}</p>
            <h2 className="font-display text-[22px] font-bold leading-none">{isNew ? t('adm.add_product') : t('adm.edit_product')}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label={t('c.close')}
            className="grid h-9 w-9 place-items-center rounded-(--r-sm) border border-rule text-ink-2 hover:border-rule-strong hover:text-ink">
            <IconClose size={17} />
          </button>
        </header>

        <form onSubmit={save} className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* basic info */}
          <div>
            <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] sig-blue"><span className="sig-dot-blue inline-block h-1.5 w-1.5 rounded-full" />{t('adm.basic')}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className={labelCls}>{t('adm.mpn')}</span>
                <input value={mpn} onChange={e => setMpn(e.target.value)} dir="ltr" className={`mpn ${inputCls}`} required />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.name')} · EN</span>
                <input value={nameEn} onChange={e => setNameEn(e.target.value)} dir="ltr" className={inputCls} required />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.name')} · فا</span>
                <input value={nameFa} onChange={e => setNameFa(e.target.value)} dir="rtl" className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.brand')}</span>
                <input value={brand} onChange={e => setBrand(e.target.value)} dir="ltr" className={inputCls} />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.category')}</span>
                <select value={cat} onChange={e => setCat(e.target.value as CategoryId)} className={inputCls}>
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name[li]}</option>)}
                </select>
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.pkg')}</span>
                <input value={pkg} onChange={e => setPkg(e.target.value)} dir="ltr" className={`num ${inputCls}`} />
              </label>
              <div>
                <span className={labelCls}>{t('adm.mount')}</span>
                <div className="inline-flex w-full rounded-(--r-sm) border border-rule bg-bg p-0.5">
                  {(['SMD', 'THT'] as const).map(m => (
                    <button key={m} type="button" onClick={() => setMount(m)} aria-pressed={mount === m}
                      className={`flex-1 rounded-(--r-xs) py-2 text-[12.5px] font-medium transition-colors ${mount === m ? 'bg-ink text-bg' : 'text-ink-2'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <label className="block">
                <span className={labelCls}>{t('adm.price')} · T</span>
                <input value={price} onChange={e => setPrice(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" dir="ltr" className={`num ${inputCls}`} required />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.stock')}</span>
                <input value={stock} onChange={e => setStock(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" dir="ltr" className={`num ${inputCls}`} required />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.moq')}</span>
                <input value={moq} onChange={e => setMoq(e.target.value.replace(/[^\d]/g, ''))} inputMode="numeric" dir="ltr" className={`num ${inputCls}`} />
              </label>
              <label className="block">
                <span className={labelCls}>{t('adm.status')}</span>
                <select value={status} onChange={e => setStatus(e.target.value as Product['status'])} className={inputCls}>
                  <option value="active">{t('prod.in_stock')}</option>
                  <option value="low">{t('prod.low')}</option>
                  <option value="out">{t('prod.out')}</option>
                  <option value="draft">{t('prod.draft')}</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className={labelCls}>{t('adm.brief')}</span>
                <textarea value={brief} onChange={e => setBrief(e.target.value)} rows={2}
                  className="w-full rounded-(--r-sm) border border-rule bg-bg px-3 py-2 text-[13.5px] text-ink focus:border-accent focus:outline-none" />
              </label>
            </div>
          </div>

          {/* specs */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] sig-yellow"><span className="sig-dot-yellow inline-block h-1.5 w-1.5 rounded-full" />{t('adm.specs')}</p>
              <button type="button" onClick={() => setSpecs(s => [...s, { label: '', value: '', unit: '' }])}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-accent hover:underline">
                <IconPlus size={13} /> {lang === 'fa' ? 'ویژگی' : 'Attribute'}
              </button>
            </div>
            <div className="mb-1.5 hidden grid-cols-[32px_64px_88px_1fr] gap-2 text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-3 sm:grid" dir="ltr">
              <span /><span>Unit</span><span>Value</span><span>{lang === 'fa' ? 'ویژگی' : 'Attribute'}</span>
            </div>
            <div className="space-y-2">
              {specs.map((sp, i) => (
                <div key={i} dir="ltr" className="grid grid-cols-[32px_64px_88px_1fr] gap-2">
                  <button type="button" onClick={() => setSpecs(s => s.filter((_, j) => j !== i))}
                    aria-label={t('cart.remove')}
                    className="grid h-10 place-items-center rounded-(--r-sm) text-ink-3 hover:bg-surface-2 hover:text-err">
                    <IconClose size={15} />
                  </button>
                  <input value={sp.unit} onChange={e => setSpecs(s => s.map((x, j) => j === i ? { ...x, unit: e.target.value } : x))}
                    placeholder="MHz" className={`num ${inputCls}`} />
                  <input value={sp.value} onChange={e => setSpecs(s => s.map((x, j) => j === i ? { ...x, value: e.target.value } : x))}
                    placeholder="72" className={`num ${inputCls}`} />
                  <input value={sp.label} onChange={e => setSpecs(s => s.map((x, j) => j === i ? { ...x, label: e.target.value } : x))}
                    placeholder={lang === 'fa' ? 'عنوان (مثلاً فرکانس)' : 'Label (e.g. Frequency)'} dir={lang === 'fa' ? 'rtl' : 'ltr'} className={inputCls} />
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11.5px] text-ink-3">
              {lang === 'fa' ? 'هر ویژگی مقدار و واحد جدا دارد؛ واحدها بین ردیف‌ها قاطی نمی‌شوند.' : 'Each attribute carries its own value and unit; units never mix across rows.'}
            </p>
          </div>
        </form>

        <footer className="flex items-center justify-between gap-3 border-t border-rule bg-surface px-5 py-4">
          <span className="hidden text-[11.5px] text-ink-3 sm:block">{t('cart.demo_note')}</span>
          <div className="flex gap-2">
            <button type="button" onClick={onClose}
              className="h-10 rounded-(--r-sm) border border-rule bg-bg px-4 text-[13px] font-medium text-ink-2 hover:border-rule-strong hover:text-ink">
              {t('adm.cancel')}
            </button>
            <button type="button" onClick={save as unknown as () => void}
              className="h-10 rounded-(--r-sm) bg-accent px-5 text-[13px] font-semibold text-accent-ink hover:brightness-110">
              {t('adm.save')}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function AdminProducts() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<'all' | CategoryId>('all');
  const [editing, setEditing] = useState<{ p: Product | null; isNew: boolean } | null>(null);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (needle && !p.mpn.toLowerCase().includes(needle) && !p.name[0].toLowerCase().includes(needle) && !p.name[1].includes(needle)) return false;
      return true;
    });
  }, [q, cat]);

  return (
    <PanelShell
      kind="admin"
      nav={panelNav('admin', t)}
      title={t('adm.products_title')}
      subtitle={lang === 'fa' ? 'کاتالوگ، قیمت و وضعیت انتشار. ویرایش‌ها در این پیش‌نمایش ذخیره‌ی محلی نیستند.' : 'Catalog, pricing and publish state. Edits in this preview are not persisted.'}
      headerRight={
        <button type="button" onClick={() => setEditing({ p: null, isNew: true })}
          className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) bg-accent px-4 text-[13px] font-semibold text-accent-ink hover:brightness-110">
          <IconPlus size={16} /> {t('adm.add_product')}
        </button>
      }
    >
      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-2.5">
        <label className="relative min-w-[200px] flex-1">
          <span className="sr-only">{t('nav.search')}</span>
          <IconSearch size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-ink-3" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('nav.search')}
            className="h-10 w-full rounded-(--r-sm) border border-rule bg-surface ps-9 pe-3 text-[13.5px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none" />
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setCat('all')} aria-pressed={cat === 'all'}
            className={`h-10 rounded-(--r-sm) border px-3 text-[12.5px] font-medium transition-colors ${cat === 'all' ? 'border-accent bg-accent-soft text-accent' : 'border-rule bg-surface text-ink-2 hover:border-rule-strong'}`}>
            {t('cat.all')}
          </button>
          {CATEGORIES.slice(0, 5).map(c => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id}
              className={`inline-flex h-10 items-center gap-1.5 rounded-(--r-sm) border px-3 text-[12.5px] font-medium transition-colors ${cat === c.id ? `sig-plate sig-plate-${catSignal(c.id)}` : `border-rule bg-surface text-ink-2 hover:border-${catSignal(c.id)} hover:text-${catSignal(c.id)}`}`}>
              <CatGlyph cat={c.id} size={14} /> {c.name[li]}
            </button>
          ))}
        </div>
      </div>

      {/* table */}
      <div className="mt-4 overflow-x-auto rounded-(--r-lg) border border-rule bg-surface">
        <table className="w-full min-w-[700px] border-collapse text-start">
          <thead>
            <tr className="border-b border-rule bg-surface-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
              <th className="px-3 py-3 text-start font-semibold">{t('adm.mpn')}</th>
              <th className="px-3 py-3 text-start font-semibold">{t('adm.name')}</th>
              <th className="px-3 py-3 text-start font-semibold">{t('adm.category')}</th>
              <th className="px-3 py-3 text-start font-semibold">{t('adm.pkg')}</th>
              <th className="px-3 py-3 text-end font-semibold">{t('adm.price')}</th>
              <th className="px-3 py-3 text-end font-semibold">{t('adm.stock')}</th>
              <th className="px-3 py-3 text-start font-semibold">{t('adm.status')}</th>
              <th className="px-3 py-3 text-end font-semibold">{t('adm.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p, i) => (
              <tr key={p.id} className="border-b border-rule last:border-b-0 transition-colors hover:bg-surface-2">
                <td className="px-3 py-3"><span className={`mpn text-[12px] font-medium sig-${catSignal(p.category)}`}>{p.mpn}</span></td>
                <td className="max-w-[190px] px-3 py-3"><span className="block truncate text-[13px] text-ink">{p.name[li]}</span></td>
                <td className="px-3 py-3 text-[12.5px] text-ink-2">{CATEGORIES.find(c => c.id === p.category)?.name[li]}</td>
                <td className="num px-3 py-3 text-[12px] whitespace-nowrap text-ink-2">{p.package} · {p.mounting}</td>
                <td className="num px-3 py-3 text-end text-[13px] text-ink">{fmtNum(p.price, lang)}</td>
                <td className="num px-3 py-3 text-end text-[13px] text-ink">{fmtNum(p.stock, lang)}</td>
                <td className="px-3 py-3"><StockBadge product={p} compact /></td>
                <td className="px-3 py-3 text-end">
                  <button type="button" onClick={() => setEditing({ p, isNew: false })} aria-label={`${t('acc.edit')} ${p.mpn}`} title={t('acc.edit')}
                    className="inline-grid h-8 w-8 place-items-center rounded-(--r-sm) border border-rule text-ink-2 transition-colors hover:border-accent hover:text-accent">
                    <IconPencil size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12px] text-ink-3">
        {lang === 'fa'
          ? `${list.length.toLocaleString('fa-IR')} از ${PRODUCTS.length.toLocaleString('fa-IR')} قطعه نمایش داده شده.`
          : `Showing ${list.length} of ${PRODUCTS.length} parts.`}
      </p>

      {editing && (
        <EditorDrawer
          key={editing.p?.id ?? 'new'}
          product={editing.p}
          isNew={editing.isNew}
          onClose={() => setEditing(null)}
        />
      )}
    </PanelShell>
  );
}
