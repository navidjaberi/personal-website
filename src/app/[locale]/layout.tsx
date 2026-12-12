import "../globals.css";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import Providers from "../providers";
import { Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/src/i18n/routing";
import { localeAlternates, siteUrl } from "@/src/i18n/seo";
const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
});
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}) {
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: "meta" });
  const ogLocales: Record<string, string> = {
    en: "en_US",
    fa: "fa_IR",
    tr: "tr_TR",
  };

  return {
    metadataBase: new URL(siteUrl),
    title: t("title"),
    description: t("description"),
    icons: {
      icon: "/img/favicon.svg",
      shortcut: "/img/favicon.svg",
    },
    alternates: {
      canonical: `/${locale}`,
      languages: localeAlternates,
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `/${locale}`,
      siteName: "Navid Jaberi",
      locale: ogLocales[locale] ?? "en_US",
      alternateLocale: Object.entries(ogLocales)
        .filter(([key]) => key !== locale)
        .map(([, value]) => value),
      type: "website",
      images: ["/img/social-preview.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: ["/img/social-preview.jpg"],
    },
  };
}
export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={vazirmatn.variable}
      suppressHydrationWarning
    >
      <body
        className="App bg-[#DDD0C8] dark:bg-[#0c0a09] transition-colors"
      >
        <NextIntlClientProvider messages={messages}>
          <Providers>
            {children}
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
