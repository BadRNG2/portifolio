const education = [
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
];

const skills = [
  "Programming logic, game development, app development",
  "Languages: PHP, C#, HTML, JavaScript",
  "Unity3D engine for PC, web, mobile, VR, and AR games",
  "MySQL databases",
  "Advanced English (writing, reading, listening)",
];

const work = [
  {
    role: "Software Developer - WinWin",
    description: "Built marketing-focused Android/iOS apps with Unity3D (AR + geolocation features)",
    period: "07/2017 - 01/2019",
  },
  {
    role: "Software Developer - KRIATIVAR",
    description: "Developed mobile and web applications using Unity3D, primarily for educational solutions",
    period: "01/2019 - 12/2022",
  },
  {
    role: "Software Developer - Freelance",
    description: "AR/VR apps, training modules, and promotional tools for varied clients",
    period: "01/2016 - Present",
  },
];

const age = (() => {
  const birthDate = new Date("1991-04-29");
  const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
})();


export default function ResumePage() {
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
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600 dark:text-blue-300">Resume</p>
            <h1 className="text-3xl font-bold sm:text-4xl">Marcos Vinicios Cordeiro Pires Junior</h1>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-zinc-700 dark:text-zinc-300">
          <span>Brazilian</span>
          <span>Single</span>
          <span>{age} years old</span>
          <a className="font-semibold text-blue-600 hover:underline dark:text-blue-300" href="mailto:mvcpires@gmail.com">
            mvcpires@gmail.com
          </a>
        </div>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Summary</h2>
        <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
          10+ years crafting apps, games, and interactive experiences with Unity3D, spanning AR, VR, geolocation, and
          experiential photobooths.
          <br />
          Technical background in IT planning/management (CEFET-MG) and industrial instrumentation (SENAI-SP), plus
          partial Bachelor of Technology in Digital Games (PUC-MG).
          <br />
          OBMEP medalist, 2nd place at Brazil Game Jam, and finalist in the Hostnet Algorithm Olympiad (OAH).
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Education</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((item) => (
            <div key={item.title} className="rounded-xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
              <p className="text-sm font-semibold text-blue-700 dark:text-blue-200">{item.title}</p>
              <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{item.school}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{item.date}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Skills Summary</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill} className="rounded-lg border border-zinc-200 bg-white/60 px-4 py-3 text-sm leading-relaxed text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200">
              {skill}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Work Experience</h2>
        <div className="flex flex-col gap-4">
          {work.map((job) => (
            <div key={job.role} className="rounded-xl border border-zinc-200 bg-white/80 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{job.role}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{job.period}</p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{job.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}