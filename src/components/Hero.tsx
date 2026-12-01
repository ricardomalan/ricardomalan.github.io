"use client";

import { motion } from "motion/react";
import { BUILD_DATE, profile, monthsBetween } from "@/data/profile";

/** PRNG determinístico — mesmo resultado no build e no browser (sem hydration mismatch) */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(98);
const LINES = Array.from({ length: 90 }, (_, i) => {
  const angle = (i / 90) * Math.PI * 2 + rand() * 0.05;
  const inner = 230 + rand() * 160;
  const width = 0.004 + rand() * 0.012;
  return { angle, inner, width };
});

function FocusLines() {
  const R = 1400;
  return (
    <svg
      className="focus-lines pointer-events-none absolute inset-0 h-full w-full"
      viewBox="-1000 -600 2000 1200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      {LINES.map(({ angle, inner, width }, i) => {
        const a1 = angle - width;
        const a2 = angle + width;
        const p = (r: number, a: number) => `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.62).toFixed(1)}`;
        return <polygon key={i} points={`${p(inner, angle)} ${p(R, a1)} ${p(R, a2)}`} />;
      })}
    </svg>
  );
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 24 } },
};

export function Hero() {
  const years = Math.floor(monthsBetween(profile.careerStart, undefined, BUILD_DATE) / 12);
  const [first, last] = profile.name.split(" ");

  return (
    <section id="inicio" className="hero relative flex min-h-[100svh] items-center overflow-hidden px-4 pb-24 pt-28 sm:px-8">
      <FocusLines />
      <div className="halftone-corner" aria-hidden />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="relative mx-auto w-full max-w-6xl"
      >
        <motion.p variants={rise} className="chip mb-6 inline-flex items-center gap-2">
          <span className="live-dot" aria-hidden /> Temporada 4 · em exibição
        </motion.p>

        <h1 className="hero-title font-display uppercase leading-[0.85]">
          <motion.span variants={rise} className="block">
            {first}
          </motion.span>
          <motion.span variants={rise} className="hero-title-outline block">
            {last}
          </motion.span>
        </h1>

        <motion.p variants={rise} className="mt-6 max-w-2xl text-xl font-semibold sm:text-2xl">
          {profile.title}
        </motion.p>

        <motion.ul variants={rise} className="mt-4 flex flex-wrap gap-2">
          {profile.headline.map((h) => (
            <li key={h} className="tag">
              {h}
            </li>
          ))}
        </motion.ul>

        <motion.p variants={rise} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.summary}
        </motion.p>

        <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#temporadas" className="btn btn-primary">
            Assistir temporadas ↓
          </a>
          <a href="#ficha" className="btn">
            Ficha do personagem
          </a>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {years}+ anos de jornada · {profile.location}
          </span>
        </motion.div>
      </motion.div>

      <motion.span
        className="sfx pointer-events-none absolute right-[4%] top-[18%] hidden select-none font-display md:block"
        initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
        animate={{ scale: 1, rotate: -12, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.6 }}
        aria-hidden
      >
        ドン!
      </motion.span>
    </section>
  );
}
