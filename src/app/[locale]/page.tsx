"use client";

import Home from "@/src/components/sections/Home";
import About from "@/src/components/sections/About";
import Experiences from "@/src/components/sections/Experiences";
import Projects from "@/src/components/sections/Projects";
import Skills from "@/src/components/sections/Skills";
import Contact from "@/src/components/sections/Contact";
import Header from "@/src/components/Header";
import ScrollButton from "../ScrollButton";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import AnimatedCursor from "react-animated-cursor";

const Background3D = dynamic(() => import("@/src/components/fx/Background3D"), {
  ssr: false,
});

export default function PortfolioPage() {
  const progressBar = useRef<HTMLDivElement>(null);
  const t = useTranslations("nav");

  useEffect(() => {
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? window.scrollY / height : 0;
      if (progressBar.current) {
        progressBar.current.style.width = `${Math.min(1, Math.max(0, progress)) * 100}%`;
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[10000] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-black"
      >
        {t("skipToContent")}
      </a>

      <div className="hidden md:block md:motion-reduce:hidden" aria-hidden="true">
        <AnimatedCursor
          innerSize={0}
          outerSize={35}
          innerScale={1}
          outerScale={2}
          outerAlpha={0}
          showSystemCursor
          outerStyle={{ border: "1px solid var(--cursor-color)" }}
          clickables={["a", "button"]}
        />
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-[3px]" aria-hidden="true">
        <div ref={progressBar} className="h-full w-0 bg-[#3b82f6]" />
      </div>

      <Header />
      <Background3D />

      <main id="main-content" tabIndex={-1} className="portfolio-content">
        <section id="home" tabIndex={-1}>
          <Home />
        </section>

        <section id="about" tabIndex={-1}>
          <About />
        </section>

        <section id="experiences" tabIndex={-1}>
          <Experiences />
        </section>

        <section id="projects" tabIndex={-1}>
          <Projects />
        </section>

        <section id="skills" tabIndex={-1}>
          <Skills />
        </section>

        <section id="contact" tabIndex={-1}>
          <Contact />
        </section>
      </main>
      <ScrollButton />
    </>
  );
}
