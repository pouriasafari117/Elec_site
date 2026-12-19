# Elec_site — پیش‌نمایش فروشگاه قطعات الکترونیکی «Dala»

فاز ۱ (طراحی) از بریف `ELECTRONICS_STORE_FINAL_BLUEPRINT`: یک پیش‌نمایش کامل و تعاملی از فروشگاه، پنل کاربر و پنل مدیریت — دو زبانه (EN/FA · RTL/LTR)، با تم لایت/دارک و ترنزیشن View Transitions. همه‌ی داده‌ها Mock است و هیچ دیتابیس/API/پرداخت واقعی وجود ندارد.

- 📐 **تصمیم‌های طراحی، پالت، فونت و فرض‌ها:** [`DESIGN_BRIEF.md`](./DESIGN_BRIEF.md)
- 🖼 **آنچه ساخته شده، مسیرها و راهنمای بازبینی:** [`DESIGN_PREVIEW.md`](./DESIGN_PREVIEW.md)

## اجرا

```bash
npm install
npm run dev            # http://localhost:3000
npm run build && npm start
npm run build:pages    # خروجی استاتیک GitHub Pages در ./docs (+ scripts/pages-post.mjs)
```

**پیش‌نمایش آنلاین:** <https://pouriasafari117.github.io/Elec_site/> (از برنچ `arena/b21eb9ed-elec-site`، پوشه‌ی `/docs`).

نیازمندی: Node 20+ (با Node 22 تست شده). هیچ متغیر محیطی یا سکرت لازم نیست.

## نقشه‌ی سریع

| بخش | مسیرها |
|---|---|
| فروشگاه | `/` · `/catalog` · `/product/[mpn]` · `/cart` · `/checkout` · `/order/[number]` |
| پنل کاربر | `/account` · `/account/orders` · `/account/orders/[number]` · `/account/addresses` · `/account/settings` |
| پنل مدیریت | `/admin` · `/admin/products` · `/admin/inventory` · `/admin/orders` · `/admin/orders/[number]` · `/admin/settings` |
| اطلاعات | `/info/faq` · `/info/shipping` · `/info/returns` · `/info/contact` · `/info/about` |

## ساختار کد

```
app/            صفحات App Router (هر مسیر یک پوشه)
components/     site-chrome (هدر/فوتر/دراور) · hero + viz-object (مدل زنده) · ui · panel-shell · toggles · icons
lib/            data.ts (Mock) · i18n.ts (دیکشنری EN/FA) · viz/ (موتور ذرات و مدل‌ها)
```

## وضعیت فاز

- ✅ فاز ۱ — طراحی و پیش‌نمایش: کامل؛ منتظر تأیید انسانی.
- ⛔ فاز ۲ — بک‌اند (DB، API، احراز هویت، پرداخت): **شروع نشده** و تا تأیید صریح طراحی آغاز نمی‌شود (طبق بریف).

## تست‌شده

`npx tsc --noEmit` بدون خطا · `npm run build` سبز · همه‌ی مسیرها در Chromium headless بدون خطای کنسول · جریان خرید سرتاسری · بدون سرریز افقی در ۳۹۰px.
