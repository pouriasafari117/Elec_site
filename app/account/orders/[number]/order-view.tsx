'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconArrow, IconBox, IconTruck } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { ORDERS, PRODUCTS } from '@/lib/data';
import { fmtDate } from '@/lib/i18n';
import { cycleSignal, onSignal } from '@/lib/signal';

export function AccountOrderDetail({ number }: { number: string }) {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const order = ORDERS.find(o => o.number === number);

  if (!order) {
    return (
      <PanelShell kind="account" nav={panelNav('account', t)} title={t('acc.tab_order_details')}>
        <div className="rounded-(--r-lg) border border-rule bg-surface p-10 text-center">
          <p className="num text-[12px] tracking-[0.2em] text-ink-3">ORDER · 404</p>
          <h2 className="mt-2 font-display text-[26px] font-bold">{lang === 'fa' ? 'سفارش پیدا نشد' : 'Order not found'}</h2>
          <Link href="/account/orders" className="mt-5 inline-flex h-10 items-center gap-2 rounded-(--r-sm) bg-accent px-4 text-[13px] font-semibold text-accent-ink">
            {t('acc.back_orders')}
          </Link>
        </div>
      </PanelShell>
    );
  }

  const subtotal = order.items.reduce((s, i) => s + i.unit * i.qty, 0);
  const shipping = order.total - subtotal;

  return (
    <PanelShell kind="account" nav={panelNav('account', t)} title={t('acc.tab_order_details')} subtitle={order.number}>
      <Link href="/account/orders" className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-3 hover:text-ink">
        <IconArrow size={15} className="rotate-180 rtl:rotate-0 rtl:-scale-x-100" /> {t('acc.back_orders')}
      </Link>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          {/* timeline */}
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('res.number')}</p>
                <p className="mpn mt-1 text-[17px] font-medium text-ink">{order.number}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill kind="order" value={order.status} />
                <StatusPill kind="pay" value={order.payment} />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {(['pending_payment', 'confirmed', 'processing', 'shipped', 'delivered'] as const).map((st, i) => {
                const orderIdx = ['pending_payment', 'confirmed', 'processing', 'shipped', 'delivered'].indexOf(order.status);
                const done = orderIdx >= i;
                return (
                  <div key={st} className="flex flex-1 items-center gap-2" style={{ minWidth: 110 }}>
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${done ? `sig-dot-${cycleSignal(i)}` : 'border border-rule bg-bg text-ink-3'}`}
                      style={done ? { color: onSignal(cycleSignal(i)) } : undefined}>
                      {i + 1}
                    </span>
                    <span className={`truncate text-[11.5px] ${done ? 'text-ink' : 'text-ink-3'}`}>{t(`st.${st}`)}</span>
                    {i < 4 && <span className={`hidden h-px flex-1 md:block ${orderIdx > i ? `sig-dot-${cycleSignal(i)}` : 'bg-rule'}`} />}
                  </div>
                );
              })}
            </div>
          </section>

          {/* items — packing slip */}
          <section className="overflow-hidden rounded-(--r-lg) border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-rule px-5 py-4">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.items')}</h2>
              <span className="num text-[11.5px] text-ink-3">{order.items.length} {lang === 'fa' ? 'قلم' : 'lines'}</span>
            </div>
            <ul className="divide-y divide-rule">
              {order.items.map((it, i) => (
                <li key={it.mpn} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className={`mpn text-[12.5px] font-medium sig-${cycleSignal(i)}`}>{it.mpn}</p>
                    <p className="mt-0.5 truncate text-[13.5px] text-ink">{it.name[li]}</p>
                  </div>
                  <span className="num text-[12.5px] text-ink-3">{lang === 'fa' ? it.qty.toLocaleString('fa-IR') : it.qty} × {lang === 'fa' ? it.unit.toLocaleString('fa-IR') : it.unit.toLocaleString('en-US')} T</span>
                  <span className="num w-[110px] text-end text-[13.5px] font-medium text-ink">{lang === 'fa' ? (it.qty * it.unit).toLocaleString('fa-IR') : (it.qty * it.unit).toLocaleString('en-US')} T</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-rule bg-surface-2 px-5 py-4 text-[13px]">
              <div className="flex justify-between"><dt className="text-ink-2">{t('cart.subtotal')}</dt><dd className="num text-ink">{lang === 'fa' ? subtotal.toLocaleString('fa-IR') : subtotal.toLocaleString('en-US')} T</dd></div>
              <div className="flex justify-between"><dt className="text-ink-2">{t('cart.shipping')}</dt><dd className="num text-ink">{lang === 'fa' ? shipping.toLocaleString('fa-IR') : shipping.toLocaleString('en-US')} T</dd></div>
              <div className="flex justify-between border-t border-rule pt-2.5"><dt className="font-semibold text-ink">{t('cart.grand')}</dt><dd className="num text-[16px] font-medium text-ink">{lang === 'fa' ? order.total.toLocaleString('fa-IR') : order.total.toLocaleString('en-US')} T</dd></div>
            </dl>
          </section>
        </div>

        {/* meta */}
        <aside className="space-y-4">
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.date')}</p>
            <p className="mt-1.5 text-[14px] text-ink">{fmtDate(order.date, lang)}</p>
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.ship_method')}</p>
              <p className="mt-1.5 flex items-center gap-2 text-[14px] text-ink"><IconTruck size={16} className="text-ink-3" />{order.shipping[li]}</p>
            </div>
            {order.tracking && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.track_code')}</p>
                <p className="mpn mt-1.5 text-[14px] text-ink">{order.tracking}</p>
              </div>
            )}
          </section>

          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('co.address')}</p>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{order.customer[li]} · {order.city[li]}</p>
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.payment')}</p>
              <div className="mt-1.5"><StatusPill kind="pay" value={order.payment} /></div>
            </div>
          </section>

          {order.status === 'delivered' && (
            <button type="button" className="flex h-11 w-full items-center justify-center gap-2 rounded-(--r-sm) border border-accent bg-accent-soft text-[13.5px] font-semibold text-accent">
              <IconBox size={16} /> {lang === 'fa' ? 'سفارش مجدد' : 'Reorder'}
            </button>
          )}
        </aside>
      </div>
    </PanelShell>
  );
}
