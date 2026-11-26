export const projectsTr = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "Ticari reklam panosu rezervasyon platformu · tek geliştirici",
    status: "Yayında",
    stats: [
      { to: 360, suffix: "+", label: "CI'da test" },
      { from: 2250, to: 25, suffix: " ms", done: "10–25 ms", label: "sunucu yanıt süresi, önce 2,25 sn" },
      { to: 89, label: "API rotası" },
      { from: 163, to: 44, label: "3D hero'da draw call, önce 163" },
    ],
    billboard: [
      { title: "Golfam", subtitle: "150'den fazla bilboard, full-stack bir Nuxt 4 uygulaması olarak yeniden yazıldı" },
      { title: "2,25 sn → 10–25 ms", subtitle: "SSR ve önbellekleme ile sunucu yanıt süresi" },
      { title: "360+ test", subtitle: "PostgreSQL, onaylı rezervasyonların çakışmasını önler" },
    ],
    points: [],
    caseStudy: {
      problem:
        "Golfam, mevcut WordPress sayfalarına erişimi koruyarak halka açık reklam panosu kataloğuna çevrim içi rezervasyon talepleri, müşteri hesapları ve bir personel paneli eklemek istiyordu.",
      built: [
        "Halka açık bir katalog ve iki yüklenebilir PWA (müşteri paneli ve personel yönetim paneli) içeren Nuxt 4 ve PostgreSQL platformu.",
        "Nitro üzerinde bir Node.js backend: Zod doğrulamalı 89 API rotası, SMS tek kullanımlık kod ve şifreyle giriş, iptal edilebilir oturumlar ve rol tabanlı erişim kontrolü.",
        "Açık ve koyu temalı, genel aramalı, Celali takvimli tarih girişli ve three.js 3D hero'lu, mobil öncelikli bir RTL arayüz.",
      ],
      decisions: [
        "Aynı reklam panosu yüzeyi için onaylanmış rezervasyonların çakışmasını bir PostgreSQL exclusion constraint ile önledim. Rezervasyon akışını eşzamanlılık testleriyle doğruladım.",
        "Nuxt geçişinde eski WordPress sayfalarına erişimi korudum ve gerektiğinde yönlendirmeler kullandım.",
        "Docker Compose ve Nginx ile yayına aldım; GitHub Actions her push'ta tüm test paketini çalıştırıyor.",
      ],
      results: [
        "SSR ve önbellekleme ile sunucu yanıt süresi 2,25 sn'den 10–25 ms'ye (production build üzerinde ölçüldü).",
        "3D hero'daki draw call sayısı aynı görsel kalitede 163'ten 44'e indi.",
        "20 tabloluk bir PostgreSQL şeması üzerinde CI'da 360'tan fazla test.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [{ label: "visitGolfam", href: "https://golfamagency.ir/" }],
  },
  {
    id: "vue-smart-loading-kit",
    featured: false,
    title: "Vue Smart Loading Kit",
    subtitle: "Açık kaynak Vue 3 kütüphanesi",
    points: [
      "MIT lisanslı bir Vue 3 + TypeScript kütüphanesini npm'de yayınladım ve sürdürüyorum: skeleton'lar, spinner'lar, ilerleme çubukları, SmartLoader ve PageProgress; Nuxt için SSR uyumlu.",
      "Gerçek içeriği yalnızca CSS ile ona uyan bir skeleton'a dönüştüren v-skeleton direktifini geliştirdim: DOM'u hiç değiştirmez, bu yüzden her Vue içeriğiyle çalışır ve düzen kaymasına yol açmaz; bu, gerçek tarayıcı testleriyle doğrulandı.",
      "SmartLoader'ı hızlı isteklerde yanıp sönmeyecek, yavaş isteklerde kesilip gelmeyecek şekilde tasarladım ve kütüphaneyi birim ve tarayıcı testleri, mutasyon testi ve CI ile destekledim.",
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
    subtitle: "Yapay zekâ destekli beslenme ve fitness paneli",
    points: [
      "Görsel LLM'ler (Google Gemini veya Claude API) üzerinde çalışan, fotoğraftan besin değeri çıkaran bir uygulama geliştirdim; API anahtarı olmadan çalışan bir demo modu var.",
      "Gemini ve Claude'u ortak bir sağlayıcı arayüzünün arkasına koydum; böylece uygulamanın geri kalanı hiçbir model API'sine bağımlı değil.",
      "Tek bir Zod şemasıyla istekleri doğruladım, arayüzü tipledim ve modelin yapılandırılmış JSON çıktısını tanımladım; API anahtarları sunucuda kalıyor.",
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
    subtitle: "Yemek sipariş uygulaması",
    points: [
      "İlk Next.js projemi yeniden yazdım; Pages Router, Redux ve Firebase'den App Router, Server Actions ve Supabase'e taşıdım.",
      "Row Level Security ile uygulanan müşteri ve yönetici rolleri, sunucu tarafında sipariş fiyatlandırması ve lint, test ve build çalıştıran CI ekledim.",
    ],
    stack: ["Next.js 16", "React 19", "Supabase", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
];
