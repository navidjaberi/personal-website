"use client";

import landingImage from "@/public/img/landing.jpg";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { hoverTap } from "@/src/components/motion";
import TiltCard from "@/src/components/fx/TiltCard";
import Magnetic from "@/src/components/fx/Magnetic";

export default function Home() {
  const t = useTranslations("hero");

  return (
    <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pb-12 pt-6 text-start text-[#271C35] dark:text-white sm:px-8 md:min-h-[min(100svh,54rem)] md:grid-cols-2 md:gap-10 md:pb-12 md:pt-28 lg:grid-cols-[2fr_3fr]">
      <div className="min-w-0">
        <h1 className="portfolio-name text-balance font-black leading-[1.06] text-[clamp(2.5rem,6vw,5.5rem)]">
          {t("name")}
        </h1>

        <p className="mt-4 text-lg font-semibold text-lightPrimary dark:text-darkSecondary sm:text-xl">
          {t("role")}
        </p>
        <p className="mt-1 text-sm text-lightPrimary dark:text-darkSecondary">
          <bdi dir="ltr">{t("stack")}</bdi>
        </p>
        <p className="mt-2 text-xs text-black/75 dark:text-white/75 sm:text-sm">
          {t("location")}
        </p>
        <p className="mt-4 max-w-prose text-sm leading-relaxed text-black dark:text-white sm:text-base">
          {t("description")}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Magnetic>
            <motion.a
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-3xl border border-lightPrimary bg-lightPrimary px-4 py-2 text-sm font-medium text-white shadow-md hover:bg-darkPrimary dark:border-white dark:bg-white dark:text-black dark:hover:bg-white/90"
              href="/resume/Navid-Jaberi-Resume-Frontend.pdf"
              download
              {...hoverTap}
            >
              <ArrowDownTrayIcon className="size-4 shrink-0" aria-hidden="true" />
              {t("cv")}
            </motion.a>
          </Magnetic>
          <Magnetic>
            <motion.a
              className="inline-flex min-h-11 items-center justify-center rounded-3xl border border-lightPrimary bg-lightSecondary px-4 py-2 text-sm font-medium text-lightPrimary hover:bg-white/50 dark:border-darkSecondary dark:bg-transparent dark:text-darkSecondary dark:hover:bg-white/10"
              href="#contact"
              {...hoverTap}
            >
              {t("contact")}
            </motion.a>
          </Magnetic>
        </div>
      </div>

      <div className="min-w-0">
        <TiltCard max={5}>
          <Image
            priority
            placeholder="blur"
            src={landingImage}
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
            alt=""
            className="h-auto w-full dark:grayscale"
          />
        </TiltCard>
      </div>
    </div>
  );
}
