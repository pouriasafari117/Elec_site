'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconArrow, IconCheck, IconTruck } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { ORDERS, type OrderStatus, type PaymentStatus } from '@/lib/data';
import { fmtDate } from '@/lib/i18n';

const NEXT: Record<OrderStatus, { to: OrderStatus; key: string } | null> = {
  pending_payment: { to: 'confirmed', key: 'adm.mark_paid' },
  confirmed: { to: 'processing', key: 'adm.set_processing' },
  processing: { to: 'shipped', key: 'adm.set_shipped' },
  shipped: { to: 'delivered', key: 'adm.set_delivered' },
  delivered: null,
  canceled: null,
};

export default function AdminOrderDetail() {
  const params = useParams<{ number: string }>();
  const { t, lang, toastWith } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const number = decodeURIComponent(params.number ?? '');
  const base = ORDERS.find(o => o.number === number);

  const [status, setStatus] = useState<OrderStatus>(base?.status ?? 'confirmed');
  const [payment, setPayment] = useState<PaymentStatus>(base?.payment ?? 'paid');
  const [tracking, setTracking] = useState(base?.tracking ?? '');

  if (!base) {
    return (
      <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.order_detail')}>
        <div className="rounded-(--r-lg) border border-rule bg-surface p-10 text-center">
          <p className="num text-[12px] tracking-[0.2em] text-ink-3">ORDER · 404</p>
          <h2 className="mt-2 font-display text-[26px] font-bold">{lang === 'fa' ? 'سفارش پیدا نشد' : 'Order not found'}</h2>
          <Link href="/admin/orders" className="mt-5 inline-flex h-10 items-center gap-2 rounded-(--r-sm) bg-accent px-4 text-[13px] font-semibold text-accent-ink">
            {t('adm.orders_title')}
          </Link>
        </div>
      </PanelShell>
    );
  }

  const subtotal = base.items.reduce((s, i) => s + i.unit * i.qty, 0);
  const shipping = Math.max(0, base.total - subtotal);
  const next = NEXT[status];

  const advance = () => {
    if (!next) return;
    setStatus(next.to);
    if (next.to === 'confirmed') setPayment('paid');
    toastWith(t('adm.saved'));
  };

  return (
    <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.order_detail')} subtitle={base.number}>
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-3 hover:text-ink">
        <IconArrow size={15} className="rotate-180 rtl:rotate-0 rtl:-scale-x-100" /> {t('adm.orders_title')}
      </Link>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_330px]">
        <div className="space-y-5">
          {/* header card */}
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('res.number')}</p>
                <p className="mpn mt-1 text-[19px] font-medium text-ink">{base.number}</p>
                <p className="mt-1 text-[12.5px] text-ink-2">{fmtDate(base.date, lang)} · {base.customer[li]} · {base.city[li]}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill kind="order" value={status} />
                <StatusPill kind="pay" value={payment} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {next && (
                <button type="button" onClick={advance}
                  className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) bg-accent px-4 text-[13px] font-semibold text-accent-ink hover:brightness-110">
                  <IconCheck size={16} /> {t(next.key)}
                </button>
              )}
              {payment !== 'paid' && (
                <button type="button" onClick={() => { setPayment('paid'); toastWith(t('adm.saved')); }}
                  className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) border border-accent bg-accent-soft px-4 text-[13px] font-semibold text-accent">
                  {t('adm.mark_paid')}
                </button>
              )}
              {status !== 'canceled' && status !== 'delivered' && (
                <button type="button" onClick={() => { setStatus('canceled'); toastWith(t('adm.saved')); }}
                  className="inline-flex h-10 items-center rounded-(--r-sm) border border-rule px-4 text-[13px] font-medium text-ink-2 hover:border-err hover:text-err">
                  {t('st.canceled')}
                </button>
              )}
            </div>
          </section>

          {/* items */}
          <section className="overflow-hidden rounded-(--r-lg) border border-rule bg-surface">
            <div className="flex items-center justify-between border-b border-rule px-5 py-4">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.items')}</h2>
              <span className="num text-[11.5px] text-ink-3">{base.items.length} {lang === 'fa' ? 'قلم' : 'lines'}</span>
            </div>
            <ul className="divide-y divide-rule">
              {base.items.map(it => (
                <li key={it.mpn} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="mpn text-[12.5px] font-medium text-accent">{it.mpn}</p>
                    <p className="mt-0.5 truncate text-[13.5px] text-ink">{it.name[li]}</p>
                  </div>
                  <span className="num text-[12.5px] text-ink-3">{lang === 'fa' ? it.qty.toLocaleString('fa-IR') : it.qty} × {lang === 'fa' ? it.unit.toLocaleString('fa-IR') : it.unit.toLocaleString('en-US')} T</span>
                  <span className="num w-[110px] text-end text-[13.5px] font-medium text-ink">{lang === 'fa' ? (it.qty * it.unit).toLocaleString('fa-IR') : (it.qty * it.unit).toLocaleString('en-US')} T</span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 border-t border-rule bg-surface-2 px-5 py-4 text-[13px]">
              <div className="flex justify-between"><dt className="text-ink-2">{t('cart.subtotal')}</dt><dd className="num text-ink">{lang === 'fa' ? subtotal.toLocaleString('fa-IR') : subtotal.toLocaleString('en-US')} T</dd></div>
              <div className="flex justify-between">
                <dt className="text-ink-2">{t('cart.shipping')}</dt>
                <dd className="num text-ink">{shipping > 0 ? `${lang === 'fa' ? shipping.toLocaleString('fa-IR') : shipping.toLocaleString('en-US')} T` : t('cart.free')}</dd>
              </div>
              <div className="flex justify-between border-t border-rule pt-2.5"><dt className="font-semibold text-ink">{t('cart.grand')}</dt><dd className="num text-[16px] font-medium text-ink">{lang === 'fa' ? base.total.toLocaleString('fa-IR') : base.total.toLocaleString('en-US')} T</dd></div>
            </dl>
          </section>
        </div>

        <aside className="space-y-4">
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.ship_method')}</h2>
            <p className="mt-2 flex items-center gap-2 text-[13.5px] text-ink"><IconTruck size={16} className="text-ink-3" />{base.shipping[li]}</p>
            <label className="mt-4 block border-t border-rule pt-4">
              <span className="mb-1.5 block text-[11.5px] font-medium text-ink-2">{t('adm.tracking')}</span>
              <div className="flex gap-2">
                <input value={tracking} onChange={e => setTracking(e.target.value)} dir="ltr" placeholder="IR 24 …"
                  className="num h-10 min-w-0 flex-1 rounded-(--r-sm) border border-rule bg-bg px-3 text-[13px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none" />
                <button type="button" onClick={() => toastWith(t('adm.saved'))}
                  className="h-10 shrink-0 rounded-(--r-sm) border border-rule px-3 text-[12.5px] font-medium text-ink-2 hover:border-accent hover:text-accent">
                  {t('adm.save')}
                </button>
              </div>
            </label>
          </section>

          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('co.address')}</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{base.customer[li]}<br />{base.city[li]}</p>
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.payment')}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <StatusPill kind="pay" value={payment} />
              </div>
            </div>
          </section>

          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{lang === 'fa' ? 'تاریخچه' : 'History'}</h2>
            <ol className="mt-3 space-y-3 border-s border-rule ps-4 text-[12.5px]">
              {[
                { at: '09:12', txt: lang === 'fa' ? 'سفارش ثبت شد' : 'Order placed' },
                { at: '09:14', txt: lang === 'fa' ? 'پرداخت تأیید شد' : 'Payment verified' },
                { at: '10:02', txt: lang === 'fa' ? 'در صف بسته‌بندی' : 'Queued for packing' },
              ].map((h, i) => (
                <li key={i} className="relative">
                  <span className="absolute -start-[21px] top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
                  <p className="text-ink">{h.txt}</p>
                  <p className="num text-[11px] text-ink-3">{base.date} · {h.at}</p>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>
    </PanelShell>
  );
}
