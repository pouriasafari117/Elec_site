'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconArrow, IconBox, IconCheck, IconWarn } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { MOVEMENTS, ORDERS, PRODUCTS, SALES_SERIES } from '@/lib/data';
import { fmtDate } from '@/lib/i18n';
import { cycleSignal } from '@/lib/signal';

function Sparkbars() {
  const { lang } = useApp();
  const max = Math.max(...SALES_SERIES);
  const TRACK = 132;
  const months = lang === 'fa'
    ? ['فرو','ارد','خرد','تیر','مرد','شهر','مهر','آبا','آذر','دی','بهم','اسف']
    : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return (
    <div className="flex items-end gap-1.5 sm:gap-2.5">
      {SALES_SERIES.map((v, i) => {
        const h = Math.max(6, Math.round((v / max) * TRACK));
        const last = i === SALES_SERIES.length - 1;
        return (
          <div key={i} className="group flex flex-1 flex-col items-center gap-1.5">
            <span className="num text-[10.5px] leading-none text-ink-3 opacity-0 transition-opacity group-hover:opacity-100">
              {lang === 'fa' ? v.toLocaleString('fa-IR') : v}
            </span>
            <div
              className="w-full rounded-t-(--r-xs) opacity-70 transition-all duration-300 group-hover:opacity-100"
              style={{ height: `${h}px`, backgroundColor: `var(--${cycleSignal(i)})`, opacity: last ? 1 : 0.82 }}
            />
            <span className="num text-[10px] leading-none text-ink-3">{months[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function AdminDashboard() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;

  const lowStock = PRODUCTS.filter(p => p.status === 'low' || p.status === 'out');
  const openOrders = ORDERS.filter(o => ['pending_payment', 'confirmed', 'processing'].includes(o.status));
  const revenue = ORDERS.filter(o => o.payment === 'paid').reduce((s, o) => s + o.total, 0);

  const queue = [
    ...ORDERS.filter(o => o.payment === 'pending_review').map(o => ({ kind: 'pay' as const, o })),
    ...ORDERS.filter(o => o.status === 'confirmed').map(o => ({ kind: 'pack' as const, o })),
    ...lowStock.slice(0, 2).map(p => ({ kind: 'restock' as const, p })),
  ];

  return (
    <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.dashboard')} subtitle={lang === 'fa' ? 'وضعیت امروز فروشگاه: سفارش‌های باز، هشدار موجودی و فروش ماه.' : 'Today at a glance: open orders, stock alerts and the month’s sales.'}>
      {/* stat strip */}
      <div className="grid gap-px overflow-hidden rounded-(--r-lg) border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t('adm.revenue'), value: lang === 'fa' ? (revenue / 1000000).toLocaleString('fa-IR', { maximumFractionDigits: 1 }) + ' م' : (revenue / 1000000).toFixed(1) + ' M', hint: lang === 'fa' ? 'پرداخت‌شده' : 'paid orders' },
          { label: t('adm.new_orders'), value: lang === 'fa' ? openOrders.length.toLocaleString('fa-IR') : openOrders.length, hint: lang === 'fa' ? 'در صف' : 'in the queue' },
          { label: t('adm.needs_action'), value: lang === 'fa' ? queue.length.toLocaleString('fa-IR') : queue.length, hint: lang === 'fa' ? 'اقلام' : 'items' },
          { label: t('adm.low_stock'), value: lang === 'fa' ? lowStock.length.toLocaleString('fa-IR') : lowStock.length, hint: lang === 'fa' ? 'قطعه' : 'parts' },
        ].map((s, i) => (
          <div key={s.label} className="bg-surface px-5 py-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">
              <span className={`sig-dot-${cycleSignal(i)} inline-block h-1.5 w-1.5 rounded-full`} />
              {String(i + 1).padStart(2, '0')} · {s.label}
            </p>
            <p className={`num mt-2 text-[30px] font-medium leading-none sig-${cycleSignal(i)}`}>{s.value}</p>
            <p className="mt-1.5 text-[11.5px] text-ink-3">{s.hint}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        {/* chart */}
        <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-[20px] font-bold leading-none">{t('adm.sales')}</h2>
              <p className="mt-1.5 text-[11.5px] text-ink-3">{t('adm.sales_unit')}</p>
            </div>
            <span className="num text-[12px] text-ink-2">
              Σ {lang === 'fa' ? (SALES_SERIES.reduce((a, b) => a + b, 0)).toLocaleString('fa-IR') : SALES_SERIES.reduce((a, b) => a + b, 0)}
            </span>
          </div>
          <Sparkbars />
        </section>

        {/* action queue */}
        <section className="rounded-(--r-lg) border border-rule bg-surface">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.action_queue')}</h2>
            <span className="num text-[11.5px] text-ink-3">{lang === 'fa' ? queue.length.toLocaleString('fa-IR') : queue.length}</span>
          </div>
          <ul className="divide-y divide-rule">
            {queue.map((q, i) => (
              <li key={i} className="flex items-center gap-3 px-5 py-3.5">
                <span className={`sig-plate grid h-8 w-8 shrink-0 place-items-center rounded-(--r-sm) ${q.kind === 'pay' ? 'sig-plate-yellow' : q.kind === 'restock' ? 'sig-plate-red' : 'sig-plate-green'}`}>
                  {q.kind === 'pay' ? <IconWarn size={15} /> : q.kind === 'restock' ? <IconBox size={15} /> : <IconCheck size={15} />}
                </span>
                <div className="min-w-0 flex-1">
                  {q.kind === 'restock' ? (
                    <>
                      <p className={`mpn truncate text-[12px] font-medium sig-${cycleSignal(i)}`}>{q.p.mpn}</p>
                      <p className="truncate text-[12.5px] text-ink-2">{q.p.name[li]} · {lang === 'fa' ? q.p.stock.toLocaleString('fa-IR') : q.p.stock} {t('adm.stock')}</p>
                    </>
                  ) : (
                    <>
                      <p className={`mpn truncate text-[12px] font-medium sig-${cycleSignal(i)}`}>{q.o.number}</p>
                      <p className="truncate text-[12.5px] text-ink-2">{q.o.customer[li]} · {fmtDate(q.o.date, lang)}</p>
                    </>
                  )}
                </div>
                <Link href={q.kind === 'restock' ? '/admin/inventory' : `/admin/orders/${q.o.number}`}
                  className="shrink-0 rounded-(--r-xs) border border-rule px-2 py-1 text-[11px] font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent">
                  {q.kind === 'pay' ? t('adm.review_payment') : q.kind === 'restock' ? t('adm.restock') : t('adm.pack')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* orders table + ledger preview */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        <section className="overflow-hidden rounded-(--r-lg) border border-rule bg-surface">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.orders')}</h2>
            <Link href="/admin/orders" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:underline">
              {t('acc.view_all')} <IconArrow size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
          <ul className="divide-y divide-rule">
            {ORDERS.slice(0, 5).map((o, i) => (
              <li key={o.number}>
                <Link href={`/admin/orders/${o.number}`} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3.5 transition-colors hover:bg-surface-2">
                  <div className="min-w-0 flex-1">
                    <p className={`mpn text-[12.5px] font-medium sig-${cycleSignal(i)}`}>{o.number}</p>
                    <p className="mt-0.5 truncate text-[13px] text-ink-2">{o.customer[li]} · {o.city[li]}</p>
                  </div>
                  <StatusPill kind="order" value={o.status} />
                  <StatusPill kind="pay" value={o.payment} />
                  <p className="num w-[110px] text-end text-[13px] font-medium text-ink">{lang === 'fa' ? o.total.toLocaleString('fa-IR') : o.total.toLocaleString('en-US')} T</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-(--r-lg) border border-rule bg-surface">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('adm.ledger')}</h2>
            <Link href="/admin/inventory" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:underline">
              {t('adm.inventory')} <IconArrow size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
          <ul className="divide-y divide-rule">
            {MOVEMENTS.slice(0, 5).map((m, i) => (
              <li key={i} className="px-5 py-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="mpn truncate text-[12px] font-medium text-ink">{m.mpn}</p>
                  <span className={`num shrink-0 rounded-(--r-xs) px-1.5 py-0.5 text-[11.5px] font-medium ${m.delta > 0 ? 'text-ok' : 'text-err'}`}>
                    {m.delta > 0 ? '+' : ''}{lang === 'fa' ? m.delta.toLocaleString('fa-IR') : m.delta.toLocaleString('en-US')}
                  </span>
                </div>
                <p className="mt-1 flex items-center justify-between gap-2 text-[11.5px] text-ink-3">
                  <span className="truncate">{m.reason[li]}</span>
                  <span className="num shrink-0">{m.at.slice(5)}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PanelShell>
  );
}
