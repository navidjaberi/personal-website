"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { fadeUp } from "@/src/components/motion";
import ExperiencesCard from "@/src/components/base/experience/ExperienceCard";
import { getExperiences } from "../base/experience/experienceHelper";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";

const Experiences = () => {
  const locale = useLocale();
  const t = useTranslations("nav");
  const experiences = getExperiences(locale);
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 75%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <div className=" mx-auto dark:text-white text-lightPrimary pt-5 ">
      <motion.div
        className="flex items-center justify-center md:mt-16 mt-10"
        {...fadeUp}
      >
        <div className="w-1/5 h-0.5  bg-lightPrimary dark:bg-white"></div>
        <h2
          className="md:text-4xl  text-2xl px-4 py-2 "
          style={{ fontFamily: "serif" }}
        >
          {t("experiences")}
        </h2>
        <div className="w-1/5 h-0.5  bg-lightPrimary dark:bg-white"></div>
      </motion.div>
      <div
        className="md:w-3/6 md:px-0 px-4 mx-auto text-lg leading-6 md:text-xs "
        dir={locale === "fa" ? "rtl" : "ltr"}
      >
        <div ref={list} className="relative ps-6 md:ps-0">
          {/* timeline that draws itself as you scroll */}
          <div className="absolute top-10 bottom-0 start-2 md:-start-8 w-0.5 bg-lightPrimary/15 dark:bg-white/10" />
          <motion.div
            className="absolute top-10 bottom-0 start-2 md:-start-8 w-0.5 origin-top bg-lightPrimary dark:bg-darkSecondary"
            style={{ scaleY: progress }}
          />
          {experiences.map((i) => (
            <div key={i.id} className="relative">
              <motion.span
                className="absolute top-[3.6rem] -start-[1.3rem] md:-start-[2.35rem] w-3 h-3 rounded-full border-2 border-lightPrimary dark:border-darkSecondary bg-[#DDD0C8] dark:bg-black"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 1, margin: "0px 0px -35% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              />
              <ExperiencesCard
                date={i.date}
                type={i.type}
                title={i.title}
                points={i.points}
                skills={i.skills}
                link={i.link}
                projectLinks={i.projectLinks}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Experiences;
