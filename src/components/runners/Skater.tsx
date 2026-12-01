"use client";

import { motion, useTransform } from "motion/react";
import type { RunnerMotion } from "./motion";

const JUMP_HEIGHT = 96;

/** Skatista original em traço (universo street) — kickflip sobre cones. Herda as cores via currentColor / --accent */
export function Skater({ air, t }: Pick<RunnerMotion, "air" | "t">) {
  const y = useTransform(air, (a) => -a * JUMP_HEIGHT);
  const flip = useTransform(t, (v) => v * 360); // kickflip
  const tilt = useTransform(t, (v) => -12 * Math.sin(Math.PI * 2 * v));
  return (
    <motion.div className="skater" style={{ y }} aria-hidden>
      <motion.div className="skater-body" style={{ rotate: tilt }}>
        <svg viewBox="0 0 80 110" width="80" height="110" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* boné */}
          <path d="M33 14c2-7 14-8 17 0" stroke="var(--accent)" strokeWidth="7" />
          <path d="M48 13l9 1" stroke="var(--accent)" strokeWidth="4" />
          {/* cabeça */}
          <circle cx="41" cy="20" r="8" fill="var(--paper)" stroke="currentColor" strokeWidth="4" />
          {/* tronco */}
          <path d="M40 29 36 60" stroke="currentColor" strokeWidth="7" />
          {/* braços (equilíbrio) */}
          <path d="M39 36 22 44 12 40" stroke="currentColor" strokeWidth="5" />
          <path d="M39 36 56 42 68 36" stroke="currentColor" strokeWidth="5" />
          {/* pernas flexionadas */}
          <path d="M36 60 24 74 22 96" stroke="currentColor" strokeWidth="6" />
          <path d="M36 60 52 72 54 96" stroke="currentColor" strokeWidth="6" />
          {/* tênis */}
          <path d="M16 98h12M50 98h12" stroke="var(--accent)" strokeWidth="5" />
        </svg>
      </motion.div>
      <motion.div className="skater-board" style={{ rotateX: flip }}>
        <svg viewBox="0 0 96 20" width="96" height="20" fill="none">
          <path d="M6 5h84c3 0 5-3 6-5M6 5C3 5 1 2 0 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <rect x="4" y="3" width="88" height="5" rx="2.5" fill="var(--accent)" />
          <circle cx="22" cy="14" r="4.5" fill="currentColor" />
          <circle cx="74" cy="14" r="4.5" fill="currentColor" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
