import Resume from "@/components/Resume";
export const metadata = { title: "Resume", alternates: { canonical: "/en/resume", languages: { "pt-BR": "/curriculo", en: "/en/resume" } } };
export default function Page() { return <Resume locale="en" />; }
