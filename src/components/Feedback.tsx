"use client";
import { useEffect, useState } from "react";

// Point-and-note feedback for preview builds. Shown on Vercel previews, locally, or with ?feedback in the URL.
// Click "Feedback", click anything on the page, write what to change. "Copiar" gives a text that names the
// exact spot (section number, project #id, part) so an AI or a person can find it and redo it.
type Note = { where: string; page: string; text: string };
const KEY = "portfolio-v2-feedback";
const env = process.env.NEXT_PUBLIC_VERCEL_ENV ?? "local";
const sha = (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7);

function pathOf(el: Element | null): string {
  const parts: string[] = [];
  for (let e = el; e; e = e.parentElement) {
    const id = e.getAttribute?.("data-fid");
    if (id) parts.unshift(id);
  }
  return parts.join(" > ");
}

export default function Feedback() {
  const [show, setShow] = useState(false);
  const [picking, setPicking] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<{ where: string } | null>(null);
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.has("feedback")) sessionStorage.setItem(KEY + "-on", "1");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lê storage só no cliente, depois da hidratação
    setShow(env !== "production" || sessionStorage.getItem(KEY + "-on") === "1");
    try { setNotes(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
  }, []);
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(notes)); }, [notes]);

  useEffect(() => {
    document.documentElement.classList.toggle("fb-on", picking);
    if (!picking) return;
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element).closest("[data-fid]");
      if (!target || (e.target as Element).closest("[data-fb-ui]")) return;
      e.preventDefault(); e.stopPropagation();
      setDraft({ where: pathOf(target) }); setText(""); setPicking(false); setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPicking(false);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("keydown", onKey); };
  }, [picking]);

  if (!show) return null;

  const report = () =>
    [
      `Feedback portfólio v2 · versão ${sha || "local"} (${env}) · tela ${innerWidth}x${innerHeight}`,
      ...notes.map((n, i) => `${i + 1}. [${n.page}] ${n.where}\n   ${n.text}`),
    ].join("\n");

  const save = () => {
    if (!draft || !text.trim()) return;
    setNotes([...notes, { where: draft.where, page: location.pathname + location.hash, text: text.trim() }]);
    setDraft(null);
  };

  return (
    <div data-fb-ui className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 font-sans text-sm">
      {open && (
        <div className="w-[min(92vw,24rem)] rounded-xl border border-line bg-panel p-4 shadow-2xl">
          {draft ? (
            <>
              <p className="font-mono text-[11px] text-lime">{draft.where}</p>
              <textarea autoFocus value={text} onChange={(e) => setText(e.target.value)} rows={3}
                onKeyDown={(e) => e.key === "Enter" && (e.metaKey || e.ctrlKey) && save()}
                placeholder="O que mudar aqui?" className="mt-2 w-full rounded-md border border-line bg-ink p-2 text-bone" />
              <div className="mt-2 flex justify-end gap-2">
                <button className="px-3 py-1.5 text-dim" onClick={() => setDraft(null)}>Cancelar</button>
                <button className="rounded-full bg-lime px-3 py-1.5 font-semibold text-ink" onClick={save}>Salvar</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-dim">Clique em &quot;Apontar&quot; e depois em qualquer parte da página.</p>
              <ol className="mt-3 max-h-64 space-y-2 overflow-auto">
                {notes.map((n, i) => (
                  <li key={i} className="rounded-md border border-line p-2">
                    <p className="font-mono text-[11px] text-lime">{i + 1}. {n.where}</p>
                    <p className="mt-1">{n.text}</p>
                    <button className="mt-1 text-xs text-dim hover:text-bone" onClick={() => setNotes(notes.filter((_, j) => j !== i))}>apagar</button>
                  </li>
                ))}
              </ol>
              <div className="mt-3 flex flex-wrap justify-end gap-2">
                {notes.length > 0 && <button className="px-3 py-1.5 text-dim" onClick={() => confirm("Apagar todas as notas?") && setNotes([])}>Limpar</button>}
                <button className="rounded-full border border-line px-3 py-1.5" onClick={() => { setPicking(true); setOpen(false); }}>Apontar</button>
                <button disabled={!notes.length} className="rounded-full bg-lime px-3 py-1.5 font-semibold text-ink disabled:opacity-40"
                  onClick={() => navigator.clipboard.writeText(report()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); })}>
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>
            </>
          )}
        </div>
      )}
      <button onClick={() => (picking ? setPicking(false) : setOpen(!open))}
        className={`rounded-full px-4 py-2.5 font-semibold shadow-lg ${picking ? "bg-bone text-ink" : "bg-lime text-ink"}`}>
        {picking ? "Clique no ponto (Esc sai)" : `Feedback${notes.length ? ` · ${notes.length}` : ""}`}
      </button>
    </div>
  );
}
