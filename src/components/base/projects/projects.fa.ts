export const projectsFa = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "بازسازی فول‌استک سایت یک آژانس تبلیغاتی · تنها توسعه‌دهنده",
    status: "راه‌اندازی در آبان ۱۴۰۵",
    stats: [
      { to: 360, suffix: "+", label: "تست در CI" },
      { from: 2250, to: 25, suffix: " ms", done: "۱۰–۲۵ ms", label: "زمان پاسخ سرور، قبلاً ۲٫۲۵ ثانیه" },
      { to: 89, label: "مسیر API" },
      { from: 163, to: 44, label: "draw call در هیروی سه‌بعدی، قبلاً ۱۶۳" },
    ],
    billboard: [
      { title: "گلفام", subtitle: "بیش از ۱۵۰ بیلبورد، بازسازی‌شده با Nuxt 4 به‌صورت فول‌استک" },
      { title: "۱۰ تا ۲۵ میلی‌ثانیه", subtitle: "زمان پاسخ سرور با SSR و کش؛ قبلاً ۲٫۲۵ ثانیه" },
      { title: "بیش از ۳۶۰ تست", subtitle: "۲۰ جدول PostgreSQL، ۸۹ مسیر API، بدون رزرو تکراری" },
    ],
    points: [],
    caseStudy: {
      problem:
        "گلفام، یک آژانس تبلیغات محیطی با بیش از ۱۵۰ بیلبورد، روی وردپرس و ووکامرس کار می‌کرد و زمان پاسخ سرورش حدود ۲٫۲۵ ثانیه بود. سایت جدید باید رزرو آنلاین، حساب کاربری مشتری و پنل ادمین کارکنان داشته باشد، بدون اینکه حتی یکی از ۳۰۰ آدرس ایندکس‌شده‌اش از دست برود.",
      built: [
        "یک اپلیکیشن Nuxt 4 و PostgreSQL در سه بخش: کاتالوگ عمومی، پنل مشتری و پنل ادمین کارکنان که هر کدام یک PWA قابل نصب است.",
        "بک‌اند Node.js روی Nitro: ۸۹ مسیر API با اعتبارسنجی Zod، ورود با کد یک‌بارمصرف پیامکی و رمز عبور، نشست‌های قابل ابطال و کنترل دسترسی مبتنی بر نقش.",
        "رابط راست‌به‌چپ موبایل‌محور با تم روشن و تیره، جست‌وجوی سراسری، ورودی تاریخ شمسی و هیروی سه‌بعدی با three.js.",
      ],
      decisions: [
        "رزرو تکراری را در خود پایگاه داده غیرممکن کردم، نه فقط در کد اپلیکیشن، و آن را با تست‌های همزمانی پوشش دادم.",
        "همه‌ی ۳۰۰ آدرس ایندکس‌شده را دقیقاً همان‌طور که بودند نگه داشتم تا مهاجرت به ترافیک جست‌وجوی آژانس آسیبی نزند.",
        "پروژه را روی Docker Compose و Nginx منتشر کردم و GitHub Actions با هر push کل تست‌ها را اجرا می‌کند.",
      ],
      results: [
        "کاهش زمان پاسخ سرور از ۲٫۲۵ ثانیه به ۱۰ تا ۲۵ میلی‌ثانیه با SSR و کش (اندازه‌گیری‌شده روی build نسخه‌ی production).",
        "کاهش draw callهای هیروی سه‌بعدی از ۱۶۳ به ۴۴ با همان کیفیت بصری.",
        "بیش از ۳۶۰ تست در CI روی یک اسکیمای ۲۰ جدولی PostgreSQL.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [],
  },
  {
    id: "vue-smart-loading-kit",
    featured: false,
    title: "Vue Smart Loading Kit",
    subtitle: "کتابخانه‌ی متن‌باز Vue 3 روی npm",
    points: [
      "یک کتابخانه‌ی متن‌باز Vue 3 و TypeScript با لایسنس MIT را روی npm منتشر کرده‌ام و نگهداری می‌کنم؛ شامل اسکلتون، اسپینر، نوار پیشرفت، SmartLoader و PageProgress که با SSR در Nuxt هم سازگار است.",
      "دایرکتیو v-skeleton را ساختم که فقط با CSS از روی محتوای واقعی یک اسکلتون هم‌شکل می‌سازد. چون DOM را تغییر نمی‌دهد، با هر محتوای Vue کار می‌کند و باعث جابه‌جایی صفحه (layout shift) نمی‌شود؛ این رفتار با تست در مرورگر واقعی بررسی شده است.",
      "SmartLoader را طوری طراحی کردم که لودینگ در درخواست‌های سریع چشمک نزند و در درخواست‌های کند قطع‌ووصل نشود. کیفیت کتابخانه با تست واحد، تست مرورگر، mutation testing و CI تضمین می‌شود.",
    ],
    stack: ["Vue 3", "TypeScript", "Vitest", "Stryker", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://navidjaberi.github.io/vue-smart-loading-kit/" },
      { label: "github", href: "https://github.com/navidjaberi/vue-smart-loading-kit" },
      { label: "npm", href: "https://www.npmjs.com/package/vue-smart-loading-kit" },
    ],
  },
  {
    id: "fitplate",
    featured: false,
    title: "FitPlate",
    subtitle: "داشبورد تغذیه و تناسب اندام با هوش مصنوعی",
    points: [
      "اپلیکیشنی ساختم که از روی عکس غذا اطلاعات تغذیه‌ای می‌دهد و روی مدل‌های بینایی (Google Gemini یا Claude API) کار می‌کند و یک حالت دمو بدون نیاز به کلید API دارد.",
      "Gemini و Claude را پشت یک رابط مشترک قرار دادم تا بقیه‌ی اپلیکیشن به API هیچ مدل خاصی وابسته نباشد.",
      "با یک اسکیمای Zod هم درخواست‌ها را اعتبارسنجی کردم، هم رابط کاربری را تایپ کردم و هم خروجی JSON ساختاریافته‌ی مدل را تعریف کردم؛ کلیدهای API فقط روی سرور می‌مانند.",
    ],
    stack: ["Next.js 16", "TypeScript", "Zod", "Gemini / Claude API"],
    links: [
      { label: "demo", href: "https://fitplate-neon.vercel.app/" },
      { label: "github", href: "https://github.com/navidjaberi/fitplate" },
    ],
  },
  {
    id: "food-corner",
    featured: false,
    title: "Food Corner",
    subtitle: "اپلیکیشن سفارش غذا",
    points: [
      "اولین پروژه‌ی Next.js خودم را از نو ساختم و آن را از Pages Router، Redux و Firebase به App Router، Server Actions و Supabase منتقل کردم.",
      "نقش‌های مشتری و ادمین را با Row Level Security پیاده کردم، قیمت سفارش را سمت سرور محاسبه کردم و CI را برای lint، تست و build راه انداختم.",
    ],
    stack: ["Next.js 16", "React 19", "Supabase", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
];
