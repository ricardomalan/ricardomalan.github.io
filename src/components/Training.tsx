"use client";

import { motion } from "motion/react";
import { training } from "@/data/profile";
import { SectionHeading } from "./CharacterSheet";

export function Training() {
  return (
    <section id="formacao" className="relative px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Arco de treinamento" title="Formação" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {training.map((t, i) => (
            <motion.li
              key={t.school}
              initial={{ opacity: 0, y: 40, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 220, damping: 22, delay: i * 0.08 }}
              className="panel flex flex-col p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{t.period}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight">{t.school}</h3>
              <p className="mt-2 text-sm">{t.course}</p>
              {t.current && (
                <span className="badge-live mt-5 self-start">
                  <span className="live-dot" aria-hidden /> Em treinamento
                </span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
