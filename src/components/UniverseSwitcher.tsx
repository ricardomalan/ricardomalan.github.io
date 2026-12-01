"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { universes } from "@/data/universes";
import { useUniverse } from "./UniverseProvider";

const SLICES = 9;

type Universe = (typeof universes)[number];

export function UniverseSwitcher() {
  const { universe, jump, jumping } = useUniverse();
  const [open, setOpen] = useState(false);
  // universo de destino → define as cores da transição
  const [target, setTarget] = useState<Universe>(universes[0]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = universes.find((u) => u.id === universe)!;

  return (
    <>
      <div ref={ref} className="fixed bottom-5 right-4 z-50 sm:right-6">
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 30 }}
              className="panel absolute bottom-full right-0 mb-3 w-[min(19rem,calc(100vw-2rem))] origin-bottom-right p-2"
              role="menu"
              aria-label="Escolha seu universo"
            >
              <li className="px-2 pb-2 pt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Escolha seu universo
              </li>
              {universes.map((u) => (
                <li key={u.id}>
                  <button
                    role="menuitemradio"
                    aria-checked={u.id === universe}
                    onClick={() => {
                      setTarget(u);
                      jump(u.id);
                      setOpen(false);
                    }}
                    className="universe-option group flex w-full items-center gap-3 rounded-[var(--radius)] px-2 py-2 text-left"
                  >
                    <span className="flex shrink-0 overflow-hidden rounded-full border-2 border-ink">
                      {u.swatch.map((c) => (
                        <span key={c} className="h-7 w-3" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-lg leading-tight">
                        {u.name}
                        {u.id === universe && <span className="ml-2 text-accent">●</span>}
                      </span>
                      <span className="block text-xs text-muted">{u.description}</span>
                    </span>
                    <span className="ml-auto font-mono text-[10px] text-muted">{u.code}</span>
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="portal-button flex items-center gap-2 px-4 py-3"
        >
          <span className="portal-ring" aria-hidden />
          <span className="font-display text-base leading-none">Multiverso</span>
          <span className="font-mono text-[10px] opacity-70">{current.code}</span>
        </button>
      </div>

      <AnimatePresence>
        {jumping && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            aria-hidden
          >
            {Array.from({ length: SLICES }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-0 w-full"
                style={{
                  top: `${(i / SLICES) * 100}%`,
                  height: `${100 / SLICES + 0.5}%`,
                  background: target.swatch[i % 3],
                }}
                animate={{ x: [i % 2 ? "-105%" : "105%", "0%", "0%", i % 2 ? "105%" : "-105%"] }}
                transition={{ duration: 0.85, times: [0, 0.35, 0.55, 1], ease: "easeInOut", delay: i * 0.012 }}
              />
            ))}
            <motion.p
              className="absolute inset-0 grid place-items-center font-mono text-sm uppercase tracking-[0.4em]"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.85, times: [0, 0.3, 0.6, 1] }}
            >
              <span
                className="glitch-text rounded px-4 py-2"
                style={
                  {
                    background: target.jump.panel,
                    color: target.jump.text,
                    boxShadow: `0 0 0 2px ${target.jump.glitch[0]}`,
                    "--glitch-1": target.jump.glitch[0],
                    "--glitch-2": target.jump.glitch[1],
                  } as React.CSSProperties
                }
              >
                Saltando → {target.code}
              </span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
