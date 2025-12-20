import { getPortfolioEntries } from "./lib/data";
import type { PortfolioEntry } from "./lib/definitions";
import { LandingSections } from "./ui/landing-sections";

function pickRandom(entries: PortfolioEntry[], count: number) {
  const shuffled = [...entries].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, entries.length));
}

export default async function Page() {
  const allEntries = await getPortfolioEntries({ sort: "priority" });
  const highPriority = allEntries.filter((entry) => entry.priority === "alta");
  const featured =
    highPriority.length > 0
      ? pickRandom(highPriority, 3)
      : pickRandom(allEntries, 3);

  return <LandingSections featured={featured} />;
}
