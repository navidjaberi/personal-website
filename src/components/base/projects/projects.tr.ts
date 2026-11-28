export const projectsTr = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "Ticari reklam panosu rezervasyon platformu · tek geliştirici",
    status: "Yayında",
    stats: [
      { to: 150, suffix: "+", label: "katalogdaki reklam panosu" },
      { to: 2, label: "yüklenebilir PWA" },
      { to: 360, suffix: "+", label: "CI’da test" },
      { from: 163, to: 44, label: "ölçülen 3D hero sahnesinde draw call, önceki sayı 163" },
    ],
    billboard: [
      { title: "Golfam", subtitle: "150’den fazla reklam panosunu içeren filtrelenebilir katalog" },
      { title: "2 yüklenebilir PWA", subtitle: "Ayrı müşteri ve personel yönetim panelleri" },
      { title: "CI’da 360+ test", subtitle: "Rezervasyon kısıtları ve otomatik testler" },
    ],
    points: [],
    caseStudy: {
      problem:
        "Golfam, eski WordPress sayfalarına erişimi korurken rezervasyon talepleri ve sözleşme kaydındaki manuel işleri azaltmak istiyordu.",
      built: [
        "Sunucu tarafında render edilen Nuxt 4 platformu, filtrelenebilir genel katalog ve ayrı yüklenebilir müşteri ve personel PWA’ları.",
        "Zod doğrulaması, tek kullanımlık SMS kodu, parola, iptal edilebilir oturumlar ve rol tabanlı erişim içeren Node.js/Nitro rezervasyon ve kimlik doğrulama akışları.",
        "Genel arama, açık ve koyu tema, Celali takvimli tarih girişi ve three.js hero içeren mobil öncelikli RTL arayüz.",
      ],
      decisions: [
        "Aynı reklam panosu yüzeyi için onaylanmış rezervasyonların çakışmasını bir PostgreSQL exclusion constraint ile önledim. Rezervasyon akışını eşzamanlılık testleriyle doğruladım.",
        "Nuxt geçişinde eski WordPress sayfalarına erişimi korudum ve gerektiğinde yönlendirmeler kullandım.",
        "Docker Compose ve Nginx ile yayına aldım; GitHub Actions her push'ta tüm test paketini çalıştırıyor.",
      ],
      results: [
        "Rezervasyon talepleri ve sözleşme kaydındaki manuel işler azaldı.",
        "Ölçülen hero sahnesinde draw call sayısı 163’ten 44’e düştü. Ekran dışı çizim durduruldu ve azaltılmış hareket desteği eklendi.",
        "GitHub Actions CI’da 360’tan fazla test çalıştırıldı.",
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
      "Nuxt uyumlu skeleton’lar, spinner’lar, SmartLoader ve PageProgress sunan MIT lisanslı Vue 3 ve TypeScript kütüphanesini npm’de yayımladım ve sürdürüyorum.",
      "Dongi’de Vuetify skeleton’larıyla karşılaştığım sınırlamaları gidermek ve yer tutucuları elle yerleştirme işini azaltmak için CSS tabanlı v-skeleton direktifini geliştirdim. Davranışı tarayıcı testleriyle doğruladım.",
      "SmartLoader’ı yükleme sırasında oluşan titremeyi azaltmak için tasarladım. Kütüphaneyi CI’da birim, tarayıcı ve mutasyon testleriyle destekledim.",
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
    subtitle: "Yemek siparişi demosu",
    points: [
      "İlk React projemi stajım sırasında geliştirdim. Daha sonra Next.js 16 App Router, Server Actions ve Supabase ile yeniden geliştirdim.",
      "Yeni sürüm, karanlık mod desteğiyle farklı ekranlara uyum sağlayan müşteri ve yönetici arayüzleri sunuyor. Erişim Supabase Row Level Security ile denetleniyor, sipariş toplamları sunucuda hesaplanıyor.",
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
    subtitle: "Yapay zekâ araçlarıyla oluşturulan beslenme ve fitness prototipi",
    points: [
      "Yemek fotoğrafından tahmini besin değerlerini görüntüleyebilir, porsiyonları ayarlayabilir, öğeleri çıkarabilir ve öğünü kaydedebilirsiniz.",
      "Demo modu API anahtarı olmadan örnek öğünler gösterir. Yapılandırıldığında fotoğraf analizi için Gemini veya Claude kullanılabilir.",
      "Panel, kalori ve makro besin hedeflerini, öğün geçmişini ve ilerlemeyi İngilizce ve Farsça gösterir. Sağdan sola düzeni destekler.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Zustand", "Zod"],
    links: [
      { label: "demo", href: "https://fitplate-neon.vercel.app/" },
      { label: "github", href: "https://github.com/navidjaberi/fitplate" },
    ],
  },
];
