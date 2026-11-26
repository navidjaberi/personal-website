"use client";

import { useEffect, useRef, useState, useTransition, type MouseEvent } from "react";
import { Bars3Icon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import FlagImage from "@/src/components/base/header/FlagImage";
import { usePathname, useRouter } from "../i18n/navigation";

const languages = [
  { code: "en", name: "English", flag: "/flags/us.svg" },
  { code: "fa", name: "\u0641\u0627\u0631\u0633\u06cc", flag: "/flags/ir.svg" },
  { code: "tr", name: "T\u00fcrk\u00e7e", flag: "/flags/tr.svg" },
];

const sectionIds = ["home", "about", "experiences", "projects", "skills", "contact"];

export default function Header() {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [atTop, setAtTop] = useState(true);
  const languageMenu = useRef<HTMLDivElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");
  const currentLanguage = languages.find((language) => language.code === locale) ?? languages[0];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    const updateActiveSection = () => {
      setAtTop(window.scrollY <= 800);
      let current = "home";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= 112) {
          current = section.id;
        }
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
        current = "contact";
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname, locale]);

  useEffect(() => {
    if (!languageOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!languageMenu.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [languageOpen]);

  useEffect(() => {
    if (!languageOpen && !menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      if (languageOpen) {
        setLanguageOpen(false);
        languageButton.current?.focus();
      } else {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [languageOpen, menuOpen]);

  const selectLanguage = (code: string) => {
    setLanguageOpen(false);
    languageButton.current?.focus();
    if (code === locale) return;

    const href = pathname + window.location.search + window.location.hash;
    startTransition(() => router.replace(href, { locale: code }));
  };

  const navigateToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    setMenuOpen(false);
    document.getElementById(id)?.focus({ preventScroll: true });
  };

  return (
    <header
      className={`relative z-50 grid h-16 grid-cols-[1fr_auto_auto] items-center gap-2 px-4 text-lightPrimary dark:text-white md:fixed md:inset-x-0 md:mx-auto md:w-[calc(100%_-_2rem)] md:max-w-[700px] md:grid-cols-[auto_1fr_auto] md:bg-lightPrimary md:px-3 md:text-white md:transition-[top,border-radius] md:duration-300 md:motion-reduce:transition-none md:dark:bg-darkPrimary ${atTop ? "md:top-8 md:rounded-full" : "md:top-0 md:rounded-b-3xl"}`}
    >
      <button
        ref={menuButton}
        type="button"
        className="flex size-11 items-center justify-center justify-self-start rounded-lg hover:bg-black/5 dark:hover:bg-white/10 md:hidden"
        aria-label={t("menu")}
        aria-controls="section-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Bars3Icon className="size-6" aria-hidden="true" />
      </button>

      <nav
        id="section-navigation"
        aria-label={t("primaryNavigation")}
        className={`absolute inset-x-4 top-full rounded-xl border border-lightPrimary/30 bg-lightSecondary p-2 shadow-lg dark:border-darkSecondary/30 dark:bg-darkPrimary md:static md:col-start-2 md:row-start-1 md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none md:dark:bg-transparent ${menuOpen ? "block" : "hidden"}`}
      >
        <ul className="md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-3 lg:gap-x-5">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={(event) => navigateToSection(event, id)}
                className="block rounded-md px-2 py-3 text-start text-sm text-lightPrimary hover:bg-black/5 aria-[current=location]:font-bold dark:text-white dark:hover:bg-white/10 md:py-2 md:text-center md:text-xs md:text-white md:hover:bg-white/10 md:aria-[current=location]:underline md:aria-[current=location]:underline-offset-4"
              >
                {t(id)}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="col-start-2 row-start-1 flex size-11 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 md:col-start-1 md:hover:bg-white/10"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label={t("toggleTheme")}
      >
        {mounted && (resolvedTheme === "dark" ? (
          <SunIcon className="size-6" aria-hidden="true" />
        ) : (
          <MoonIcon className="size-6" aria-hidden="true" />
        ))}
      </button>

      <div ref={languageMenu} className="relative col-start-3 row-start-1">
        <button
          ref={languageButton}
          type="button"
          onClick={() => setLanguageOpen((open) => !open)}
          aria-label={`${t("changeLanguage")} (${currentLanguage.name})`}
          aria-controls="language-options"
          aria-expanded={languageOpen}
          className="flex size-11 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 md:hover:bg-white/10"
        >
          <FlagImage
            key={currentLanguage.flag}
            src={currentLanguage.flag}
            alt=""
            size={24}
            pending={isPending}
            className="size-6"
          />
        </button>

        <ul
          id="language-options"
          hidden={!languageOpen}
          className="absolute end-0 mt-2 w-44 rounded-xl border border-lightPrimary/30 bg-lightSecondary p-1 shadow-xl dark:border-darkSecondary/30 dark:bg-darkPrimary"
        >
          {languages.map((language) => (
            <li key={language.code}>
              <button
                type="button"
                onClick={() => selectLanguage(language.code)}
                aria-current={language.code === locale ? "true" : undefined}
                className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-start text-lightPrimary hover:bg-black/5 aria-[current=true]:font-bold dark:text-white dark:hover:bg-white/10"
              >
                <FlagImage src={language.flag} alt="" size={24} className="size-6" />
                <span lang={language.code}>{language.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
