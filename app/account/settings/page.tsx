'use client';

import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconCheck, IconUser } from '@/components/icons';

export default function AccountSettings() {
  const { t, lang, toastWith } = useApp();
  const [saved, setSaved] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    toastWith(t('adm.saved'));
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <PanelShell kind="account" nav={panelNav('account', t)} title={t('acc.settings')} subtitle={lang === 'fa' ? 'اطلاعات حساب و وضعیت نشست.' : 'Account details and session state.'}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[1fr_300px]">
        <form onSubmit={save} className="rounded-(--r-lg) border border-rule bg-surface p-5">
          <div className="flex items-center gap-3 border-b border-rule pb-4">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-rule bg-bg text-ink-2"><IconUser size={22} /></span>
            <div>
              <p className="text-[15px] font-semibold text-ink">Sara Ahmadi</p>
              <p className="text-[12px] text-ink-3">{t('acc.member_since')} · 2025-03</p>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-medium text-ink-2">{t('co.name')}</span>
              <input defaultValue="Sara Ahmadi" className="h-11 w-full rounded-(--r-sm) border border-rule bg-bg px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[12px] font-medium text-ink-2">{t('co.phone')}</span>
              <input defaultValue="0912 000 0000" dir="ltr" className="num h-11 w-full rounded-(--r-sm) border border-rule bg-bg px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-[12px] font-medium text-ink-2">{t('adm.contact_email')}</span>
              <input defaultValue="sara@example.com" dir="ltr" className="h-11 w-full rounded-(--r-sm) border border-rule bg-bg px-3.5 text-[14px] text-ink focus:border-accent focus:outline-none" />
            </label>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[13.5px] font-semibold text-accent-ink">
              {saved ? <IconCheck size={16} /> : null}
              {t('adm.save')}
            </button>
            <span className="text-[11.5px] text-ink-3">{t('cart.demo_note')}</span>
          </div>
        </form>

        <aside className="space-y-4">
          <section className="rounded-(--r-lg) border border-rule bg-surface p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-3">{t('acc.security')}</p>
            <dl className="mt-3 space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-3"><dt className="text-ink-2">{lang === 'fa' ? 'ورود با' : 'Sign-in'}</dt><dd className="text-ink">{lang === 'fa' ? 'موبایل + کد یک‌بارمصرف' : 'Mobile + OTP'}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink-2">{lang === 'fa' ? 'نشست فعال' : 'Active sessions'}</dt><dd className="num text-ink">{lang === 'fa' ? '۱' : '1'}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-ink-2">{lang === 'fa' ? 'آخرین ورود' : 'Last sign-in'}</dt><dd className="num text-ink">2026-12-18 09:12</dd></div>
            </dl>
          </section>
          <button type="button" className="h-11 w-full rounded-(--r-sm) border border-rule bg-surface text-[13.5px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
            {t('acc.logout')}
          </button>
        </aside>
      </div>
    </PanelShell>
  );
}
