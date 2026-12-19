'use client';

import { useMemo, useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconPlus, IconWarn } from '@/components/icons';
import { StockBadge } from '@/components/ui';
import { catSignal } from '@/lib/signal';
import { MOVEMENTS, PRODUCTS } from '@/lib/data';
import { fmtNum } from '@/lib/i18n';

export default function AdminInventory() {
  const { t, lang, toastWith } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [lowOnly, setLowOnly] = useState(false);
  const [adjustMpn, setAdjustMpn] = useState(PRODUCTS[0].mpn);
  const [delta, setDelta] = useState('');
  const [reason, setReason] = useState('');
  const [ledger, setLedger] = useState(MOVEMENTS);

  const rows = useMemo(
    () => PRODUCTS.filter(p => !lowOnly || p.status === 'low' || p.status === 'out'),
    [lowOnly]
  );

  const applyAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    const d = parseInt(delta, 10);
    if (!d || Number.isNaN(d)) return;
    setLedger(l => [{
      at: new Date().toISOString().slice(0, 16).replace('T', ' '),
      mpn: adjustMpn,
      delta: d,
      reason: [reason.trim() || 'Manual adjustment', reason.trim() || 'اصلاح دستی'],
      actor: 'm.rezaei',
    }, ...l]);
    setDelta('');
    setReason('');
    toastWith(t('adm.saved'));
  };

  return (
    <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.inventory_title')} subtitle={lang === 'fa' ? 'مقدار فعلی هر قطعه و دفتر گردش موجودی.' : 'Current quantity per part and the movement ledger.'}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_340px] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setLowOnly(v => !v)} aria-pressed={lowOnly}
              className={`inline-flex h-9 items-center gap-2 rounded-(--r-sm) border px-3 text-[12.5px] font-medium transition-colors ${lowOnly ? 'border-warn bg-surface-2 text-warn' : 'border-rule bg-surface text-ink-2 hover:border-rule-strong'}`}>
              <IconWarn size={15} /> {t('adm.low_only')}
            </button>
            <span className="num text-[12px] text-ink-3">{lang === 'fa' ? rows.length.toLocaleString('fa-IR') : rows.length} {lang === 'fa' ? 'قطعه' : 'parts'}</span>
          </div>

          <div className="mt-3 overflow-x-auto rounded-(--r-lg) border border-rule bg-surface">
            <table className="w-full min-w-[500px] border-collapse">
              <thead>
                <tr className="border-b border-rule bg-surface-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
                  <th className="px-4 py-3 text-start font-semibold">{t('adm.mpn')}</th>
                  <th className="px-4 py-3 text-start font-semibold">{t('adm.name')}</th>
                  <th className="px-4 py-3 text-end font-semibold">{t('adm.stock')}</th>
                  <th className="px-4 py-3 text-start font-semibold">{t('adm.status')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(p => (
                  <tr key={p.id} className="border-b border-rule last:border-b-0 hover:bg-surface-2">
                    <td className="px-4 py-3"><span className={`mpn text-[12px] font-medium sig-${catSignal(p.category)}`}>{p.mpn}</span></td>
                    <td className="max-w-[220px] px-4 py-3"><span className="block truncate text-[13px] text-ink">{p.name[li]}</span></td>
                    <td className={`num px-4 py-3 text-end text-[13.5px] font-medium ${p.status === 'out' ? 'text-err' : p.status === 'low' ? 'text-warn' : 'text-ink'}`}>
                      {fmtNum(p.stock, lang)}
                    </td>
                    <td className="px-4 py-3"><StockBadge product={p} compact /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ledger */}
          <section className="mt-6 rounded-(--r-lg) border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-rule px-5 py-4">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.ledger')}</h2>
              <span className="num text-[11.5px] text-ink-3">{lang === 'fa' ? ledger.length.toLocaleString('fa-IR') : ledger.length}</span>
            </div>
            <ul className="divide-y divide-rule">
              {ledger.map((m, i) => (
                <li key={i} className="grid gap-1 px-5 py-3 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-4">
                  <div className="min-w-0">
                    <p className="mpn truncate text-[12px] font-medium text-ink">{m.mpn}</p>
                    <p className="mt-0.5 truncate text-[12px] text-ink-3">{m.reason[li]} · <span className="num">{m.actor}</span></p>
                  </div>
                  <span className={`num w-fit rounded-(--r-xs) px-1.5 py-0.5 text-[11.5px] font-medium ${m.delta > 0 ? 'text-ok' : 'text-err'}`}
                    style={{ backgroundColor: m.delta > 0 ? 'var(--ok-a10)' : 'var(--warn-a10)' }}>
                    {m.delta > 0 ? '+' : ''}{fmtNum(m.delta, lang)}
                  </span>
                  <span className="num text-[11.5px] text-ink-3">{m.at}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* adjust form */}
        <aside className="lg:sticky lg:top-24">
          <form onSubmit={applyAdjust} className="rounded-(--r-lg) border border-rule-strong bg-surface p-5">
            <div className="flex items-center gap-2.5">
              <span className="sig-plate sig-plate-blue grid h-9 w-9 place-items-center rounded-(--r-sm)"><IconPlus size={17} /></span>
              <h2 className="font-display text-[19px] font-bold leading-none">{t('adm.adjust')}</h2>
            </div>
            <div className="mt-4 space-y-3.5">
              <label className="block">
                <span className="mb-1.5 block text-[11.5px] font-medium text-ink-2">{t('adm.mpn')}</span>
                <select value={adjustMpn} onChange={e => setAdjustMpn(e.target.value)}
                  className="h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-2.5 text-[13px] text-ink focus:border-accent focus:outline-none">
                  {PRODUCTS.map(p => <option key={p.id} value={p.mpn}>{p.mpn}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11.5px] font-medium text-ink-2">{t('adm.delta')}</span>
                <input value={delta} onChange={e => setDelta(e.target.value.replace(/[^\d+-]/g, ''))} dir="ltr" inputMode="numeric"
                  placeholder="+500 / -20" className="num h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11.5px] font-medium text-ink-2">{t('adm.reason')}</span>
                <input value={reason} onChange={e => setReason(e.target.value)}
                  placeholder={lang === 'fa' ? 'رسید کالا، اصلاح شمارش…' : 'Goods receipt, count adjustment…'}
                  className="h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-3 text-[13.5px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none" />
              </label>
              <button type="submit" className="h-11 w-full rounded-(--r-sm) bg-accent text-[13.5px] font-semibold text-accent-ink hover:brightness-110">
                {t('adm.save')}
              </button>
              <p className="text-[11.5px] leading-relaxed text-ink-3">
                {lang === 'fa'
                  ? 'هر تغییر یک گردش با دلیل و عامل ثبت می‌کند؛ عدد از دفتر مشتق می‌شود.'
                  : 'Every change writes a movement with a reason and an actor; the total is derived from the ledger.'}
              </p>
            </div>
          </form>
        </aside>
      </div>
    </PanelShell>
  );
}
