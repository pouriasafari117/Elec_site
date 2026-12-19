/* Mock catalog for the design preview. No real database, no network. */

export type Bio = [string, string]; /* [en, fa] */

export interface Product {
  id: string;
  mpn: string;
  name: Bio;
  brand: string;
  category: CategoryId;
  package: string;
  mounting: 'SMD' | 'THT';
  price: number; /* Toman, integer */
  stock: number;
  moq: number;
  status: 'active' | 'low' | 'out' | 'draft';
  viz: VizId;
  /** Real product photo under /public/products (rev 6) — falls back to the drawn plate if absent. */
  photo?: string;
  brief: Bio;
  specs: { label: Bio; value: string; unit?: string; tone?: 'accent' | 'amber' }[];
  datasheet: string;
  added: string;
}

export type VizId = 'meter' | 'chip' | 'capacitor' | 'led' | 'crystal' | 'board';

export type CategoryId =
  | 'mcu' | 'analog' | 'power' | 'passive' | 'opto' | 'sensor' | 'connector' | 'instrument';

export interface Category {
  id: CategoryId;
  name: Bio;
  code: string; /* schematic designator letter */
  glyph: string;
}

export const CATEGORIES: Category[] = [
  { id: 'mcu', name: ['Microcontrollers', 'میکروکنترلرها'], code: 'U', glyph: 'M7 8h10v8H7z M9 8V5 M11 8V5 M13 8V5 M15 8V5 M9 16v3 M11 16v3 M13 16v3 M15 16v3' },
  { id: 'analog', name: ['Analog & logic ICs', 'آی‌سی آنالوگ و منطق'], code: 'U', glyph: 'M8 6h8v12H8z M10 3v3 M14 3v3 M10 18v3 M14 18v3 M8 10h-3 M8 14h-3 M16 10h3 M16 14h3' },
  { id: 'power', name: ['Power & regulators', 'تغذیه و رگولاتور'], code: 'VR', glyph: 'M5 8h14v8H5z M9 8v-3 M15 8v-3 M5 12H2 M19 12h3' },
  { id: 'passive', name: ['Passives', 'قطعات پسیو'], code: 'R', glyph: 'M3 12h4l1.5-4 2 8 2-8 2 8 1.5-4h4' },
  { id: 'opto', name: ['Optoelectronics', 'اپتوالکترونیک'], code: 'D', glyph: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M12 8v8 M8 12h8' },
  { id: 'sensor', name: ['Sensors & modules', 'سنسور و ماژول'], code: 'S', glyph: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2z' },
  { id: 'connector', name: ['Connectors & cable', 'کانکتور و کابل'], code: 'J', glyph: 'M6 4h12v6H6z M8 10v4 M12 10v4 M16 10v4 M4 14h16v6H4z' },
  { id: 'instrument', name: ['Test & tools', 'ابزار اندازه‌گیری'], code: 'M', glyph: 'M5 18V6h14v12z M8 14l3-4 2 2 3-4 M5 18h14' },
];

export interface Brand { id: string; name: string; country: Bio; }
export const BRANDS: Brand[] = [
  { id: 'st', name: 'STMicroelectronics', country: ['Switzerland', 'سوئیس'] },
  { id: 'ti', name: 'Texas Instruments', country: ['USA', 'آمریکا'] },
  { id: 'on', name: 'onsemi', country: ['USA', 'آمریکا'] },
  { id: 'nxp', name: 'NXP', country: ['Netherlands', 'هلند'] },
  { id: 'microchip', name: 'Microchip', country: ['USA', 'آمریکا'] },
  { id: 'vishay', name: 'Vishay', country: ['USA', 'آمریکا'] },
  { id: 'murata', name: 'Murata', country: ['Japan', 'ژاپن'] },
  { id: 'omron', name: 'Omron', country: ['Japan', 'ژاپن'] },
  { id: 'wurth', name: 'Würth Elektronik', country: ['Germany', 'آلمان'] },
  { id: 'fluke', name: 'Fluke', country: ['USA', 'آمریکا'] },
  { id: 'bosch', name: 'Bosch Sensortec', country: ['Germany', 'آلمان'] },
  { id: 'kingbright', name: 'Kingbright', country: ['Taiwan', 'تایوان'] },
];

const S = (en: string, fa: string): Bio => [en, fa];

export const PRODUCTS: Product[] = [
  {
    id: 'p1', mpn: 'STM32F103C8T6', name: S('STM32F103 Cortex-M3 MCU', 'میکروکنترلر STM32F103 کورتکس M3'),
    brand: 'STMicroelectronics', category: 'mcu', package: 'LQFP-48', mounting: 'SMD', price: 184000, stock: 142, moq: 1, status: 'active', viz: 'chip',
    brief: S('72 MHz, 64 KB flash, 20 KB RAM. The workhorse of small control boards.', '۷۲ مگاهرتز، ۶۴ کیلوبایت فلش، ۲۰ کیلوبایت رم؛ اسب بارکش بردهای کنترل کوچک.'),
    specs: [
      { label: S('Core', 'هسته'), value: 'ARM Cortex-M3' },
      { label: S('Frequency', 'فرکانس'), value: '72', unit: 'MHz', tone: 'accent' },
      { label: S('Flash', 'فلش'), value: '64', unit: 'KB' },
      { label: S('RAM', 'رم'), value: '20', unit: 'KB' },
      { label: S('Supply', 'تغذیه'), value: '2.0–3.6', unit: 'V' },
      { label: S('Pins', 'پایه‌ها'), value: '48' },
    ],
    datasheet: 'stm32f103c8.pdf', added: '2026-10-02',
  },
  {
    id: 'p2', mpn: 'NE555P', name: S('NE555 timer IC', 'آی‌سی تایمر NE555'),
    brand: 'Texas Instruments', category: 'analog', package: 'DIP-8', mounting: 'THT', price: 8600, stock: 980, moq: 5, status: 'active', viz: 'crystal',
    brief: S('The classic timer: astable, monostable and PWM in one 8-pin package.', 'تایمر کلاسیک: آستابل، مونواستابل و PWM در یک بسته‌ی ۸ پایه.'),
    specs: [
      { label: S('Supply', 'تغذیه'), value: '4.5–16', unit: 'V' },
      { label: S('Output current', 'جریان خروجی'), value: '200', unit: 'mA', tone: 'accent' },
      { label: S('Max frequency', 'حداکثر فرکانس'), value: '500', unit: 'kHz' },
      { label: S('Package', 'بسته'), value: 'DIP-8' },
    ],
    datasheet: 'ne555.pdf', added: '2026-09-18',
  },
  {
    id: 'p3', mpn: 'LM358DR', name: S('LM358 dual op-amp', 'تقویت‌کننده‌ی عملیاتی دوتایی LM358'),
    brand: 'Texas Instruments', category: 'analog', package: 'SOIC-8', mounting: 'SMD', price: 5200, stock: 2400, moq: 10, status: 'active', viz: 'chip',
    brief: S('Dual, low-power op-amp for single-supply signal conditioning.', 'تقویت‌کننده‌ی عملیاتی دوتایی و کم‌مصرف برای پردازش سیگنال تک‌تغذیه.'),
    specs: [
      { label: S('Supply', 'تغذیه'), value: '3–32', unit: 'V' },
      { label: S('Channels', 'کانال'), value: '2' },
      { label: S('Bandwidth', 'پهنای باند'), value: '1.1', unit: 'MHz' },
      { label: S('Slew rate', 'سرعت تغییر'), value: '0.3', unit: 'V/µs' },
    ],
    datasheet: 'lm358.pdf', added: '2026-09-04',
  },
  {
    id: 'p4', mpn: 'AMS1117-3.3', name: S('AMS1117 3.3 V LDO', 'رگولاتور LDO خطی ۳.۳ ولت AMS1117'),
    brand: 'onsemi', category: 'power', package: 'SOT-223', mounting: 'SMD', price: 7400, stock: 320, moq: 5, status: 'low', viz: 'capacitor',
    brief: S('800 mA low-dropout regulator, the default 3.3 V rail on small boards.', 'رگولاتور کم‌افت ۸۰۰ میلی‌آمپر؛ ریل ۳.۳ ولت پیش‌فرض بردهای کوچک.'),
    specs: [
      { label: S('Output', 'خروجی'), value: '3.3', unit: 'V', tone: 'accent' },
      { label: S('Current', 'جریان'), value: '800', unit: 'mA' },
      { label: S('Dropout', 'افت ولتاژ'), value: '1.1', unit: 'V' },
      { label: S('Input max', 'حداکثر ورودی'), value: '15', unit: 'V' },
    ],
    datasheet: 'ams1117.pdf', added: '2026-08-22',
  },
  {
    id: 'p5', mpn: 'GRM188R71H104KA93D', name: S('100 nF 50 V X7R 0603', 'خازن ۱۰۰ نانو ۵۰ ولت X7R 0603'),
    brand: 'Murata', category: 'passive', package: '0603', mounting: 'SMD', price: 1300, stock: 18500, moq: 100, status: 'active', viz: 'capacitor',
    brief: S('Decoupling capacitor that lives next to every IC pin.', 'خازن دیکاپلینگ که کنار هر پایه‌ی آی‌سی می‌نشیند.'),
    specs: [
      { label: S('Capacitance', 'ظرفیت'), value: '100', unit: 'nF', tone: 'accent' },
      { label: S('Voltage', 'ولتاژ'), value: '50', unit: 'V' },
      { label: S('Dielectric', 'دی‌الکتریک'), value: 'X7R' },
      { label: S('Tolerance', 'تلورانس'), value: '±10', unit: '%' },
    ],
    datasheet: 'grm188.pdf', added: '2026-08-01',
  },
  {
    id: 'p6', mpn: 'RC0603FR-0710KL', name: S('10 kΩ 1% 0603 resistor', 'مقاومت ۱۰ کیلو ۱٪ 0603'),
    brand: 'Vishay', category: 'passive', package: '0603', mounting: 'SMD', price: 450, stock: 42000, moq: 100, status: 'active', viz: 'crystal',
    brief: S('1/10 W thick-film resistor, pull-up and divider duty.', 'مقاومت ۱/۱۰ وات فیلم‌ضخیم، برای پول‌آپ و مقسم ولتاژ.'),
    specs: [
      { label: S('Resistance', 'مقاومت'), value: '10', unit: 'kΩ', tone: 'accent' },
      { label: S('Power', 'توان'), value: '0.1', unit: 'W' },
      { label: S('Tolerance', 'تلورانس'), value: '±1', unit: '%' },
      { label: S('Temp. coeff.', 'ضریب دما'), value: '±100', unit: 'ppm/°C' },
    ],
    datasheet: 'rc0603.pdf', added: '2026-07-28',
  },
  {
    id: 'p7', mpn: 'SS34', name: S('SS34 Schottky diode 3 A', 'دیود شاتکی SS34 سه آمپر'),
    brand: 'onsemi', category: 'power', package: 'SMA', mounting: 'SMD', price: 6900, stock: 0, moq: 10, status: 'out', viz: 'led',
    brief: S('40 V 3 A Schottky for reverse protection and buck freewheeling.', 'شاتکی ۴۰ ولت ۳ آمپر برای محافظت معکوس و دیود هرزگرد باک.'),
    specs: [
      { label: S('Reverse voltage', 'ولتاژ معکوس'), value: '40', unit: 'V' },
      { label: S('Forward current', 'جریان مستقیم'), value: '3', unit: 'A', tone: 'accent' },
      { label: S('Forward drop', 'افت مستقیم'), value: '0.5', unit: 'V' },
    ],
    datasheet: 'ss34.pdf', added: '2026-07-11',
  },
  {
    id: 'p8', mpn: 'IRF540N', name: S('IRF540N N-channel MOSFET', 'ماسفت N کانال IRF540N'),
    brand: 'onsemi', category: 'power', package: 'TO-220', mounting: 'THT', price: 32000, stock: 210, moq: 1, status: 'active', viz: 'chip',
    brief: S('100 V, 33 A, 44 mΩ on-resistance — the hobby motor-switch staple.', '۱۰۰ ولت، ۳۳ آمپر، مقاومت روشن ۴۴ میلی‌اهم؛ سوئیچ همیشگی موتور.'),
    specs: [
      { label: S('Vds', 'ولتاژ درین-سورس'), value: '100', unit: 'V', tone: 'accent' },
      { label: S('Id', 'جریان درین'), value: '33', unit: 'A' },
      { label: S('Rds(on)', 'مقاومت روشن'), value: '44', unit: 'mΩ' },
      { label: S('Gate charge', 'بار گیت'), value: '71', unit: 'nC' },
    ],
    datasheet: 'irf540n.pdf', added: '2026-06-30',
  },
  {
    id: 'p9', mpn: 'BME280', name: S('BME280 T/H/P sensor', 'سنسور دما، رطوبت و فشار BME280'),
    brand: 'Bosch Sensortec', category: 'sensor', package: 'LGA-8', mounting: 'SMD', price: 212000, stock: 64, moq: 1, status: 'active', viz: 'board',
    brief: S('Temperature, humidity and pressure over I²C/SPI.', 'دما، رطوبت و فشار هوا روی I²C/SPI.'),
    specs: [
      { label: S('Interface', 'رابط'), value: 'I²C / SPI' },
      { label: S('Pressure range', 'بازه فشار'), value: '300–1100', unit: 'hPa', tone: 'accent' },
      { label: S('Supply', 'تغذیه'), value: '1.8–3.6', unit: 'V' },
      { label: S('Temp. accuracy', 'دقت دما'), value: '±1', unit: '°C' },
    ],
    datasheet: 'bme280.pdf', added: '2026-06-12',
  },
  {
    id: 'p10', mpn: 'WS2812B', name: S('WS2812B addressable LED', 'دیود نوری آدرس‌پذیر WS2812B'),
    brand: 'Kingbright', category: 'opto', package: '5050', mounting: 'SMD', price: 9800, stock: 760, moq: 10, status: 'active', viz: 'led',
    brief: S('RGB LED with an integrated driver, daisy-chained on one wire.', 'ال‌ای‌دی RGB با درایور داخلی، زنجیره‌ای روی یک سیم.'),
    specs: [
      { label: S('Supply', 'تغذیه'), value: '5', unit: 'V', tone: 'accent' },
      { label: S('Current / channel', 'جریان هر کانال'), value: '12', unit: 'mA' },
      { label: S('Data rate', 'نرخ داده'), value: '800', unit: 'kbps' },
      { label: S('Viewing angle', 'زاویه دید'), value: '120', unit: '°' },
    ],
    datasheet: 'ws2812b.pdf', added: '2026-05-30',
  },
  {
    id: 'p11', mpn: 'CRCW060310K0FKEA', name: S('10 kΩ 0603 resistor (bulk)', 'مقاومت ۱۰ کیلو 0603 (بسته‌ای)'),
    brand: 'Vishay', category: 'passive', package: '0603', mounting: 'SMD', price: 520, stock: 8800, moq: 100, status: 'draft', viz: 'crystal',
    brief: S('Draft entry — pending pricing review.', 'ورودی پیش‌نویس — در انتظار بازبینی قیمت.'),
    specs: [
      { label: S('Resistance', 'مقاومت'), value: '10', unit: 'kΩ' },
      { label: S('Power', 'توان'), value: '0.1', unit: 'W' },
    ],
    datasheet: 'crcw0603.pdf', added: '2026-05-12',
  },
  {
    id: 'p12', mpn: 'USB-C-16P', name: S('USB-C 16-pin receptacle', 'کانکتور USB-C ۱۶ پین'),
    brand: 'Würth Elektronik', category: 'connector', package: 'SMD', mounting: 'SMD', price: 15800, stock: 430, moq: 5, status: 'active', viz: 'board',
    brief: S('Power-only 16-pin USB-C receptacle with two through-hole legs.', 'کانکتور USB-C ۱۶ پین فقط شارژ با دو پایه‌ی سوراخ‌کاری.'),
    specs: [
      { label: S('Pins', 'پین‌ها'), value: '16' },
      { label: S('Current', 'جریان'), value: '3', unit: 'A', tone: 'accent' },
      { label: S('Voltage', 'ولتاژ'), value: '20', unit: 'V' },
      { label: S('Mounting', 'نصب'), value: 'SMD + THT anchors' },
    ],
    datasheet: 'usbc16.pdf', added: '2026-05-02',
  },
  {
    id: 'p13', mpn: 'DMM-117', name: S('Fluke 117 digital multimeter', 'مولتی‌متر دیجیتال Fluke 117'),
    brand: 'Fluke', category: 'instrument', package: 'Handheld', mounting: 'THT', price: 5750000, stock: 9, moq: 1, status: 'low', viz: 'meter',
    brief: S('True-RMS handheld meter with non-contact voltage detection.', 'مولتی‌متر دستی True-RMS با تشخیص بدون تماس ولتاژ.'),
    specs: [
      { label: S('Display', 'نمایشگر'), value: '6000 counts' },
      { label: S('DC voltage', 'ولتاژ مستقیم'), value: '600', unit: 'V', tone: 'accent' },
      { label: S('Accuracy', 'دقت'), value: '±0.5', unit: '%' },
      { label: S('Battery', 'باتری'), value: '9', unit: 'V' },
    ],
    datasheet: 'fluke117.pdf', added: '2026-04-18',
  },
  {
    id: 'p14', mpn: 'ESP32-WROOM-32E', name: S('ESP32-WROOM-32E module', 'ماژول ESP32-WROOM-32E'),
    brand: 'NXP', category: 'mcu', package: 'SMD module', mounting: 'SMD', price: 268000, stock: 58, moq: 1, status: 'active', viz: 'board',
    brief: S('Wi-Fi + Bluetooth dual-core module with 4 MB flash.', 'ماژول دو‌هسته‌ای وای‌فای و بلوتوث با ۴ مگابایت فلش.'),
    specs: [
      { label: S('Core', 'هسته'), value: 'Dual Xtensa LX6' },
      { label: S('Frequency', 'فرکانس'), value: '240', unit: 'MHz', tone: 'accent' },
      { label: S('Flash', 'فلش'), value: '4', unit: 'MB' },
      { label: S('Radio', 'رادیو'), value: 'Wi-Fi 802.11 b/g/n + BLE' },
    ],
    datasheet: 'esp32wroom.pdf', added: '2026-04-02',
  },
  {
    id: 'p15', mpn: 'TXO-3225-8M', name: S('8 MHz crystal, 3225', 'کریستال ۸ مگاهرتز، ۳۲۲۵'),
    brand: 'Murata', category: 'passive', package: '3225', mounting: 'SMD', price: 4600, stock: 1500, moq: 10, status: 'active', viz: 'crystal',
    brief: S('Low-load 8 MHz quartz crystal for MCU clock trees.', 'کریستال کوارتز ۸ مگاهرتز با بار کم برای درخت کلاک میکروکنترلر.'),
    specs: [
      { label: S('Frequency', 'فرکانس'), value: '8', unit: 'MHz', tone: 'accent' },
      { label: S('Load capacitance', 'ظرفیت بار'), value: '10', unit: 'pF' },
      { label: S('Tolerance', 'تلورانس'), value: '±20', unit: 'ppm' },
    ],
    datasheet: 'txo3225.pdf', added: '2026-03-20',
  },
  {
    id: 'p16', mpn: 'HDR-2x20-254', name: S('2×20 2.54 mm pin header', 'هدر پین ۲×۲۰ فاصله ۲.۵۴'),
    brand: 'Würth Elektronik', category: 'connector', package: 'THT', mounting: 'THT', price: 11400, stock: 610, moq: 1, status: 'active', viz: 'board',
    brief: S('Straight 40-pin 0.1-inch header, gold flash.', 'هدر مستقیم ۴۰ پین ۰.۱ اینچ با آبکاری طلا.'),
    specs: [
      { label: S('Pins', 'پین‌ها'), value: '40' },
      { label: S('Pitch', 'گام'), value: '2.54', unit: 'mm' },
      { label: S('Current', 'جریان'), value: '3', unit: 'A' },
    ],
    datasheet: 'hdr2x20.pdf', added: '2026-03-08',
  },
  {
    id: 'p17', mpn: 'SOLD-60W', name: S('60 W temperature-controlled iron', 'هویه‌ی ۶۰ وات با کنترل دما'),
    brand: 'Würth Elektronik', category: 'instrument', package: 'Station', mounting: 'THT', price: 1280000, stock: 23, moq: 1, status: 'active', viz: 'meter',
    brief: S('0–450 °C ceramic-heater soldering station.', 'ایستگاه لحیم‌کاری با المنت سرامیکی ۰ تا ۴۵۰ درجه.'),
    specs: [
      { label: S('Power', 'توان'), value: '60', unit: 'W', tone: 'accent' },
      { label: S('Temperature', 'دما'), value: '200–450', unit: '°C' },
      { label: S('Tip', 'نوک'), value: 'T18' },
    ],
    datasheet: 'sold60w.pdf', added: '2026-02-24',
  },
  {
    id: 'p18', mpn: 'TL072CP', name: S('TL072 low-noise dual op-amp', 'آپ‌امپ دوتایی کم‌نویز TL072'),
    brand: 'Texas Instruments', category: 'analog', package: 'DIP-8', mounting: 'THT', price: 9200, stock: 480, moq: 5, status: 'active', viz: 'chip',
    brief: S('JFET-input op-amp for audio and instrumentation.', 'آپ‌امپ با ورودی JFET برای صدا و ابزار دقیق.'),
    specs: [
      { label: S('Supply', 'تغذیه'), value: '±5–±18', unit: 'V', tone: 'accent' },
      { label: S('Input noise', 'نویز ورودی'), value: '18', unit: 'nV/√Hz' },
      { label: S('Bandwidth', 'پهنای باند'), value: '3', unit: 'MHz' },
    ],
    datasheet: 'tl072.pdf', added: '2026-02-10',
  },
];
/* Rev 6 — real product photos live in /public/products/<id>.jpg.
   p11 is a draft duplicate of p6, so it reuses the same resistor photo. */
for (const p of PRODUCTS) if (!p.photo) p.photo = `/products/${p.id}.jpg`;


export const VIZ_LABEL: Record<VizId, Bio> = {
  meter: ['Voltmeter', 'ولت‌متر'],
  chip: ['Chip', 'تراشه'],
  capacitor: ['Capacitor', 'خازن'],
  led: ['LED', 'دیود نوری'],
  crystal: ['Crystal', 'کریستال'],
  board: ['Circuit board', 'برد مدار'],
};

/* ---------- mock orders (shared by customer & admin panels) ---------- */
export type OrderStatus = 'pending_payment' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'canceled';
export type PaymentStatus = 'initiated' | 'pending_review' | 'paid' | 'failed' | 'refunded';

export interface OrderItem { mpn: string; name: Bio; qty: number; unit: number; }
export interface Order {
  number: string;
  date: string;
  customer: Bio;
  city: Bio;
  status: OrderStatus;
  payment: PaymentStatus;
  total: number;
  items: OrderItem[];
  tracking?: string;
  shipping: Bio;
}

export const ORDERS: Order[] = [
  {
    number: 'DL-24119-0428', date: '2026-12-18', customer: S('Sara Ahmadi', 'سارا احمدی'), city: S('Tehran', 'تهران'),
    status: 'confirmed', payment: 'paid', total: 1210800,
    items: [
      { mpn: 'STM32F103C8T6', name: S('STM32F103 Cortex-M3 MCU', 'میکروکنترلر STM32F103 کورتکس M3'), qty: 5, unit: 184000 },
      { mpn: 'GRM188R71H104KA93D', name: S('100 nF 50 V X7R 0603', 'خازن ۱۰۰ نانو ۵۰ ولت X7R 0603'), qty: 250, unit: 1300 },
    ],
    shipping: S('Express — Post Pishtaz', 'پیشتاز — پست پیشتاز'),
  },
  {
    number: 'DL-24117-0411', date: '2026-12-16', customer: S('Arman Kelishadi', 'آرمان کلیشادی'), city: S('Isfahan', 'اصفهان'),
    status: 'processing', payment: 'paid', total: 2680000,
    items: [
      { mpn: 'ESP32-WROOM-32E', name: S('ESP32-WROOM-32E module', 'ماژول ESP32-WROOM-32E'), qty: 10, unit: 268000 },
    ],
    shipping: S('Standard — Post', 'عادی — پست'),
  },
  {
    number: 'DL-24115-0397', date: '2026-12-14', customer: S('Neda Mousavi', 'ندا موسوی'), city: S('Shiraz', 'شیراز'),
    status: 'pending_payment', payment: 'pending_review', total: 5750000,
    items: [
      { mpn: 'DMM-117', name: S('Fluke 117 digital multimeter', 'مولتی‌متر دیجیتال Fluke 117'), qty: 1, unit: 5750000 },
    ],
    shipping: S('Express — Tipax', 'پیشتاز — تیپاکس'),
  },
  {
    number: 'DL-24112-0380', date: '2026-12-11', customer: S('Reza Farahani', 'رضا فراهانی'), city: S('Tabriz', 'تبریز'),
    status: 'shipped', payment: 'paid', total: 320000,
    items: [
      { mpn: 'IRF540N', name: S('IRF540N N-channel MOSFET', 'ماسفت N کانال IRF540N'), qty: 10, unit: 32000 },
    ],
    tracking: 'IR 24 8812 0043', shipping: S('Express — Post Pishtaz', 'پیشتاز — پست پیشتاز'),
  },
  {
    number: 'DL-24105-0341', date: '2026-12-04', customer: S('Sara Ahmadi', 'سارا احمدی'), city: S('Tehran', 'تهران'),
    status: 'delivered', payment: 'paid', total: 412000,
    items: [
      { mpn: 'LM358DR', name: S('LM358 dual op-amp', 'تقویت‌کننده‌ی عملیاتی دوتایی LM358'), qty: 20, unit: 5200 },
      { mpn: 'RC0603FR-0710KL', name: S('10 kΩ 1% 0603 resistor', 'مقاومت ۱۰ کیلو ۱٪ 0603'), qty: 600, unit: 450 },
      { mpn: 'NE555P', name: S('NE555 timer IC', 'آی‌سی تایمر NE555'), qty: 5, unit: 8600 },
    ],
    shipping: S('Standard — Post', 'عادی — پست'),
  },
  {
    number: 'DL-24098-0302', date: '2026-11-27', customer: S('Kian Rahimi', 'کیان رحیمی'), city: S('Mashhad', 'مشهد'),
    status: 'canceled', payment: 'failed', total: 98000,
    items: [
      { mpn: 'WS2812B', name: S('WS2812B addressable LED', 'دیود نوری آدرس‌پذیر WS2812B'), qty: 10, unit: 9800 },
    ],
    shipping: S('Standard — Post', 'عادی — پست'),
  },
];

/* Admin stock ledger */
export interface Movement { at: string; mpn: string; delta: number; reason: Bio; actor: string; }
export const MOVEMENTS: Movement[] = [
  { at: '2026-12-18 16:42', mpn: 'STM32F103C8T6', delta: -5, reason: S('Order DL-24119-0428', 'سفارش DL-24119-0428'), actor: 'system' },
  { at: '2026-12-18 11:05', mpn: 'GRM188R71H104KA93D', delta: 20000, reason: S('Goods receipt · batch 44', 'رسید کالا · بچ ۴۴'), actor: 'm.rezaei' },
  { at: '2026-12-17 09:30', mpn: 'AMS1117-3.3', delta: -40, reason: S('Order DL-24117-0411', 'سفارش DL-24117-0411'), actor: 'system' },
  { at: '2026-12-16 14:18', mpn: 'SS34', delta: -10, reason: S('Stock count adjustment', 'اصلاح شمارش انبار'), actor: 'm.rezaei' },
  { at: '2026-12-15 10:02', mpn: 'BME280', delta: +20, reason: S('Goods receipt · batch 43', 'رسید کالا · بچ ۴۳'), actor: 'm.rezaei' },
];

/* monthly sales, in million Toman — for the admin chart */
export const SALES_SERIES = [42, 51, 47, 63, 58, 72, 68, 81, 76, 94, 88, 103];

/* customer addresses */
export interface Address { id: string; label: Bio; line: Bio; phone: string; isDefault?: boolean; }
export const ADDRESSES: Address[] = [
  { id: 'a1', label: S('Home', 'خانه'), line: S('No. 14, Shahid Beheshti St., Tehran', 'تهران، خیابان شهید بهشتی، پلاک ۱۴'), phone: '0912 000 0000', isDefault: true },
  { id: 'a2', label: S('Lab', 'آزمایشگاه'), line: S('Unit 3, Free Zone, Kish Island', 'جزیره کیش، منطقه آزاد، واحد ۳'), phone: '0912 000 0000' },
];
