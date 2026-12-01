"use client";

import { motion } from "motion/react";

export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
    >
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{kicker}</p>
      <h2 className="section-title mt-2 font-display uppercase">{title}</h2>
    </motion.header>
  );
}
