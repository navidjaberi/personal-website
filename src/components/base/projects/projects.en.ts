export const projectsEn = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "Commercial billboard booking platform · sole developer",
    status: "Live in production",
    stats: [
      { to: 360, suffix: "+", label: "tests in CI" },
      { from: 2250, to: 25, suffix: " ms", done: "10–25 ms", label: "server response, down from 2.25 s" },
      { to: 89, label: "API routes" },
      { from: 163, to: 44, label: "draw calls in the 3D hero, down from 163" },
    ],
    billboard: [
      { title: "Golfam", subtitle: "150+ billboards, rebuilt as a full-stack Nuxt 4 app" },
      { title: "2.25 s → 10–25 ms", subtitle: "Server response time with SSR and caching" },
      { title: "360+ tests", subtitle: "PostgreSQL prevents overlapping confirmed bookings" },
    ],
    points: [],
    caseStudy: {
      problem:
        "Golfam needed to add online booking requests, customer accounts and a staff panel to its public billboard catalogue while preserving access to its existing WordPress pages.",
      built: [
        "A Nuxt 4 and PostgreSQL platform with a public catalogue and two installable PWAs: the customer panel and staff admin.",
        "A Node.js backend on Nitro: 89 API routes with Zod validation, SMS one-time-code and password login, revocable sessions and role-based access control.",
        "A mobile-first RTL interface with light and dark themes, global search, a Jalali date input and a three.js 3D hero.",
      ],
      decisions: [
        "Used a PostgreSQL exclusion constraint to prevent overlapping confirmed bookings for the same billboard face. Covered the booking flow with concurrency tests.",
        "Preserved access to legacy WordPress pages during the Nuxt migration, using redirects where needed.",
        "Shipped on Docker Compose and Nginx, with GitHub Actions running the full test suite on every push.",
      ],
      results: [
        "Server response time down from 2.25 s to 10–25 ms with SSR and caching (measured on a production build).",
        "Draw calls in the 3D hero cut from 163 to 44 at the same visual detail.",
        "360+ tests in CI over a 20-table PostgreSQL schema.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [{ label: "visitGolfam", href: "https://golfamagency.ir/" }],
  },
  {
    id: "vue-smart-loading-kit",
    featured: false,
    title: "Vue Smart Loading Kit",
    subtitle: "Open-source Vue 3 library",
    points: [
      "Published and maintain an MIT-licensed Vue 3 + TypeScript library on npm: skeletons, spinners, progress bars, SmartLoader and PageProgress, SSR-safe for Nuxt.",
      "Built a v-skeleton directive that turns real content into a matching skeleton with CSS alone: it never changes the DOM, so it works with any Vue content and causes no layout shift, verified in real-browser tests.",
      "Designed SmartLoader so fast requests never flash and slow ones never blink, and backed the library with unit and browser tests, mutation testing and CI.",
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
    subtitle: "Food ordering demo",
    points: ["My first React demo. The current version uses the Next.js App Router and Supabase."],
    stack: ["Next.js 16", "React 19", "Supabase", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
];
