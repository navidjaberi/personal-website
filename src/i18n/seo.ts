import { routing } from "./routing";

export const siteUrl = "https://navidjaberi.vercel.app";

export const localeAlternates = Object.fromEntries([
  ...routing.locales.map((locale) => [locale, `${siteUrl}/${locale}`]),
  ["x-default", `${siteUrl}/${routing.defaultLocale}`],
]);
