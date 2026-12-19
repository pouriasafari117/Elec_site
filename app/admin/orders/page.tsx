'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconArrow } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { ORDERS, type OrderStatus } from '@/lib/data';
import { fmtDate } from '@/lib/i18n';
import { cycleSignal } from '@/lib/signal';

const TABS: { id: 'all' | OrderStatus; label: string }[] = [
  { id: 'all', label: 'cat.all' },
  { id: 'pending_payment', label: 'st.pending_payment' },
  { id: 'confirmed', label: 'st.confirmed' },
  { id: 'processing', label: 'st.processing' },
  { id: 'shipped', label: 'st.shipped' },
  { id: 'delivered', label: 'st.delivered' },
  { id: 'canceled', label: 'st.canceled' },
];

export default function AdminOrders() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [tab, setTab] = useState<'all' | OrderStatus>('all');

  const list = ORDERS.filter(o => tab === 'all' || o.status === tab);

  return (
    <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.orders_title')} subtitle={lang === 'fa' ? 'همه‌ی سفارش‌ها با وضعیت پرداخت و ارسال.' : 'All orders with payment and fulfilment state.'}>
      <div className="flex flex-wrap gap-1.5">
        {TABS.map((x, i) => {
          const n = x.id === 'all' ? ORDERS.length : ORDERS.filter(o => o.status === x.id).length;
          const sig = cycleSignal(i);
          return (
            <button key={x.id} type="button" onClick={() => setTab(x.id)} aria-pressed={tab === x.id}
              className={`inline-flex items-center gap-1.5 rounded-(--r-sm) border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${tab === x.id ? `sig-plate sig-plate-${sig}` : 'border-rule bg-surface text-ink-2 hover:border-rule-strong hover:text-ink'}`}>
              <span className={`sig-dot-${sig} inline-block h-1.5 w-1.5 rounded-full`} />
              {t(x.label)}
              <span className="num text-[11px] opacity-70">{lang === 'fa' ? n.toLocaleString('fa-IR') : n}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-x-auto rounded-(--r-lg) border border-rule bg-surface">
        <table className="w-full min-w-[860px] border-collapse">
          <thead>
            <tr className="border-b border-rule bg-surface-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
              <th className="px-4 py-3 text-start font-semibold">{t('res.number')}</th>
              <th className="px-4 py-3 text-start font-semibold">{t('adm.customer')}</th>
              <th className="px-4 py-3 text-start font-semibold">{t('adm.date')}</th>
              <th className="px-4 py-3 text-start font-semibold">{t('adm.status')}</th>
              <th className="px-4 py-3 text-start font-semibold">{t('adm.payment')}</th>
              <th className="px-4 py-3 text-end font-semibold">{t('adm.total')}</th>
              <th className="px-4 py-3 text-end font-semibold">{t('adm.actions')}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((o, i) => (
              <tr key={o.number} className="border-b border-rule last:border-b-0 transition-colors hover:bg-surface-2">
                <td className="px-4 py-3"><span className={`mpn text-[12.5px] font-medium sig-${cycleSignal(i)}`}>{o.number}</span></td>
                <td className="px-4 py-3">
                  <p className="text-[13px] font-medium text-ink">{o.customer[li]}</p>
                  <p className="text-[11.5px] text-ink-3">{o.city[li]}</p>
                </td>
                <td className="px-4 py-3 text-[12.5px] text-ink-2">{fmtDate(o.date, lang)}</td>
                <td className="px-4 py-3"><StatusPill kind="order" value={o.status} /></td>
                <td className="px-4 py-3"><StatusPill kind="pay" value={o.payment} /></td>
                <td className="num px-4 py-3 text-end text-[13px] font-medium text-ink">
                  {lang === 'fa' ? o.total.toLocaleString('fa-IR') : o.total.toLocaleString('en-US')} T
                </td>
                <td className="px-4 py-3 text-end">
                  <Link href={`/admin/orders/${o.number}`}
                    className="inline-flex items-center gap-1.5 rounded-(--r-sm) border border-rule px-2.5 py-1.5 text-[12px] font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent">
                    {t('c.open')}
                    <IconArrow size={13} className="rtl:-scale-x-100" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PanelShell>
  );
}
