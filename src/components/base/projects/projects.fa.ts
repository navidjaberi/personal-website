export const projectsFa = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "پلتفرم تجاری رزرو بیلبورد · تنها توسعه‌دهنده",
    status: "منتشر شده",
    stats: [
      { to: 150, suffix: "+", label: "بیلبورد در کاتالوگ" },
      { to: 2, label: "پنل PWA قابل نصب" },
      { to: 360, suffix: "+", label: "تست در CI" },
      { from: 163, to: 44, label: "draw call در صحنهٔ اندازه‌گیری‌شدهٔ سه‌بعدی، در مقایسه با ۱۶۳" },
    ],
    billboard: [
      { title: "گلفام", subtitle: "کاتالوگ قابل فیلتر بیش از ۱۵۰ بیلبورد" },
      { title: "۲ پنل PWA", subtitle: "پنل‌های جداگانهٔ مشتری و ادمین" },
      { title: "بیش از ۳۶۰ تست در CI", subtitle: "قید جلوگیری از هم‌پوشانی رزروها و تست‌های خودکار" },
    ],
    points: [],
    caseStudy: {
      problem:
        "گلفام می‌خواست کار دستی در رسیدگی به درخواست‌های رزرو و ثبت قرارداد را کمتر کند و دسترسی به صفحه‌های قبلی وردپرس را حفظ کند.",
      built: [
        "پلتفرم Nuxt 4 با رندر سمت سرور، کاتالوگ عمومی قابل فیلتر و دو PWA قابل نصب برای پنل مشتری و ادمین.",
        "جریان‌های رزرو و احراز هویت با Node.js/Nitro و Zod، کد یک‌بارمصرف پیامکی، رمز عبور، نشست قابل لغو و کنترل دسترسی مبتنی بر نقش.",
        "رابط راست‌به‌چپ موبایل‌محور، جست‌وجوی سراسری، حالت روشن و تاریک، ورودی تاریخ شمسی و هیروی سه‌بعدی با three.js.",
      ],
      decisions: [
        "با قید exclusion در PostgreSQL از هم‌پوشانی رزروهای تأییدشده برای یک وجه بیلبورد جلوگیری کردم. جریان رزرو را با تست‌های هم‌زمانی پوشش دادم.",
        "در مهاجرت به Nuxt، دسترسی به صفحه‌های قبلی وردپرس را حفظ کردم و در موارد لازم از ریدایرکت استفاده کردم.",
        "پروژه را روی Docker Compose و Nginx منتشر کردم و GitHub Actions با هر push کل تست‌ها را اجرا می‌کند.",
      ],
      results: [
        "کار دستی در رسیدگی به درخواست‌های رزرو و ثبت قرارداد کمتر شد.",
        "تعداد draw callها در صحنهٔ اندازه‌گیری‌شدهٔ هیرو از ۱۶۳ به ۴۴ رسید. رندر خارج از دید متوقف می‌شود و تنظیم کاهش حرکت پشتیبانی می‌شود.",
        "بیش از ۳۶۰ تست در GitHub Actions CI اجرا می‌شد.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [{ label: "visitGolfam", href: "https://golfamagency.ir/" }],
  },
  {
    id: "vue-smart-loading-kit",
    featured: false,
    title: "Vue Smart Loading Kit",
    subtitle: "کتابخانه‌ی متن‌باز Vue 3 روی npm",
    points: [
      "یک کتابخانهٔ Vue 3 و TypeScript با مجوز MIT روی npm منتشر کردم و همچنان نگهداری‌اش می‌کنم. این کتابخانه اسکلتون و اسپینر سازگار با Nuxt، SmartLoader و PageProgress دارد.",
      "دایرکتیو CSSمحور v-skeleton را برای محدودیت‌هایی که در اسکلتون‌های Vuetify در Dongi دیده بودم ساختم تا چیدمان دستی عناصر موقت کمتر شود. رفتارش را با تست مرورگر بررسی کردم.",
      "SmartLoader را برای کاهش چشمک‌زدن هنگام بارگذاری طراحی کردم و کتابخانه را با تست‌های واحد، مرورگر و mutation testing در CI پوشش دادم.",
    ],
    stack: ["Vue 3", "TypeScript", "Vitest", "Stryker", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://navidjaberi.github.io/vue-smart-loading-kit/" },
      { label: "github", href: "https://github.com/navidjaberi/vue-smart-loading-kit" },
      { label: "npm", href: "https://www.npmjs.com/package/vue-smart-loading-kit" },
    ],
  },
  {
    id: "food-corner",
    featured: false,
    title: "Food Corner",
    subtitle: "دموی سفارش غذا",
    points: [
      "نسخهٔ اولیه را در دورهٔ کارآموزی به‌عنوان اولین پروژهٔ React خودم ساختم. بعداً آن را با Next.js 16 App Router، Server Actions و Supabase بازسازی کردم.",
      "نسخهٔ جدید رابط واکنش‌گرا برای مشتری و مدیر و حالت تاریک دارد. سطح دسترسی با Row Level Security در Supabase کنترل می‌شود و مبلغ نهایی سفارش در سرور محاسبه می‌شود.",
    ],
    stack: ["React", "Next.js 16", "Supabase"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
  {
    id: "fitplate",
    featured: false,
    title: "FitPlate",
    subtitle: "نمونهٔ آزمایشی تغذیه و تناسب اندام، ساخته‌شده با ابزارهای هوش مصنوعی",
    points: [
      "در مسیر ثبت غذا از روی عکس، برآورد ارزش غذایی را می‌بینید، اندازهٔ وعده را تنظیم می‌کنید و بعد از حذف موارد اضافی، وعده را ثبت می‌کنید.",
      "حالت دمو بدون کلید API دادهٔ نمونه نشان می‌دهد. برای تحلیل عکس واقعی می‌توان Gemini یا Claude را پیکربندی کرد.",
      "داشبورد هدف کالری و درشت‌مغذی‌ها، تاریخچهٔ وعده‌ها و روند پیشرفت را به انگلیسی و فارسی، با پشتیبانی از راست‌به‌چپ، نشان می‌دهد.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Zustand", "Zod"],
    links: [
      { label: "demo", href: "https://fitplate-neon.vercel.app/" },
      { label: "github", href: "https://github.com/navidjaberi/fitplate" },
    ],
  },
];
