"use client";

import type { PortfolioEntry } from "@/app/lib/definitions";
import { motion } from "framer-motion";
import { useState } from "react";
import { ProjectCard } from "./projectcard";
import Link from "next/link";
import {
  FaLaptopCode,
  FaVrCardboard,
  FaGraduationCap,
  FaAward,
  FaEnvelopeOpenText,
  FaProjectDiagram,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const viewportSettings = {
  once: true,
  amount: 0.45,
  margin: "-10% 0px",
};

export function LandingSections({ featured }: { featured: PortfolioEntry[] }) {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <div className="no-scrollbar scroll-smooth mx-auto flex h-screen max-w-6xl flex-col snap-y snap-mandatory overflow-y-scroll overflow-x-hidden px-6 pb-0 pt-0 sm:px-8 sm:pr-20 lg:px-12 lg:pr-24">
      <motion.section
        id="hero"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="relative flex min-h-screen snap-start flex-col items-center justify-center overflow-hidden p-6 text-center shadow-xl dark:border-zinc-800 dark:from-zinc-900/60 dark:via-zinc-900/70 dark:to-blue-950/40"
      >
        
        <div className="relative z-10 flex flex-col items-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">
            Portifolio
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            Marcos Vinicios Cordeiro Pires Junior
          </h1>
          <p className="mt-2 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
            AR/VR, event applications, and quick minigames
          </p>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-300">
            Explore live experiences I’ve shipped across Unity, web, and spatial interfaces
            <br />scroll to step through the highlights.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2 text-blue-700/90 dark:text-blue-200/80">
            <p className="text-xs font-semibold uppercase tracking-[0.28em]">Scroll to explore</p>
            <FaChevronDown className="h-5 w-5 animate-bounce" aria-hidden />
          </div>
        </div>
      </motion.section>

      <motion.section
        id="resume"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start items-center"
      >
        <div className="w-full rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <FaLaptopCode className="h-6 w-6 text-blue-600 dark:text-blue-300" aria-hidden />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
                  Quick resume
                </p>
                <h2 className="text-2xl font-bold">10+ years crafting interactive experiences</h2>
              </div>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
            >
              View full resume <FaArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-6 flex flex-col gap-4 text-sm text-zinc-700 dark:text-zinc-300">
            <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 leading-relaxed dark:border-zinc-800/70 dark:bg-zinc-900/60">
              <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                <FaVrCardboard className="h-5 w-5 text-blue-600 dark:text-blue-300" aria-hidden />
                Summary
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                10+ years delivering Unity3D apps and interactive experiences (AR/VR, geolocation, photobooths).
                IT planning/management (CEFET-MG), instrumentation (SENAI-SP), partial Digital Games at PUC-MG.
                OBMEP medalist, Brazil Game Jam 2nd place, Hostnet Algorithm Olympiad finalist.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="skills"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start items-center"
      >
        <div className="w-full rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <FaLaptopCode className="h-6 w-6 text-blue-600 dark:text-blue-300" aria-hidden />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
                  Skills and highlights
                </p>
                <h2 className="text-2xl font-bold">What I bring to projects</h2>
              </div>
            </div>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
            >
              View full resume <FaArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

            <div className="mt-6 flex flex-col gap-4 text-sm text-zinc-700 dark:text-zinc-300">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  <FaLaptopCode className="h-5 w-5 text-blue-600 dark:text-blue-300" aria-hidden />
                  Stack
                </div>
                <p className="mt-1 text-sm leading-relaxed">Unity3D, C#, PHP, JS/HTML, MySQL, AR/VR for PC, mobile, web.</p>
              </div>

              <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  <FaGraduationCap className="h-5 w-5 text-blue-600 dark:text-blue-300" aria-hidden />
                  Education
                </div>
                <p className="mt-1 text-sm leading-relaxed">
                  CEFET-MG (IT planning/management); SENAI-SP (Instrumentation); partial PUC-MG (Digital Games).
                </p>
              </div>

              <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  <FaAward className="h-5 w-5 text-blue-600 dark:text-blue-300" aria-hidden />
                  Achievements
                </div>
                <p className="mt-1 text-sm leading-relaxed">OBMEP medalist; Brazil Game Jam 2nd place; OAH finalist.</p>
              </div>

              <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  <FaEnvelopeOpenText className="h-5 w-5 text-blue-600 dark:text-blue-300" aria-hidden />
                  Contact
                </div>
                <p className="mt-1 text-sm leading-relaxed">
                  <a className="font-semibold text-blue-600 hover:underline dark:text-blue-300" href="mailto:mvcpires@gmail.com">
                    mvcpires@gmail.com
                  </a>
                  <br />Advanced English (writing, reading, listening).
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="relative" id="cases">
        <div className="sticky top-20 z-10 flex flex-col items-center gap-3 pb-2 sm:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
            A few work cases
          </p>
          <div className="flex items-center gap-2">
            {featured.map((_, idx) => {
              const isActive = idx === activeCase;
              return (
                <span
                  key={`dot-${idx}`}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    isActive
                      ? "bg-blue-600 shadow-[0_0_0_6px_rgba(37,99,235,0.15)] dark:bg-blue-300"
                      : "bg-zinc-300 opacity-70 dark:bg-zinc-600"
                  }`}
                  aria-hidden
                />
              );
            })}
          </div>
        </div>

        {featured.map((entry, idx) => (
          <motion.section
            key={`${entry.id}-${idx}`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            onViewportEnter={() => setActiveCase(idx)}
            className="flex min-h-screen snap-start flex-col justify-center gap-4 pt-16"
          >
            <div className="no-scrollbar max-h-[80vh] overflow-y-auto pr-1">
              <div className="mx-auto flex w-full max-w-4xl justify-center px-1 sm:px-3">
                <ProjectCard entry={entry} />
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start items-center justify-center"
      >
        <div className="w-full rounded-2xl border border-zinc-200 bg-gradient-to-br from-white/85 via-white/90 to-blue-50/70 p-8 shadow-xl backdrop-blur dark:from-zinc-900/80 dark:via-zinc-900/70 dark:to-blue-950/40 dark:border-zinc-800">
          <div className="flex flex-col gap-4 text-center">
            <div className="flex items-center justify-center gap-3 text-blue-700 dark:text-blue-200">
              <FaProjectDiagram className="h-7 w-7" aria-hidden />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">View more projects</p>
            </div>
            <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Explore the full gallery</h3>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              Browse all web, AR/VR, and experiential builds, including prototypes, launches, and event-ready demos with
              real-world constraints.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                View all projects <FaArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-700 transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-800 dark:border-blue-900 dark:text-blue-200 dark:hover:border-blue-700"
              >
                View resume <FaArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
