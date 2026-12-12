export const projectsEn = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "Commercial billboard booking platform · sole developer",
    status: "Live in production",
    stats: [
      { to: 150, suffix: "+", label: "billboards in the catalogue" },
      { to: 2, label: "installable PWAs" },
      { to: 360, suffix: "+", label: "tests in CI" },
      { from: 163, to: 44, label: "draw calls in the measured 3D hero scene, down from 163" },
    ],
    billboard: [
      { title: "Golfam", subtitle: "Filterable catalogue of 150+ billboards" },
      { title: "2 installable PWAs", subtitle: "Separate customer and staff admin portals" },
      { title: "360+ tests in CI", subtitle: "Booking safeguards and automated tests" },
    ],
    points: [],
    caseStudy: {
      problem:
        "Golfam wanted to reduce manual work in booking requests and contract registration while keeping its existing WordPress pages accessible. I helped shape the booking and contract workflows before building them into the platform.",
      built: [
        "A server-rendered Nuxt 4 platform with a filterable public billboard catalogue and separate installable customer and staff admin PWAs.",
        "Node.js/Nitro booking and authentication flows with Zod, SMS one-time codes, password login, revocable sessions and role-based access control.",
        "A mobile-first RTL interface with global search, light and dark themes, a Jalali date input and a three.js hero.",
      ],
      decisions: [
        "Used a PostgreSQL exclusion constraint to prevent overlapping confirmed bookings for the same billboard face. Covered the booking flow with concurrency tests.",
        "Preserved access to legacy WordPress pages during the Nuxt migration, using redirects where needed.",
        "Shipped on Docker Compose and Nginx, with GitHub Actions running the full test suite on every push.",
      ],
      results: [
        "Reduced manual handling of booking requests and contract registration.",
        "Reduced draw calls from 163 to 44 in the measured hero scene, paused rendering off-screen and supported reduced motion.",
        "GitHub Actions CI ran 360+ tests.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [{ label: "visitGolfam", href: "https://golfamagency.ir/" }],
  },
  {
    id: "vue-smart-loading-kit",
    featured: false,
    title: "Vue Smart Loading Kit",
    subtitle: "Creator & Maintainer · Open-source Vue 3 library",
    points: [
      "I created and maintain this MIT-licensed Vue 3 and TypeScript library, available on npm. It includes Nuxt-compatible skeletons, spinners, SmartLoader and PageProgress.",
      "Built a CSS-based v-skeleton directive to address limitations I encountered with Vuetify skeletons at Dongi and reduce manual placeholder-layout work. Verified its behavior in browser tests.",
      "Designed SmartLoader to reduce loading flicker and backed the library with unit, browser and mutation tests in CI.",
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
    points: [
      "I built the original during my internship as my first React project. I later rebuilt it with the Next.js 16 App Router, Server Actions and Supabase.",
      "The rebuild has responsive customer and admin interfaces with dark mode. Supabase Row Level Security enforces access, and order totals are calculated on the server.",
    ],
    stack: ["React", "Next.js 16", "Supabase"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
];
