'use client';

import Link from 'next/link';
import { useApp } from '@/components/app-provider';
import { IconArrow, IconDoc, IconPin, IconTruck, IconWarn } from '@/components/icons';
import { Kicker } from '@/components/ui';
import { cycleSignal } from '@/lib/signal';

type Slide = { id: string; icon: React.ReactNode; title: string; sub: string; body: string[] };

const COPY: { en: Slide[]; fa: Slide[] } = {
  en: [
    { id: 'faq', icon: <IconDoc size={22} />, title: 'Questions, answered', sub: 'How ordering, stock and part numbers work here.',
      body: ['Search by manufacturer part number, a brand, or a plain description — the catalog matches all three.',
             'Stock is counted from a ledger: every receipt, sale and count adjustment writes a movement, and the number you see is the sum of those rows.',
             'Minimum order quantities (MOQ) are shown next to the quantity stepper. Reels and trays are sold whole.',
             'This site is a design preview: nothing is charged, and no order leaves the page.'] },
    { id: 'shipping', icon: <IconTruck size={22} />, title: 'Shipping', sub: 'Three ways out of the warehouse.',
      body: ['Standard post — 3–5 working days, flat 45,000 T.',
             'Pishtaz express — 1–2 working days, 85,000 T.',
             'Tipax — same day in Tehran, 120,000 T.',
             'Orders above 2,000,000 T ship free. Tracking codes appear on the order page once packed.'] },
    { id: 'returns', icon: <IconWarn size={22} />, title: 'Returns', sub: 'Unopened parts, 7 days, no questions.',
      body: ['Cut tape, programmed parts and soldered components cannot be returned.',
             'Report a wrong or damaged part within 48 hours of delivery and a replacement is sent at our cost.',
             'Refunds go back to the payment method used, within 3 working days of the return being checked in.'] },
    { id: 'contact', icon: <IconPin size={22} />, title: 'Contact', sub: 'A person, not a ticket queue.',
      body: ['hello@dala.example · +98 21 0000 0000',
             'Saturday to Wednesday, 9:00–17:00.',
             'Warehouse visits by appointment only — the parts counter is on the ground floor.'] },
    { id: 'about', icon: <IconArrow size={22} />, title: 'About Dala', sub: 'Parts, drawn and counted.',
      body: ['Dala is a component supply desk for people who build boards: a catalog built around part numbers, not marketing copy.',
             'Every part is drawn on the page from its schematic role — resistor, capacitor, chip, crystal, LED, connector — instead of a stock photo.',
             'The six live models in the header come from a particle engine that draws each part as it is used, not as it is photographed.'] },
  ],
  fa: [
    { id: 'faq', icon: <IconDoc size={22} />, title: 'پرسش‌های رایج', sub: 'سفارش، موجودی و شماره‌ی فنی اینجا چطور کار می‌کند.',
      body: ['با شماره‌ی فنی سازنده، نام برند یا توضیح ساده جست‌وجو کن — کاتالوگ هر سه را تطبیق می‌دهد.',
             'موجودی از دفتر گردش شمرده می‌شود: هر رسید، فروش و اصلاح شمارش یک گردش ثبت می‌کند و عددی که می‌بینی جمع همان ردیف‌هاست.',
             'حداقل سفارش (MOQ) کنار دکمه‌ی تعداد نوشته شده؛ ریل و سینی کامل فروخته می‌شود.',
             'این سایت پیش‌نمایش طراحی است: هیچ مبلغی کم نمی‌شود و هیچ سفارشی از صفحه بیرون نمی‌رود.'] },
    { id: 'shipping', icon: <IconTruck size={22} />, title: 'ارسال', sub: 'سه روش از انبار بیرون.',
      body: ['پست عادی — ۳ تا ۵ روز کاری، ۴۵٬۰۰۰ تومان ثابت.',
             'پیشتاز — ۱ تا ۲ روز کاری، ۸۵٬۰۰۰ تومان.',
             'تیپاکس — همان روز در تهران، ۱۲۰٬۰۰۰ تومان.',
             'سفارش‌های بالای ۲٬۰۰۰٬۰۰۰ تومان رایگان ارسال می‌شوند. کد رهگیری بعد از بسته‌بندی در صفحه‌ی سفارش می‌آید.'] },
    { id: 'returns', icon: <IconWarn size={22} />, title: 'مرجوعی', sub: 'قطعه‌ی بازنشده، ۷ روز، بدون بهانه.',
      body: ['ریل بریده‌شده، قطعه‌ی پروگرام‌شده و لحیم‌شده قابل مرجوع نیست.',
             'اگر قطعه اشتباه یا آسیب‌دیده رسید، تا ۴۸ ساعت پس از تحویل اطلاع بده تا جایگزین با هزینه‌ی ما ارسال شود.',
             'بازگشت پول به همان روش پرداخت، تا ۳ روز کاری پس از بررسی مرجوعی.'] },
    { id: 'contact', icon: <IconPin size={22} />, title: 'تماس', sub: 'با آدم حرف بزن، نه با صف تیکت.',
      body: ['hello@dala.example · ۰۲۱ ۰۰۰۰ ۰۰۰۰',
             'شنبه تا چهارشنبه، ۹ تا ۱۷.',
             'بازدید انبار فقط با قرار قبلی — پیشخوان قطعات در طبقه‌ی همکف است.'] },
    { id: 'about', icon: <IconArrow size={22} />, title: 'درباره‌ی دالا', sub: 'قطعات، ترسیم‌شده و شمرده‌شده.',
      body: ['دالا یک پیشخوان تأمین قطعه برای کسانی است که برد می‌سازند: کاتالوگی حول شماره‌ی فنی، نه متن تبلیغاتی.',
             'هر قطعه از نقش شماتیکش ترسیم می‌شود — مقاومت، خازن، تراشه، کریستال، LED، کانکتور — نه از عکس استوک.',
             'شش مدل زنده‌ی هدر از موتور ذراتی می‌آیند که قطعه را همان‌طور که استفاده می‌شود رسم می‌کند، نه همان‌طور که عکاسی می‌شود.'] },
  ],
};

export function InfoView({ slug }: { slug: string }) {
  const { t, lang } = useApp();
  const slides = COPY[lang === 'fa' ? 'fa' : 'en'];
  const slide = slides.find(s => s.id === slug) ?? slides[0];

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-6 lg:px-8">
      <Kicker signal="yellow">{t('foot.help')}</Kicker>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {slides.map((s, i) => (
          <Link key={s.id} href={`/info/${s.id}`}
            className={`inline-flex h-9 items-center rounded-(--r-sm) border px-3 text-[12.5px] font-medium transition-colors ${s.id === slide.id ? `sig-plate sig-plate-${cycleSignal(i)}` : 'border-rule bg-surface text-ink-2 hover:border-rule-strong hover:text-ink'}`}>
            {s.title}
          </Link>
        ))}
      </div>

      <article className="mt-6 rounded-(--r-xl) border border-rule bg-surface p-6 sm:p-10">
        <div className="flex items-start gap-4">
          <span className="sig-plate sig-plate-blue grid h-12 w-12 shrink-0 place-items-center rounded-(--r-md)">
            {slide.icon}
          </span>
          <div>
            <h1 className="font-display text-[clamp(28px,4vw,44px)] font-bold leading-none tracking-[-0.015em]">{slide.title}</h1>
            <p className="mt-2 text-[14.5px] text-ink-2">{slide.sub}</p>
          </div>
        </div>
        <ul className="mt-8 space-y-3.5">
          {slide.body.map((line, i) => (
            <li key={i} className="flex gap-3.5 border-t border-rule pt-3.5 text-[14px] leading-relaxed text-ink-2 first:border-t-0 first:pt-0">
              <span className={`num mt-0.5 shrink-0 text-[11px] sig-${cycleSignal(i)}`}>{String(i + 1).padStart(2, '0')}</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap gap-2.5">
          <Link href="/catalog" className="inline-flex h-11 items-center gap-2 rounded-(--r-sm) bg-accent px-5 text-[14px] font-semibold text-accent-ink">
            {t('nav.catalog')}
            <IconArrow size={16} className="rtl:-scale-x-100" />
          </Link>
          <Link href="/" className="inline-flex h-11 items-center rounded-(--r-sm) border border-rule bg-bg px-5 text-[13.5px] font-medium text-ink-2 hover:border-rule-strong hover:text-ink">
            {t('adm.view_shop')}
          </Link>
        </div>
      </article>
    </div>
  );
}
