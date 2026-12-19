'use client';

import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconCheck } from '@/components/icons';

export default function AdminSettings() {
  const { t, lang, toastWith } = useApp();
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    toastWith(t('adm.saved'));
    setTimeout(() => setSaved(false), 2000);
  };

  const inputCls = 'h-11 w-full rounded-(--r-sm) border border-rule bg-bg px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none';
  const labelCls = 'mb-1.5 block text-[12px] font-medium text-ink-2';

  return (
    <PanelShell kind="admin" nav={panelNav('admin', t)} title={t('adm.settings_title')} subtitle={lang === 'fa' ? 'اطلاعات فروشگاه، ارسال و تماس. این مقادیر در پیش‌نمایش محلی‌اند.' : 'Store, shipping and contact details. Values are local to this preview.'}>
      <form onSubmit={save} className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
        <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
          <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] sig-blue"><span className="sig-dot-blue inline-block h-1.5 w-1.5 rounded-full" />{lang === 'fa' ? 'فروشگاه' : 'Store'}</p>
          <div className="space-y-4">
            <label className="block">
              <span className={labelCls}>{t('adm.store_name')}</span>
              <input defaultValue="Dala — schematic supply" className={inputCls} />
            </label>
            <label className="block">
              <span className={labelCls}>{t('adm.currency')}</span>
              <select defaultValue="IRT" className={inputCls}>
                <option value="IRT">{lang === 'fa' ? 'تومان (IRT)' : 'Toman (IRT)'}</option>
                <option value="IRR">{lang === 'fa' ? 'ریال (IRR)' : 'Rial (IRR)'}</option>
              </select>
            </label>
            <label className="block">
              <span className={labelCls}>{t('adm.contact_email')}</span>
              <input defaultValue="hello@dala.example" dir="ltr" className={inputCls} />
            </label>
            <label className="block">
              <span className={labelCls}>{t('adm.contact_phone')}</span>
              <input defaultValue="+98 21 0000 0000" dir="ltr" className={`num ${inputCls}`} />
            </label>
          </div>
        </section>

        <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
          <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] sig-green"><span className="sig-dot-green inline-block h-1.5 w-1.5 rounded-full" />{t('co.delivery')}</p>
          <div className="space-y-4">
            <label className="block">
              <span className={labelCls}>{t('adm.ship_flat')} · T</span>
              <input defaultValue="45000" dir="ltr" inputMode="numeric" className={`num ${inputCls}`} />
            </label>
            <label className="block">
              <span className={labelCls}>{t('adm.free_from')} · T</span>
              <input defaultValue="2000000" dir="ltr" inputMode="numeric" className={`num ${inputCls}`} />
            </label>
            <div className="rounded-(--r-md) border border-rule bg-bg px-3.5 py-3 text-[12px] leading-relaxed text-ink-3">
              {lang === 'fa'
                ? 'روش‌های ارسال (پست عادی، پیشتاز، تیپاکس) در مرحله‌ی بعد از تأیید طراحی به جدول shipping_methods منتقل می‌شوند.'
                : 'Shipping methods (standard, Pishtaz, Tipax) move to a shipping_methods table in the phase after design approval.'}
            </div>
          </div>
        </section>

        <div className="flex items-center gap-3 lg:col-span-2">
          <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[13.5px] font-semibold text-accent-ink hover:brightness-110">
            {saved ? <IconCheck size={16} /> : null}
            {t('adm.save')}
          </button>
          <span className="text-[11.5px] text-ink-3">{t('cart.demo_note')}</span>
        </div>
      </form>
    </PanelShell>
  );
}
