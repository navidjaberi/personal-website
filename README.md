# Navid Jaberi | Personal Website

Portfolio of Navid Jaberi, a Full-Stack Engineer with 4+ years of professional frontend experience, primarily with Vue, Nuxt and TypeScript, alongside React and Next.js. It features my end-to-end work on Golfam and the open-source tools I maintain.

**Live:** https://navidjaberi.vercel.app

## Features

- Three languages, English, Persian and Turkish, with locale-based routing (`/en`, `/fa`, `/tr`) and a full right-to-left layout for Persian
- Dark and light themes that follow the system setting and can be switched by hand
- Sections for About, Experience, Skills, Projects and Contact, with smooth scrolling between them
- Page and scroll animations with Framer Motion: tilt cards, a scroll-drawn experience timeline and count-up stats
- A 3D tri-vision billboard for the featured project and an interactive point-field background, built with three.js and loaded only when needed
- Two downloadable resumes (Full-Stack and Frontend)

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and TypeScript
- [next-intl](https://next-intl.dev/) for translations and localized routing
- [Tailwind CSS](https://tailwindcss.com/) for styling, [next-themes](https://github.com/pacocoursey/next-themes) for theming
- [Framer Motion](https://www.framer.com/motion/) for animation, [three.js](https://threejs.org/) with [React Three Fiber](https://r3f.docs.pmnd.rs/) for 3D
- Deployed on [Vercel](https://vercel.com/)

## Project structure

```
messages/           translation files (en.json, fa.json, tr.json)
src/app/[locale]/   localized layout and page
src/i18n/           routing and request config for next-intl
src/components/     page sections and reusable components
public/             images, flags, fonts and resume files
```

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Contact

[Email](mailto:navidjaberi5@gmail.com) · [LinkedIn](https://www.linkedin.com/in/navid-jaberi) · [GitHub](https://github.com/navidjaberi)
