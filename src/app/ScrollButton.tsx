"use client";

import { useEffect, useState } from "react";
import { ArrowLongUpIcon } from "@heroicons/react/24/solid";
import { useTranslations } from "next-intl";

export default function ScrollButton() {
  const [visible, setVisible] = useState(false);
  const t = useTranslations("nav");

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 600);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="fixed bottom-6 end-4 z-50 flex size-11 items-center justify-center rounded-full border border-lightPrimary bg-lightSecondary text-lightPrimary hover:bg-white dark:border-darkSecondary dark:bg-darkPrimary dark:text-white dark:hover:bg-black md:bottom-10 md:end-10 md:size-14"
      onClick={() => {
        document.getElementById("home")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
      aria-label={t("scrollToTop")}
    >
      <ArrowLongUpIcon className="size-6 md:size-9" aria-hidden="true" />
    </button>
  );
}
