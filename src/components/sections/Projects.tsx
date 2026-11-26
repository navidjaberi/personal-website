"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/src/components/motion";
import Link from "next/link";
import { getProjects } from "../base/projects/projectHelper";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRightIcon, StarIcon } from "@heroicons/react/24/outline";
import TiltCard from "@/src/components/fx/TiltCard";
import CountUp from "@/src/components/fx/CountUp";
import BillboardSlot from "@/src/components/fx/BillboardSlot";

const ProjectLinks = ({ links }: { links: { href: string; label: string }[] }) => {
  const t = useTranslations("projects");
  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-3 mt-5">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1 text-sm md:text-base px-4 py-1 rounded-3xl border border-lightPrimary text-lightPrimary dark:border-darkSecondary dark:text-darkSecondary hover:bg-lightPrimary/5 dark:hover:bg-white/5"
        >
          {t(label)}
          <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
};

const Projects = () => {
  const locale = useLocale();
  const t = useTranslations("projects");
  const projects = getProjects(locale);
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
          {t("title")}
        </h2>
        <div className="w-1/5 h-0.5  bg-lightPrimary dark:bg-white"></div>
      </motion.div>
      <div
        className="md:w-3/6 md:px-0 px-4 mx-auto"
        dir={locale === "fa" ? "rtl" : "ltr"}
      >
        {projects.map((project) => (
          <motion.div key={project.id} className="mt-10" {...fadeUp}>
            <TiltCard
              max={project.featured ? 4 : 7}
              className={`w-full dark:text-white text-black text-start rounded-xl p-4 md:p-6 bg-[#DDD0C8] dark:bg-black hover:shadow-xl transition-shadow ${
                project.featured
                  ? "border-2 border-lightPrimary dark:border-darkSecondary shadow-lg"
                  : "border border-darkPrimary/30 dark:border-darkSecondary/30"
              }`}
            >
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-xs md:text-sm px-3 py-1 mb-3 rounded-3xl font-medium bg-lightPrimary text-white dark:bg-darkSecondary dark:text-black">
                  <StarIcon className="w-4 h-4" />
                  {t("featured")}
                </span>
              )}
              <h3 className={project.featured ? "md:text-3xl text-xl font-semibold" : "md:text-2xl text-lg"}>
                {project.title}
              </h3>
              <p className="md:text-sm text-xs opacity-60 mt-1">
                {project.subtitle}
              </p>
              {project.status && (
                <p className="inline-block md:text-sm text-xs mt-2 px-3 py-0.5 rounded-3xl border border-lightPrimary text-lightPrimary dark:border-darkSecondary dark:text-darkSecondary">
                  {project.status}
                </p>
              )}
              {project.featured && <ProjectLinks links={project.links} />}
              {project.billboard && (
                <BillboardSlot
                  slides={project.billboard}
                  rtl={locale === "fa"}
                  className="h-56 md:h-72 -mx-4 md:-mx-6 mt-4"
                />
              )}
              {project.stats && (
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-lightPrimary/30 dark:border-darkSecondary/30 px-3 py-2"
                    >
                      <p className="md:text-2xl text-lg font-semibold text-lightPrimary dark:text-darkSecondary">
                        <CountUp
                          from={stat.from}
                          to={stat.to}
                          suffix={stat.suffix}
                          done={stat.done}
                          locale={locale}
                        />
                      </p>
                      <p className="md:text-sm text-xs opacity-70">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
              {project.points.length > 0 && (
                <ul className="md:text-base text-sm mt-4 leading-7 list-disc ps-5 space-y-1">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {project.caseStudy && (
                <div className="md:text-base text-sm leading-7">
                  <h4 className="font-semibold mt-4 text-lightPrimary dark:text-darkSecondary">
                    {t("problem")}
                  </h4>
                  <p className="mt-1">{project.caseStudy.problem}</p>
                  {(["built", "decisions", "results"] as const).map((section) => (
                    <div key={section}>
                      <h4 className="font-semibold mt-4 text-lightPrimary dark:text-darkSecondary">
                        {t(section)}
                      </h4>
                      <ul className="mt-1 list-disc ps-5 space-y-1">
                        {project.caseStudy[section].map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-4" dir="ltr">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="inline-block border text-xs px-2 md:py-1 mt-2 rounded-3xl dark:text-darkSecondary dark:border-darkSecondary bg-darkPrimary text-lightSecondary border-lightPrimary me-1 md:me-2"
                  >
                    {item}
                  </span>
                ))}
              </div>
              {!project.featured && <ProjectLinks links={project.links} />}
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default Projects;
