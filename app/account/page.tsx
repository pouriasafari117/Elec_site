'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconArrow, IconBox, IconCheck, IconPin, IconTruck } from '@/components/icons';
import { StatusPill } from '@/components/ui';
import { ADDRESSES, ORDERS, PRODUCTS } from '@/lib/data';
import { SIGNALS, catSignal, cycleSignal } from '@/lib/signal';
import { fmtDate } from '@/lib/i18n';

export default function AccountOverview() {
  const { t, lang, hydrated } = useApp();
  const li = lang === 'fa' ? 1 : 0;

  const myOrders = ORDERS.filter(o => o.customer[0] === 'Sara Ahmadi');
  const spent = myOrders.filter(o => o.payment === 'paid').reduce((s, o) => s + o.total, 0);
  const activeOrders = myOrders.filter(o => o.status !== 'delivered' && o.status !== 'canceled').length;

  return (
    <PanelShell kind="account" nav={panelNav('account', t)} title={t('acc.overview')}
      subtitle={lang === 'fa' ? 'خوش آمدی، سارا. نگاهی به سفارش‌ها و نشانی‌هایت.' : 'Good to see you, Sara. Here are your orders and addresses.'}>
      {/* stat strip — receipts, not cards */}
      <div className="grid gap-px overflow-hidden rounded-(--r-lg) border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t('acc.spent'), value: lang === 'fa' ? spent.toLocaleString('fa-IR') + ' ت' : spent.toLocaleString('en-US') + ' T', hint: t('foot.shop') },
          { label: t('acc.count'), value: lang === 'fa' ? myOrders.length.toLocaleString('fa-IR') : myOrders.length, hint: t('acc.orders') },
          { label: t('acc.open_ship'), value: lang === 'fa' ? activeOrders.toLocaleString('fa-IR') : activeOrders, hint: t('acc.orders') },
          { label: t('acc.items'), value: lang === 'fa' ? myOrders.reduce((n, o) => n + o.items.length, 0).toLocaleString('fa-IR') : myOrders.reduce((n, o) => n + o.items.length, 0), hint: t('acc.orders') },
        ].map((s, i) => (
          <div key={s.label} className="bg-surface px-5 py-4">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">
              <span className={`sig-dot-${cycleSignal(i)} inline-block h-1.5 w-1.5 rounded-full`} />
              {String(i + 1).padStart(2, '0')} · {s.label}
            </p>
            <p className={`num mt-2 text-[26px] font-medium leading-none sig-${cycleSignal(i)}`}>{s.value}</p>
            <p className="mt-1.5 text-[11.5px] text-ink-3">{s.hint}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* recent orders */}
        <section className="rounded-(--r-lg) border border-rule bg-surface">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.recent')}</h2>
            <Link href="/account/orders" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-accent hover:underline">
              {t('acc.view_all')} <IconArrow size={14} className="rtl:-scale-x-100" />
            </Link>
          </div>
          <ul className="divide-y divide-rule">
            {myOrders.slice(0, 4).map((o, i) => (
              <li key={o.number}>
                <Link href={`/account/orders/${o.number}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-surface-2">
                  <div className="min-w-0 flex-1">
                    <p className={`mpn text-[12.5px] font-medium sig-${cycleSignal(i)}`}>{o.number}</p>
                    <p className="mt-1 truncate text-[13.5px] text-ink-2">
                      {o.items.map(it => it.name[li]).join(' · ')}
                    </p>
                  </div>
                  <span className="text-[12px] text-ink-3">{fmtDate(o.date, lang)}</span>
                  <StatusPill kind="order" value={o.status} />
                  <p className="num w-[110px] text-end text-[13.5px] font-medium text-ink">{lang === 'fa' ? o.total.toLocaleString('fa-IR') + ' T' : o.total.toLocaleString('en-US') + ' T'}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* right column: addresses + BOM */}
        <div className="min-w-0 space-y-5">
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.addresses')}</h2>
              <Link href="/account/addresses" className="text-[12.5px] font-medium text-accent hover:underline">{t('acc.edit')}</Link>
            </div>
            <ul className="mt-4 space-y-3">
              {ADDRESSES.map(a => (
                <li key={a.id} className="flex gap-3 rounded-(--r-md) border border-rule bg-bg px-3.5 py-3">
                  <span className="mt-0.5 shrink-0 text-ink-3"><IconPin size={16} /></span>
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                      {a.label[li]}
                      {a.isDefault && <span className="rounded-(--r-xs) border border-rule px-1.5 py-0.5 text-[10px] font-medium text-ink-3">{t('acc.default')}</span>}
                    </p>
                    <p className="mt-0.5 truncate text-[12.5px] text-ink-2">{a.line[li]}</p>
                    <p className="num mt-0.5 text-[11.5px] text-ink-3">{a.phone}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.bom')}</h2>
            <ul className="mt-3 space-y-2.5">
              {(lang === 'fa' ? ['کنترلر دم موتور', 'برد سنسور رطوبت'] : ['Motor temp controller', 'Humidity sensor node']).map((name, i) => (
                <li key={name} className="flex items-center gap-3 rounded-(--r-md) border border-rule bg-bg px-3.5 py-3">
                  <span className={`sig-plate sig-plate-${SIGNALS[i % 4]} grid h-9 w-9 shrink-0 place-items-center rounded-(--r-sm)`}>
                    <IconBox size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-medium text-ink">{name}</p>
                    <p className="num text-[11.5px] text-ink-3">{(lang === 'fa' ? [14, 6][i].toLocaleString('fa-IR') : [14, 6][i])} {lang === 'fa' ? 'قلم' : 'lines'}</p>
                  </div>
                  <IconArrow size={15} className="text-ink-3 rtl:-scale-x-100" />
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-[11.5px] text-ink-3">
              <IconCheck size={13} className="sig-green" />
              {lang === 'fa' ? 'خروجی BOM بعد از تأیید طراحی اضافه می‌شود' : 'BOM reorder ships after design approval'}
            </p>
          </section>

          <div className="flex items-center gap-3 rounded-(--r-lg) border border-rule bg-surface p-4">
            <span className="sig-plate sig-plate-red grid h-10 w-10 shrink-0 place-items-center rounded-(--r-sm)"><IconTruck size={18} /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium text-ink">{lang === 'fa' ? 'سفارش در مسیر' : 'Order on the way'}</p>
              <p className="mpn text-[11.5px] text-ink-3">{ORDERS.find(o => o.tracking)?.tracking} · {t('acc.track_code')}</p>
            </div>
          </div>
        </div>
      </div>
    </PanelShell>
  );
}
