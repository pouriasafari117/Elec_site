'use client';

import { useState } from 'react';
import { useApp } from '@/components/app-provider';
import { PanelShell, panelNav } from '@/components/panel-shell';
import { IconPin, IconPlus } from '@/components/icons';
import { ADDRESSES } from '@/lib/data';

export default function AccountAddresses() {
  const { t, lang } = useApp();
  const li = lang === 'fa' ? 1 : 0;
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <PanelShell
      kind="account"
      nav={panelNav('account', t)}
      title={t('acc.addresses')}
      subtitle={lang === 'fa' ? 'نشانی‌هایی که در تسویه‌حساب انتخاب می‌شوند.' : 'Addresses offered at checkout.'}
      headerRight={
        <button type="button" className="inline-flex h-10 items-center gap-2 rounded-(--r-sm) bg-accent px-4 text-[13px] font-semibold text-accent-ink">
          <IconPlus size={16} /> {t('acc.add_addr')}
        </button>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        {ADDRESSES.map(a => (
          <article key={a.id} className={`rounded-(--r-lg) border p-5 transition-colors ${a.isDefault ? 'border-accent bg-surface' : 'border-rule bg-surface'}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-(--r-sm) border border-rule bg-bg text-accent">
                  <IconPin size={19} />
                </span>
                <div>
                  <p className="flex items-center gap-2 text-[14.5px] font-semibold text-ink">
                    {a.label[li]}
                    {a.isDefault && (
                      <span className="rounded-(--r-xs) border border-accent px-1.5 py-0.5 text-[10px] font-medium text-accent">{t('acc.default')}</span>
                    )}
                  </p>
                  <p className="num mt-0.5 text-[11.5px] text-ink-3">{a.phone}</p>
                </div>
              </div>
              <button type="button" onClick={() => setEditing(editing === a.id ? null : a.id)}
                className="rounded-(--r-sm) border border-rule px-2.5 py-1.5 text-[12px] font-medium text-ink-2 transition-colors hover:border-rule-strong hover:text-ink">
                {editing === a.id ? t('c.close') : t('acc.edit')}
              </button>
            </div>

            {editing === a.id ? (
              <form className="mt-4 space-y-3" onSubmit={e => { e.preventDefault(); setEditing(null); }}>
                <label className="block">
                  <span className="mb-1 block text-[11.5px] text-ink-3">{t('co.address')}</span>
                  <input defaultValue={a.line[li]} className="h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[11.5px] text-ink-3">{t('co.phone')}</span>
                  <input defaultValue={a.phone} dir="ltr" className="num h-10 w-full rounded-(--r-sm) border border-rule bg-bg px-3 text-[13.5px] text-ink focus:border-accent focus:outline-none" />
                </label>
                <div className="flex gap-2">
                  <button type="submit" className="h-9 rounded-(--r-sm) bg-accent px-4 text-[12.5px] font-semibold text-accent-ink">{t('adm.save')}</button>
                  <button type="button" onClick={() => setEditing(null)} className="h-9 rounded-(--r-sm) border border-rule px-4 text-[12.5px] font-medium text-ink-2">{t('adm.cancel')}</button>
                </div>
              </form>
            ) : (
              <>
                <p className="mt-4 text-[13.5px] leading-relaxed text-ink-2">{a.line[li]}</p>
                {!a.isDefault && (
                  <button type="button" className="mt-4 text-[12.5px] font-medium text-accent hover:underline">
                    {lang === 'fa' ? 'تعیین به‌عنوان پیش‌فرض' : 'Set as default'}
                  </button>
                )}
              </>
            )}
          </article>
        ))}
      </div>
    </PanelShell>
  );
}
