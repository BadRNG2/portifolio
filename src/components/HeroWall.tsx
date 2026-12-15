import LoopVideo from "./LoopVideo";
import { loop, poster, type Project } from "@/content/projects";

/** Three columns of looping clips that drift slowly. Each column is duplicated so the loop is seamless. */
export default function HeroWall({ cols }: { cols: Project[][] }) {
  return (
    <div aria-hidden className="wall-mask relative h-[34rem] overflow-hidden lg:h-[40rem]">
      <div className="grid h-full grid-cols-3 gap-3">
        {cols.map((col, i) => (
          <div key={i} className={`wall-col flex flex-col gap-3 ${i === 1 ? "rev pt-16" : ""}`} style={{ ["--d" as string]: `${70 + i * 18}s` }}>
            {[...col, ...col].map((p, j) => (
              <div key={`${p.id}-${j}`} className="relative aspect-[9/16] w-full shrink-0 overflow-hidden rounded-lg bg-panel">
                <LoopVideo src={loop(p)!} poster={poster(p)} alt="" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
