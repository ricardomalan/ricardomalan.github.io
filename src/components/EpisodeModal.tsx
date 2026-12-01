"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { formatMonth, type Season } from "@/data/profile";
import { Duration } from "./Duration";

export function EpisodeModal({ season, onClose }: { season: Season | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (season && !d.open) d.showModal();
    if (!season && d.open) d.close();
  }, [season]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="episode-dialog"
      aria-labelledby="episode-title"
    >
      {season && (
        <motion.div
          key={season.id}
          initial={{ opacity: 0, scale: 0.92, rotate: -1.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="panel relative max-h-[85svh] overflow-y-auto p-6 sm:p-9"
        >
          <button onClick={onClose} className="btn btn-icon absolute right-4 top-4" aria-label="Fechar">
            ✕
          </button>

          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Temporada {String(season.number).padStart(2, "0")} · {season.earth}
          </p>
          <h2 id="episode-title" className="mt-1 pr-12 font-display text-5xl uppercase leading-none sm:text-6xl">
            {season.arc}
          </h2>
          <p className="mt-2 font-display text-2xl">{season.company}</p>

          <ol className="mt-8 space-y-10">
            {season.episodes.map((ep, i) => (
              <li key={ep.role} className="episode">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Episódio {i + 1}
                </p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">
                  {ep.role}
                  {ep.client && <span className="text-muted"> · {ep.client}</span>}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
                  {formatMonth(ep.start)} — {ep.end ? formatMonth(ep.end) : "presente"} ·{" "}
                  <Duration start={ep.start} end={ep.end} /> · {ep.location}
                </p>
                <ul className="mt-4 space-y-2">
                  {ep.highlights.map((h) => (
                    <li key={h} className="speech">
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {ep.stack.map((t) => (
                    <li key={t} className="tag tag-sm">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </motion.div>
      )}
    </dialog>
  );
}
