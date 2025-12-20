"use client";

import type { Locale } from "@/app/lib/i18n";
import { useTranslation } from "@/app/lib/i18n-client";

const education: Record<
  Locale,
  { title: string; school: string; date: string }[]
> = {
  pt: [
    {
      title: "Técnico em Planejamento e Gestão de TI",
      school: "CEFET-MG Campus V, Divinópolis-MG",
      date: "Concluído: dezembro de 2008",
    },
    {
      title: "Tecnólogo em Jogos Digitais (Incompleto)",
      school: "PUC-MG São Gabriel, Belo Horizonte-MG",
      date: "Trancado (4/5 semestres concluídos)",
    },
    {
      title: "Técnico em Instrumentação",
      school: "SENAI-SP, Santos-SP",
      date: "Concluído: dezembro de 2015",
    },
  ],
  en: [
    {
      title: "Technical Degree in IT Planning and Management",
      school: "CEFET-MG Campus V, Divinópolis-MG",
      date: "Completed: December 2008",
    },
    {
      title: "Bachelor of Technology in Digital Games (Incomplete)",
      school: "PUC-MG São Gabriel, Belo Horizonte-MG",
      date: "Dropped out (4/5 semesters completed)",
    },
    {
      title: "Technical Degree in Instrumentation",
      school: "SENAI-SP, Santos-SP",
      date: "Completed: December 2015",
    },
  ],
};

const skills: Record<Locale, string[]> = {
  pt: [
    "Lógica de programação, desenvolvimento de jogos e apps",
    "Linguagens: PHP, C#, HTML, JavaScript",
    "Engine Unity3D para PC, web, mobile, VR e AR",
    "Bancos de dados MySQL",
    "Inglês avançado (escrita, leitura, audição)",
  ],
  en: [
    "Programming logic, game development, app development",
    "Languages: PHP, C#, HTML, JavaScript",
    "Unity3D engine for PC, web, mobile, VR, and AR games",
    "MySQL databases",
    "Advanced English (writing, reading, listening)",
  ],
};

const work: Record<
  Locale,
  { role: string; description: string; period: string }[]
> = {
  pt: [
    {
      role: "Desenvolvedor de Software - WinWin",
      description:
        "Criação de apps Android/iOS focados em marketing com Unity3D (recursos de AR e geolocalização)",
      period: "07/2017 - 01/2019",
    },
    {
      role: "Desenvolvedor de Software - KRIATIVAR",
      description:
        "Desenvolvimento de aplicativos mobile e web com Unity3D, principalmente para soluções educacionais",
      period: "01/2019 - 12/2022",
    },
    {
      role: "Desenvolvedor de Software - Freelance",
      description:
        "Apps AR/VR, módulos de treinamento e ferramentas promocionais para diversos clientes",
      period: "01/2016 - Presente",
    },
  ],
  en: [
    {
      role: "Software Developer - WinWin",
      description:
        "Built marketing-focused Android/iOS apps with Unity3D (AR + geolocation features)",
      period: "07/2017 - 01/2019",
    },
    {
      role: "Software Developer - KRIATIVAR",
      description:
        "Developed mobile and web applications using Unity3D, primarily for educational solutions",
      period: "01/2019 - 12/2022",
    },
    {
      role: "Software Developer - Freelance",
      description:
        "AR/VR apps, training modules, and promotional tools for varied clients",
      period: "01/2016 - Present",
    },
  ],
};

const age = (() => {
  const birthDate = new Date("1991-04-29");
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
})();

export default function ResumePage() {
  const { t, locale } = useTranslation();
  const educationList = education[locale];
  const skillsList = skills[locale];
  const workList = work[locale];

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-16 pt-30 sm:px-6 lg:px-8 sm:pr-20">
      <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 shrink-0 aspect-square overflow-hidden rounded-full border border-blue-100 shadow-sm dark:border-blue-900/40">
            <img
              src="/images/profile.jpg"
              alt="Portrait of Marcos Vinicios Cordeiro Pires Junior"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-300">
              {t("resumePage.badge")}
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Marcos Vinicios Cordeiro Pires Junior
            </h1>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-zinc-700 dark:text-zinc-300">
          <span>{t("resumePage.nationality")}</span>
          <span>{t("resumePage.maritalStatus")}</span>
          <span>
            {age} {t("resumePage.ageSuffix")}
          </span>
          <a
            className="font-semibold text-blue-600 hover:underline dark:text-blue-300"
            href="mailto:mvcpires@gmail.com"
          >
            mvcpires@gmail.com
          </a>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">{t("resumePage.summaryHeading")}</h2>
        <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
          {t("resumePage.summaryBody")}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">
          {t("resumePage.educationHeading")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {educationList.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-200">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                {item.school}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {item.date}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">{t("resumePage.skillsHeading")}</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {skillsList.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-zinc-200 bg-white/60 px-4 py-3 text-sm leading-relaxed text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
            >
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">{t("resumePage.workHeading")}</h2>
        <div className="flex flex-col gap-4">
          {workList.map((job) => (
            <div
              key={job.role}
              className="rounded-xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {job.role}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {job.period}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
