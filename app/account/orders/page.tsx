'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { cycleSignal } from '@/lib/signal';
import { IconArrow } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { ORDERS, PRODUCTS } from '@/lib/data';
import { fmtDate } from '@/lib/i18n';

const TABS = ['all', 'active', 'delivered', 'canceled'] as const;

export default function AccountOrders() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [tab, setTab] = useState<(typeof TABS)[number]>('all');

  const all = ORDERS.filter(o => o.customer[0] === 'Sara Ahmadi' || o.customer[0] === 'Arman Kelishadi');
  const list = all.filter(o => {
    if (tab === 'all') return true;
    if (tab === 'active') return ['pending_payment', 'confirmed', 'processing', 'shipped'].includes(o.status);
    if (tab === 'delivered') return o.status === 'delivered';
    return o.status === 'canceled';
  });

  return (
    <PanelShell kind="account" nav={panelNav('account', t)} title={t('acc.orders')} subtitle={lang === 'fa' ? 'سفارش‌ها، وضعیت پرداخت و رهگیری.' : 'Orders, payment status and tracking.'}>
      <div className="flex flex-wrap gap-1.5">
        {TABS.map(x => (
          <button key={x} type="button" onClick={() => setTab(x)} aria-pressed={tab === x}
            className={`rounded-(--r-sm) border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
              tab === x ? 'border-accent bg-accent-soft text-accent' : 'border-rule bg-surface text-ink-2 hover:border-rule-strong hover:text-ink'
            }`}>
            {x === 'all' ? t('cat.all') : x === 'active' ? t('acc.open_ship') : x === 'delivered' ? t('st.delivered') : t('st.canceled')}
            <span className="num ms-1.5 text-[11px] opacity-70">
              {lang === 'fa'
                ? (x === 'all' ? all : all.filter(o => x === 'active' ? ['pending_payment', 'confirmed', 'processing', 'shipped'].includes(o.status) : x === 'delivered' ? o.status === 'delivered' : o.status === 'canceled')).length.toLocaleString('fa-IR')
                : (x === 'all' ? all : all.filter(o => x === 'active' ? ['pending_payment', 'confirmed', 'processing', 'shipped'].includes(o.status) : x === 'delivered' ? o.status === 'delivered' : o.status === 'canceled')).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-(--r-lg) border border-rule bg-surface">
        <div className="hidden grid-cols-[1fr_110px_140px_140px_120px_36px] items-center gap-3 border-b border-rule bg-surface-2 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3 md:grid">
          <span>{t('res.number')}</span>
          <span>{t('adm.date')}</span>
          <span>{t('adm.status')}</span>
          <span>{t('adm.payment')}</span>
          <span className="text-end">{t('adm.total')}</span>
          <span />
        </div>
        <ul className="divide-y divide-rule">
          {list.map((o, i) => (
            <li key={o.number}>
              <Link href={`/account/orders/${o.number}`}
                className="grid gap-2 px-5 py-4 transition-colors hover:bg-surface-2 md:grid-cols-[1fr_110px_140px_140px_120px_36px] md:items-center md:gap-3">
                <div className="min-w-0">
                  <p className={`mpn text-[13px] font-medium sig-${cycleSignal(i)}`}>{o.number}</p>
                  <p className="mt-0.5 truncate text-[12px] text-ink-3">
                    {o.items.map(it => `${it.qty}× ${it.mpn}`).join(' · ')}
                  </p>
                </div>
                <span className="text-[12px] text-ink-3">{fmtDate(o.date, lang)}</span>
                <div className="flex flex-wrap items-center gap-2"><StatusPill kind="order" value={o.status} /></div>
                <div className="flex flex-wrap items-center gap-2"><StatusPill kind="pay" value={o.payment} /></div>
                <p className="num text-[13.5px] font-medium text-ink md:text-end">{lang === 'fa' ? o.total.toLocaleString('fa-IR') + ' T' : o.total.toLocaleString('en-US') + ' T'}</p>
                <IconArrow size={15} className="hidden text-ink-3 md:block rtl:-scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PanelShell>
  );
}
