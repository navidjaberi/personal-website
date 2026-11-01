export const projectsEn = [
  {
    id: "golfam",
    featured: true,
    title: "Golfam",
    subtitle: "Full-stack rebuild of an advertising agency's site · sole developer",
    status: "Launching November 2026",
    stats: [
      { to: 360, suffix: "+", label: "tests in CI" },
      { from: 2250, to: 25, suffix: " ms", done: "10–25 ms", label: "server response, down from 2.25 s" },
      { to: 89, label: "API routes" },
      { from: 163, to: 44, label: "draw calls in the 3D hero, down from 163" },
    ],
    billboard: [
      { title: "Golfam", subtitle: "150+ billboards, rebuilt as a full-stack Nuxt 4 app" },
      { title: "2.25 s → 10–25 ms", subtitle: "Server response time with SSR and caching" },
      { title: "360+ tests", subtitle: "20 PostgreSQL tables, 89 API routes, no double bookings" },
    ],
    points: [],
    caseStudy: {
      problem:
        "Golfam, an outdoor-advertising agency with 150+ billboards, ran on WordPress and WooCommerce, with server responses around 2.25 s. The new site needed online bookings, customer accounts and a staff admin, without losing any of its 300 indexed URLs.",
      built: [
        "A Nuxt 4 + PostgreSQL app in three parts: a public catalogue, a customer panel and a staff admin, each an installable PWA.",
        "A Node.js backend on Nitro: 89 API routes with Zod validation, SMS one-time-code and password login, revocable sessions and role-based access control.",
        "A mobile-first RTL interface with light and dark themes, global search, a Jalali date input and a three.js 3D hero.",
      ],
      decisions: [
        "Made double booking impossible in the database itself, not just in app code, and covered it with concurrency tests.",
        "Kept every one of the 300 indexed URLs exactly as it was, so the move wouldn't cost the agency its search traffic.",
        "Shipped on Docker Compose and Nginx, with GitHub Actions running the full test suite on every push.",
      ],
      results: [
        "Server response time down from 2.25 s to 10–25 ms with SSR and caching (measured on a production build).",
        "Draw calls in the 3D hero cut from 163 to 44 at the same visual detail.",
        "360+ tests in CI over a 20-table PostgreSQL schema.",
      ],
    },
    stack: ["Nuxt 4", "TypeScript", "Node.js (Nitro)", "PostgreSQL", "Zod", "Docker", "Vitest", "Playwright"],
    links: [],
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
    id: "fitplate",
    featured: false,
    title: "FitPlate",
    subtitle: "AI nutrition & fitness dashboard",
    points: [
      "Built a photo-to-nutrition app on vision LLMs (Google Gemini or Claude API), with a demo mode that runs without an API key.",
      "Put Gemini and Claude behind one shared provider interface, so the rest of the app never depends on a specific model API.",
      "Used one Zod schema to validate requests, type the UI and define the model's structured JSON output, keeping API keys on the server.",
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
    subtitle: "Food ordering app",
    points: [
      "Rebuilt my first Next.js project, moving it from Pages Router, Redux and Firebase to App Router, Server Actions and Supabase.",
      "Added customer and admin roles enforced with Row Level Security, server-side order pricing, and CI running lint, tests and build.",
    ],
    stack: ["Next.js 16", "React 19", "Supabase", "GitHub Actions"],
    links: [
      { label: "demo", href: "https://food-corner-beta-gray.vercel.app" },
      { label: "github", href: "https://github.com/navidjaberi/food-corner" },
    ],
  },
];
