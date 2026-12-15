import Resume from "@/components/Resume";
export const metadata = { title: "Currículo", alternates: { canonical: "/curriculo", languages: { "pt-BR": "/curriculo", en: "/en/resume" } } };
export default function Page() { return <Resume locale="pt" />; }
