'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { IconCheck, IconTruck } from '@/components/icons';
import { Bread, DemoTag, Kicker, Price } from '@/components/ui';
import { fmtNum } from '@/lib/i18n';
import { catSignal, cycleSignal } from '@/lib/signal';

const SHIP = [
  { id: 'standard', key: 'co.ship_standard', price: 45000 },
  { id: 'express', key: 'co.ship_express', price: 85000 },
  { id: 'tipax', key: 'co.ship_tipax', price: 120000 },
];
const PAY = ['co.pay_gateway', 'co.pay_transfer', 'co.pay_cod'];

export default function CheckoutPage() {
  const { t, lang, cartLines, cartSubtotal, clearCart, hydrated } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const router = useRouter();
  const [ship, setShip] = useState('express');
  const [pay, setPay] = useState(0);
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', postal: '' });

  const shipRow = SHIP.find(s => s.id === ship)!;
  const total = cartSubtotal + shipRow.price;
  const valid = form.name.trim().length > 2 && /^0?9\d{9}$/.test(form.phone.replace(/\s/g, '')) &&
    form.address.trim().length > 6 && form.city.trim().length > 1 && terms;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    clearCart();
    const num = `DL-${new Date().getFullYear().toString().slice(2)}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-0001`;
    /* static export: the result page is pre-rendered for a fixed number, the real one rides along in the query */
    router.push(`/order/DL-261219-0001?paid=${pay === 0 ? '1' : '0'}&n=${encodeURIComponent(num)}`);
  };

  if (hydrated && cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-[32px] font-bold">{t('cart.empty')}</h1>
        <p className="mt-2 text-[14.5px] text-ink-2">{t('cart.empty_sub')}</p>
        <Link href="/catalog" className="mt-6 inline-flex h-11 items-center rounded-(--r-sm) bg-accent px-5 text-[14px] font-semibold text-accent-ink">
          {t('nav.catalog')}
        </Link>
      </div>
    );
  }

  const field = (id: keyof typeof form, label: string, type = 'text', span = '') => (
    <label className={`block ${span}`}>
      <span className="mb-1.5 block text-[12px] font-medium text-ink-2">
        {label}
        {touched && !form[id].trim() && <span className="ms-1.5 text-err">· {t('co.required')}</span>}
      </span>
      <input
        type={type}
        value={form[id]}
        onChange={e => setForm(f => ({ ...f, [id]: e.target.value }))}
        className={`h-11 w-full rounded-(--r-sm) border bg-surface px-3.5 text-[14px] text-ink transition-colors focus:outline-none ${touched && !form[id].trim() ? 'border-err' : 'border-rule focus:border-accent'}`}
      />
    </label>
  );

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      <Bread items={[{ label: t('nav.shop'), href: '/' }, { label: t('nav.cart'), href: '/cart' }, { label: t('co.title') }]} />
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Kicker signal="green">{t('co.title')}</Kicker>
          <h1 className="font-display text-[clamp(30px,4.4vw,52px)] font-bold leading-none tracking-[-0.015em]">{t('co.title')}</h1>
        </div>
        <DemoTag />
      </div>

      <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-[1fr_400px] lg:items-start">
        <div className="space-y-4">
          {/* contact */}
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">
                <span className="sig-dot-blue inline-block h-1.5 w-1.5 rounded-full" />{t('co.contact')}
              </h2>
              <span className="text-[11.5px] text-ink-3">{t('co.guest')}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {field('name', t('co.name'))}
              {field('phone', t('co.phone'), 'tel')}
              {field('address', t('co.address'), 'text', 'sm:col-span-2')}
              {field('city', t('co.city'))}
              {field('postal', t('co.postal'))}
            </div>
          </section>

          {/* delivery */}
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="mb-4 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">
              <span className="sig-dot-green inline-block h-1.5 w-1.5 rounded-full" />{t('co.delivery')}
            </h2>
            <div className="grid gap-2.5">
              {SHIP.map((s, i) => (
                <button key={s.id} type="button" onClick={() => setShip(s.id)} aria-pressed={ship === s.id}
                  className={`flex items-center justify-between gap-4 rounded-(--r-md) border px-4 py-3.5 text-start transition-colors ${ship === s.id ? `sig-plate sig-plate-${cycleSignal(i + 1)}` : 'border-rule bg-bg hover:border-rule-strong'}`}>
                  <span className="flex items-center gap-3">
                    <span className={`grid h-4 w-4 place-items-center rounded-full ${ship === s.id ? `sig-dot-${cycleSignal(i + 1)}` : 'border border-rule-strong'}`}>
                      {ship === s.id && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                    <span className="flex items-center gap-2 text-[14px] font-medium text-ink">
                      <IconTruck size={17} className="text-ink-3" />
                      {t(s.key)}
                    </span>
                  </span>
                  <span className="num text-[13px] text-ink-2">{lang === 'fa' ? s.price.toLocaleString('fa-IR') + ' تومان' : s.price.toLocaleString('en-US') + ' T'}</span>
                </button>
              ))}
            </div>
          </section>

          {/* payment */}
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">{t('co.payment')}</h2>
            <div className="grid gap-2.5">
              {PAY.map((k, i) => (
                <button key={k} type="button" onClick={() => setPay(i)} aria-pressed={pay === i}
                  className={`flex items-center gap-3 rounded-(--r-md) border px-4 py-3.5 text-start transition-colors ${pay === i ? `sig-plate sig-plate-${cycleSignal(i + 2)}` : 'border-rule bg-bg hover:border-rule-strong'}`}>
                  <span className={`grid h-4 w-4 place-items-center rounded-full ${pay === i ? `sig-dot-${cycleSignal(i + 2)}` : 'border border-rule-strong'}`}>
                    {pay === i && <span className="h-2 w-2 rounded-full bg-white" />}
                  </span>
                  <span className="text-[14px] font-medium text-ink">{t(k)}</span>
                </button>
              ))}
            </div>
            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[13px] text-ink-2">
              <input type="checkbox" checked={terms} onChange={e => setTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--accent)]" />
              <span>
                {t('co.terms')}
                {touched && !terms && <span className="ms-1.5 text-err">· {t('co.required')}</span>}
              </span>
            </label>
          </section>
        </div>

        {/* summary */}
        <aside className="rounded-(--r-lg) border border-rule-strong bg-surface p-5 lg:sticky lg:top-24">
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
            <span className="sig-dot-yellow inline-block h-1.5 w-1.5 rounded-full" />{t('co.summary')}
          </p>
          <ul className="mt-4 space-y-2.5">
            {cartLines.map(({ product: p, qty }) => (
              <li key={p.mpn} className="flex items-start justify-between gap-3 text-[13px]">
                <span className="min-w-0">
                  <span className={`mpn block truncate text-[11.5px] sig-${catSignal(p.category)}`}>{p.mpn}</span>
                  <span className="block truncate text-ink-2">{p.name[li]}</span>
                </span>
                <span className="num shrink-0 text-ink-2">×{fmtNum(qty, lang)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2.5 border-t border-rule pt-4 text-[13.5px]">
            <div className="flex justify-between"><dt className="text-ink-2">{t('cart.subtotal')}</dt><dd className="num text-ink">{lang === 'fa' ? cartSubtotal.toLocaleString('fa-IR') + ' تومان' : cartSubtotal.toLocaleString('en-US') + ' T'}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-2">{t('cart.shipping')}</dt><dd className="num text-ink">{lang === 'fa' ? shipRow.price.toLocaleString('fa-IR') + ' تومان' : shipRow.price.toLocaleString('en-US') + ' T'}</dd></div>
          </dl>
          <div className="mt-4 flex items-center justify-between border-t border-rule pt-4">
            <span className="text-[13px] font-semibold">{t('cart.grand')}</span>
            <Price value={total} size="lg" />
          </div>
          <button type="submit"
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-(--r-sm) bg-green text-[14px] font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.99]">
            <IconCheck size={17} />
            {t('co.place')}
          </button>
          <p className="mt-3 text-center text-[11.5px] text-ink-3">{t('cart.demo_note')}</p>
        </aside>
      </form>
    </div>
  );
}
