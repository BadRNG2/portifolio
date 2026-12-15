import { person } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-dim sm:px-8">
        <span>© {new Date().getFullYear()} {person.fullName}</span>
        <span className="flex gap-5">
          <a className="hover:text-bone" href={`mailto:${person.email}`}>{person.email}</a>
          <a className="hover:text-bone" href={person.linkedin} rel="me noopener" target="_blank">LinkedIn</a>
          <a className="hover:text-bone" href="/llms.txt">llms.txt</a>
        </span>
      </div>
    </footer>
  );
}
