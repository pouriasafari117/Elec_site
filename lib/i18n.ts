export type Lang = 'en' | 'fa';

export const DEFAULT_LANG: Lang = 'en';

type Dict = Record<string, [string, string]>; /* [en, fa] */

export const T: Dict = {
  /* nav */
  'nav.shop': ['Shop', 'فروشگاه'],
  'nav.catalog': ['Catalog', 'کاتالوگ'],
  'nav.account': ['Account', 'حساب کاربری'],
  'nav.admin': ['Admin', 'مدیریت'],
  'nav.cart': ['Cart', 'سبد خرید'],
  'nav.search': ['Search parts, MPN…', 'جست‌وجوی قطعه، شماره فنی…'],
  'nav.menu': ['Menu', 'منو'],
  'pat.label': ['Paper pattern', 'طرح کاغذ'],
  'pat.traces': ['PCB traces', 'مسیر مسی'],
  'pat.grid': ['Schematic grid', 'گرید شماتیک'],
  'pat.wave': ['Signal wave', 'موج سیگنال'],
  'pat.hint': ['Backdrop pattern — pick the one that feels right', 'طرح پس‌زمینه — هرکدام که بهتر بود همان را نگه دار'],
  'nav.close': ['Close', 'بستن'],

  /* hero */
  'hero.kicker': ['Electronic components, kept in order', 'قطعات الکترونیکی، سرِ جای خود'],
  'hero.title1': ['Every part,', 'هر قطعه،'],
  'hero.title2': ['on the map.', 'روی نقشه.'],
  'hero.sub': ['Search by manufacturer part number, compare specs side by side, and order from stock that is counted twice.', 'با شماره‌ی فنی سازنده جست‌وجو کن، مشخصات را کنار هم بسنج و از موجودی‌ای سفارش بده که دو بار شمرده شده.'],
  'hero.search_label': ['MPN, name or brand', 'شماره فنی، نام یا برند'],
  'hero.search_placeholder': ['Try STM32F103 or NE555…', 'مثلاً STM32F103 یا NE555…'],
  'hero.search_btn': ['Find part', 'پیدا کن'],
  'hero.stat_parts': ['parts in stock', 'قطعه در انبار'],
  'hero.stat_brands': ['brands carried', 'برند فعال'],
  'hero.stat_ship': ['orders shipped today', 'سفارش ارسال‌شده امروز'],
  'hero.model_label': ['Live model', 'مدل زنده'],
  'hero.model_hint': ['Click a component to swap the model', 'برای عوض‌کردن مدل، یک قطعه را انتخاب کن'],
  'hero.fallback': ['Interactive header model — schematic view', 'مدل تعاملی هدر — نمای شماتیک'],
  'hero.drag_hint': ['Drag across the model — the particles heal', 'روی مدل بکش — ذرات ترمیم می‌شوند'],

  /* sections */
  'home.cats_kicker': ['Browse by designator', 'مرور بر اساس شناسه'],
  'home.cats_title': ['Categories', 'دسته‌بندی‌ها'],
  'home.feat_kicker': ['Fresh from the reels', 'تازه از قرقره'],
  'home.feat_title': ['Selected parts', 'قطعات منتخب'],
  'home.feat_all': ['View full catalog', 'مشاهده‌ی کل کاتالوگ'],
  'home.why_kicker': ['Why Dala', 'چرا دالا'],
  'home.why_title': ['Counted twice. Shipped once.', 'دو بار شمرده، یک بار ارسال.'],
  'home.why1_t': ['MPN-first search', 'جست‌وجو با شماره‌ی فنی'],
  'home.why1_d': ['Exact or prefix match on manufacturer part numbers, normalised for case and dashes.', 'تطبیق دقیق یا پیشوندی روی شماره‌ی فنی سازنده، با نرمال‌سازی حروف و خط‌تیره.'],
  'home.why2_t': ['Typed specs, no guesswork', 'مشخصات نوع‌دار، بدون حدس'],
  'home.why2_d': ['Every filterable attribute carries a value and a unit. µF never mixes with nF.', 'هر ویژگی قابل‌فیلتر مقدار و واحد دارد؛ میکروفراد با نانوفاراد قاطی نمی‌شود.'],
  'home.why3_t': ['Stock in a ledger', 'موجودی روی دفتر'],
  'home.why3_d': ['Every change is a movement with a reason and an actor; current quantity is a cached total.', 'هر تغییر یک گردش با دلیل و عامل است؛ مقدار فعلی جمعِ همان دفتر است.'],
  'home.why4_t': ['ESD-safe packing', 'بسته‌بندی ضدالکتریسیته'],
  'home.why4_d': ['ICs ship in anti-static bags with a printed pick list and batch label.', 'آی‌سی‌ها در کیسه‌ی آنتی‌استاتیک با لیست برداشت و برچسب بچ ارسال می‌شوند.'],

  /* product card */
  'prod.add': ['Add to cart', 'افزودن به سبد'],
  'prod.in_stock': ['In stock', 'موجود'],
  'prod.low': ['Low stock', 'موجودی کم'],
  'prod.out': ['Out of stock', 'ناموجود'],
  'prod.draft': ['Draft', 'پیش‌نویس'],
  'prod.moq': ['MOQ', 'حداقل سفارش'],
  'prod.view': ['View part', 'مشاهده‌ی قطعه'],
  'prod.specs': ['Specifications', 'مشخصات فنی'],
  'prod.datasheet': ['Datasheet', 'دیتاشیت'],
  'prod.added': ['Added', 'افزوده‌شده'],
  'prod.qty': ['Qty', 'تعداد'],
  'prod.from': ['from', 'از'],
  'prod.stock_qty': ['in stock', 'در انبار'],
  'prod.added_toast': ['Added to cart', 'به سبد اضافه شد'],

  /* catalog */
  'cat.title': ['Catalog', 'کاتالوگ'],
  'cat.sub': ['Filter by category, brand, mounting and availability.', 'بر اساس دسته، برند، نوع نصب و موجودی فیلتر کنید.'],
  'cat.filters': ['Filters', 'فیلترها'],
  'cat.category': ['Category', 'دسته‌بندی'],
  'cat.brand': ['Brand', 'برند'],
  'cat.mounting': ['Mounting', 'نوع نصب'],
  'cat.availability': ['Availability', 'موجودی'],
  'cat.available_only': ['In stock only', 'فقط موجودها'],
  'cat.sort': ['Sort', 'مرتب‌سازی'],
  'cat.sort_new': ['Newest', 'جدیدترین'],
  'cat.sort_price_asc': ['Price ↑', 'قیمت ↑'],
  'cat.sort_price_desc': ['Price ↓', 'قیمت ↓'],
  'cat.sort_stock': ['Stock', 'موجودی'],
  'cat.results': ['results', 'نتیجه'],
  'cat.clear': ['Clear', 'پاک کردن'],
  'cat.all': ['All', 'همه'],
  'cat.empty_title': ['No parts match these filters', 'قطعه‌ای با این فیلترها پیدا نشد'],
  'cat.empty_sub': ['Try clearing a filter or two.', 'یکی دو فیلتر را پاک کنید و دوباره امتحان کنید.'],

  /* cart */
  'cart.title': ['Cart', 'سبد خرید'],
  'cart.empty': ['Your cart is empty', 'سبد خرید خالی است'],
  'cart.empty_sub': ['Search by MPN or browse the catalog to add parts.', 'با شماره‌ی فنی جست‌وجو کنید یا از کاتالوگ قطعه اضافه کنید.'],
  'cart.item': ['Part', 'قطعه'],
  'cart.unit': ['Unit', 'واحد'],
  'cart.qty': ['Qty', 'تعداد'],
  'cart.total': ['Line total', 'جمع ردیف'],
  'cart.remove': ['Remove', 'حذف'],
  'cart.remove_all': ['Empty cart', 'خالی کردن سبد'],
  'cart.subtotal': ['Subtotal', 'جمع جزء'],
  'cart.shipping': ['Shipping', 'ارسال'],
  'cart.shipping_note': ['Calculated at checkout', 'در تسویه‌حساب محاسبه می‌شود'],
  'cart.grand': ['Total', 'جمع نهایی'],
  'cart.checkout': ['Continue to checkout', 'ادامه‌ی تسویه‌حساب'],
  'cart.continue': ['Continue shopping', 'ادامه‌ی خرید'],
  'cart.demo_note': ['Preview only — no order is placed.', 'فقط پیش‌نمایش — سفارشی ثبت نمی‌شود.'],
  'cart.moq_note': ['Rounded up to MOQ', 'به حداقل سفارش گرد شد'],

  /* checkout */
  'co.title': ['Checkout', 'تسویه‌حساب'],
  'co.contact': ['1 · Contact', '۱ · اطلاعات تماس'],
  'co.delivery': ['2 · Delivery', '۲ · ارسال'],
  'co.payment': ['3 · Payment', '۳ · پرداخت'],
  'co.name': ['Full name', 'نام و نام خانوادگی'],
  'co.phone': ['Mobile number', 'شماره موبایل'],
  'co.address': ['Address', 'نشانی'],
  'co.city': ['City', 'شهر'],
  'co.postal': ['Postal code', 'کد پستی'],
  'co.ship_standard': ['Standard post — 3–5 days', 'پست عادی — ۳ تا ۵ روز'],
  'co.ship_express': ['Pishtaz express — 1–2 days', 'پست پیشتاز — ۱ تا ۲ روز'],
  'co.ship_tipax': ['Tipax — same day in Tehran', 'تیپاکس — همان‌روز در تهران'],
  'co.pay_gateway': ['Online payment (sandbox)', 'پرداخت آنلاین (آزمایشی)'],
  'co.pay_transfer': ['Bank transfer with receipt', 'کارت‌به‌کارت با رسید'],
  'co.pay_cod': ['Pay on delivery', 'پرداخت در محل'],
  'co.terms': ['I accept the purchase terms and return policy.', 'قوانین خرید و مرجوعی را می‌پذیرم.'],
  'co.place': ['Place order', 'ثبت سفارش'],
  'co.summary': ['Order summary', 'خلاصه‌ی سفارش'],
  'co.guest': ['Checking out as guest — no account needed.', 'خرید به‌عنوان مهمان — بدون نیاز به حساب.'],
  'co.required': ['Required', 'الزامی'],

  /* order result */
  'res.ok_title': ['Order recorded', 'سفارش ثبت شد'],
  'res.ok_sub': ['This is a preview — nothing was charged.', 'این یک پیش‌نمایش است — مبلغی دریافت نشد.'],
  'res.number': ['Order number', 'شماره سفارش'],
  'res.status': ['Status', 'وضعیت'],
  'res.pay': ['Payment', 'پرداخت'],
  'res.total': ['Total', 'جمع'],
  'res.track': ['Track this order', 'پیگیری این سفارش'],
  'res.back': ['Back to shop', 'بازگشت به فروشگاه'],
  'res.await_pay': ['Awaiting payment', 'در انتظار پرداخت'],
  'res.paid': ['Paid', 'پرداخت‌شده'],

  /* account */
  'acc.title': ['Account', 'حساب کاربری'],
  'acc.hello': ['Good to see you,', 'خوش آمدی،'],
  'acc.overview': ['Overview', 'نمای کلی'],
  'acc.orders': ['Orders', 'سفارش‌ها'],
  'acc.addresses': ['Addresses', 'نشانی‌ها'],
  'acc.settings': ['Settings', 'تنظیمات'],
  'acc.recent': ['Recent orders', 'سفارش‌های اخیر'],
  'acc.view_all': ['All orders', 'همه‌ی سفارش‌ها'],
  'acc.spent': ['Total spent (12 mo)', 'مجموع خرید (۱۲ ماه)'],
  'acc.count': ['Orders (12 mo)', 'سفارش‌ها (۱۲ ماه)'],
  'acc.open_ship': ['In transit', 'در مسیر'],
  'acc.bom': ['Saved BOMs', 'لیست‌های قطعات'],
  'acc.default': ['Default', 'پیش‌فرض'],
  'acc.edit': ['Edit', 'ویرایش'],
  'acc.add_addr': ['Add address', 'افزودن نشانی'],
  'acc.profile': ['Profile', 'مشخصات'],
  'acc.security': ['Sign-in & security', 'ورود و امنیت'],
  'acc.logout': ['Sign out', 'خروج'],
  'acc.member_since': ['Member since', 'عضو از'],
  'acc.tab_order_details': ['Order details', 'جزئیات سفارش'],
  'acc.back_orders': ['Back to orders', 'بازگشت به سفارش‌ها'],
  'acc.track_code': ['Tracking code', 'کد رهگیری'],
  'acc.ship_method': ['Shipping', 'روش ارسال'],
  'acc.items': ['Items', 'اقلام'],

  /* admin */
  'adm.title': ['Admin', 'پنل مدیریت'],
  'adm.dashboard': ['Dashboard', 'داشبورد'],
  'adm.products': ['Products', 'محصولات'],
  'adm.inventory': ['Inventory', 'موجودی'],
  'adm.orders': ['Orders', 'سفارش‌ها'],
  'adm.settings': ['Settings', 'تنظیمات'],
  'adm.today': ['Today', 'امروز'],
  'adm.revenue': ['Revenue (month)', 'فروش (ماه)'],
  'adm.new_orders': ['New orders', 'سفارش‌های جدید'],
  'adm.needs_action': ['Needs action', 'نیازمند اقدام'],
  'adm.low_stock': ['Low stock', 'موجودی کم'],
  'adm.sales': ['Sales, last 12 months', 'فروش ۱۲ ماه گذشته'],
  'adm.sales_unit': ['Million Toman', 'میلیون تومان'],
  'adm.action_queue': ['Action queue', 'صف اقدام'],
  'adm.review_payment': ['Review payment', 'بررسی پرداخت'],
  'adm.pack': ['Pack', 'بسته‌بندی'],
  'adm.restock': ['Restock', 'شارژ موجودی'],
  'adm.products_title': ['Products', 'محصولات'],
  'adm.add_product': ['Add product', 'افزودن محصول'],
  'adm.edit_product': ['Edit product', 'ویرایش محصول'],
  'adm.mpn': ['MPN', 'شماره فنی'],
  'adm.name': ['Name', 'نام'],
  'adm.category': ['Category', 'دسته'],
  'adm.price': ['Price', 'قیمت'],
  'adm.stock': ['Stock', 'موجودی'],
  'adm.status': ['Status', 'وضعیت'],
  'adm.actions': ['Actions', 'عملیات'],
  'adm.save': ['Save changes', 'ذخیره‌ی تغییرات'],
  'adm.cancel': ['Cancel', 'انصراف'],
  'adm.saved': ['Saved (preview)', 'ذخیره شد (پیش‌نمایش)'],
  'adm.basic': ['Basic info', 'اطلاعات پایه'],
  'adm.specs': ['Specifications', 'مشخصات فنی'],
  'adm.pkg': ['Package', 'بسته'],
  'adm.mount': ['Mounting', 'نصب'],
  'adm.moq': ['MOQ', 'حداقل سفارش'],
  'adm.brief': ['Short description', 'توضیح کوتاه'],
  'adm.inventory_title': ['Stock ledger', 'دفتر موجودی'],
  'adm.ledger': ['Movements', 'گردش‌ها'],
  'adm.adjust': ['Adjust stock', 'اصلاح موجودی'],
  'adm.delta': ['Change (+/−)', 'تغییر (+/−)'],
  'adm.reason': ['Reason', 'دلیل'],
  'adm.actor': ['Actor', 'عامل'],
  'adm.when': ['When', 'زمان'],
  'adm.low_only': ['Low / out only', 'فقط کم / ناموجود'],
  'adm.orders_title': ['Orders', 'سفارش‌ها'],
  'adm.customer': ['Customer', 'مشتری'],
  'adm.date': ['Date', 'تاریخ'],
  'adm.total': ['Total', 'جمع'],
  'adm.payment': ['Payment', 'پرداخت'],
  'adm.order_detail': ['Order detail', 'جزئیات سفارش'],
  'adm.mark_paid': ['Mark paid', 'ثبت پرداخت'],
  'adm.set_processing': ['Start processing', 'شروع پردازش'],
  'adm.set_shipped': ['Mark shipped', 'ثبت ارسال'],
  'adm.set_delivered': ['Mark delivered', 'ثبت تحویل'],
  'adm.tracking': ['Tracking code', 'کد رهگیری'],
  'adm.settings_title': ['Store settings', 'تنظیمات فروشگاه'],
  'adm.store_name': ['Store name', 'نام فروشگاه'],
  'adm.currency': ['Currency', 'واحد پول'],
  'adm.ship_flat': ['Flat shipping fee', 'هزینه‌ی ثابت ارسال'],
  'adm.free_from': ['Free shipping from', 'ارسال رایگان از'],
  'cart.free': ['Free', 'رایگان'],
  'adm.brand': ['Brand', 'برند'],
  'adm.saved_toast': ['Saved (preview only)', 'ذخیره شد (فقط پیش‌نمایش)'],
  'adm.contact_email': ['Contact email', 'ایمیل تماس'],
  'adm.contact_phone': ['Contact phone', 'تلفن تماس'],
  'adm.demo_banner': ['Design preview — mock data, no backend.', 'پیش‌نمایش طراحی — داده‌ی نمایشی، بدون بک‌اند.'],
  'adm.view_shop': ['View shop', 'مشاهده‌ی فروشگاه'],

  /* status labels */
  'st.pending_payment': ['Pending payment', 'در انتظار پرداخت'],
  'st.confirmed': ['Confirmed', 'تأییدشده'],
  'st.processing': ['Processing', 'در حال پردازش'],
  'st.shipped': ['Shipped', 'ارسال‌شده'],
  'st.delivered': ['Delivered', 'تحویل‌شده'],
  'st.canceled': ['Canceled', 'لغوشده'],
  'pay.initiated': ['Initiated', 'آغازشده'],
  'pay.pending_review': ['Pending review', 'در انتظار بررسی'],
  'pay.paid': ['Paid', 'پرداخت‌شده'],
  'pay.failed': ['Failed', 'ناموفق'],
  'pay.refunded': ['Refunded', 'بازگشت‌داده'],

  /* footer */
  'foot.tag': ['Parts, drawn and counted.', 'قطعات، ترسیم‌شده و شمرده‌شده.'],
  'foot.shop': ['Shop', 'فروشگاه'],
  'foot.help': ['Help', 'راهنما'],
  'foot.about': ['About', 'درباره'],
  'foot.ship': ['Shipping', 'ارسال'],
  'foot.returns': ['Returns', 'مرجوعی'],
  'foot.faq': ['FAQ', 'سوالات متداول'],
  'foot.contact': ['Contact', 'تماس'],
  'foot.rights': ['Design preview. Mock data only.', 'پیش‌نمایش طراحی. فقط داده‌ی نمایشی.'],
  'foot.preview': ['Preview: store · account · admin', 'پیش‌نمایش: فروشگاه · حساب · مدیریت'],

  /* common */
  'c.demo': ['Preview data', 'داده‌ی نمایشی'],
  'c.back': ['Back', 'بازگشت'],
  'c.of': ['of', 'از'],
  'c.close': ['Close', 'بستن'],
  'c.more': ['More', 'بیشتر'],
  'c.open': ['Open', 'باز کردن'],
  'c.toman': ['T', 'تومان'],
  'c.theme': ['Theme', 'تم'],
  'c.lang': ['Language', 'زبان'],
  'c.not_found': ['Page not found', 'صفحه پیدا نشد'],
  'c.not_found_sub': ['The route you asked for is not on the schematic.', 'مسیری که خواستید روی نقشه نیست.'],
  'c.go_home': ['Go home', 'رفتن به خانه'],
};

export function makeT(lang: Lang) {
  const i = lang === 'fa' ? 1 : 0;
  return (key: string): string => {
    const row = T[key];
    if (!row) return key;
    return row[i];
  };
}

export function fmtPrice(n: number, lang: Lang): string {
  if (lang === 'fa') return n.toLocaleString('fa-IR') + ' تومان';
  return n.toLocaleString('en-US') + ' T';
}

export function fmtNum(n: number, lang: Lang): string {
  return lang === 'fa' ? n.toLocaleString('fa-IR') : n.toLocaleString('en-US');
}

export function fmtDate(iso: string, lang: Lang): string {
  const d = new Date(iso);
  try {
    return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR-u-ca-persian' : 'en-GB', {
      year: 'numeric', month: 'short', day: 'numeric',
    }).format(d);
  } catch {
    return iso;
  }
}
