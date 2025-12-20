"use client";

import type { PortfolioEntry } from "@/app/lib/definitions";
import { motion } from "framer-motion";
import { ProjectCard } from "./projectcard";
import Link from "next/link";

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
  return (
    <div className="no-scrollbar mx-auto flex h-screen max-w-6xl flex-col snap-y snap-mandatory overflow-y-scroll overflow-x-hidden px-4 pb-0 pt-0 sm:px-6 lg:px-8">
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start flex-col items-center justify-center text-center"
      >
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">
          Portfolio
        </p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Hello, welcome to my portfolio!
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">
          Scroll to move through the slides.
        </p>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start items-center pr-12"
      >
        <div className="w-full rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-lg backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
                Quick resume
              </p>
              <h2 className="text-2xl font-bold">Building interactive experiences</h2>
            </div>
          </div>
          <div className="mt-4 grid gap-3 text-base text-zinc-700 dark:text-zinc-300 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">Expertise</p>
              <p className="mt-1 text-sm leading-relaxed">
                AR/VR, interactive installations, Unity/C#, and web experiences.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">Focus</p>
              <p className="mt-1 text-sm leading-relaxed">
                Turning ideas into engaging demos, event experiences, and product showcases.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">Collaboration</p>
              <p className="mt-1 text-sm leading-relaxed">
                Partnering with teams to prototype fast, iterate, and deliver memorable launches.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-100 bg-white/70 p-4 dark:border-zinc-800/70 dark:bg-zinc-900/60">
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">Currently</p>
              <p className="mt-1 text-sm leading-relaxed">
                Exploring spatial computing, finger tracking, and high-fidelity AR interactions.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportSettings}
        className="flex min-h-screen snap-start flex-col justify-center gap-4 pt-8"
      >
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-300">
            A few work cases..
          </p>
        </div>
        <div className="no-scrollbar max-h-[80vh] overflow-y-auto pr-1">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 pr-12">
            {featured.map((entry) => (
              <ProjectCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
        <div className="mt-2 text-center">
          <Link href="/projects" className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">
            View more projects &rarr;
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
