"use client";

import { motion } from "motion/react";
import { BUILD_DATE, monthsBetween, passives, powers, profile, seasons } from "@/data/profile";

// Barras proporcionais ao tempo de uso documentado no CV (data de build).
const BUILD = BUILD_DATE;
const dated = powers.filter((p) => p.since);
const undated = powers.filter((p) => !p.since);
const maxMonths = Math.max(...dated.map((p) => monthsBetween(p.since!, p.until, BUILD)));

export function CharacterSheet() {
  const years = Math.floor(monthsBetween(profile.careerStart, undefined, BUILD) / 12);

  return (
    <section id="ficha" className="relative px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kicker="Arquivo do multiverso" title="Ficha do personagem" />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
            className="panel character-id p-6 sm:p-8"
          >
            <div className="avatar mx-auto grid aspect-square w-40 place-items-center font-display text-6xl">
              RM
            </div>
            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
              <dt className="stat-label">Nome</dt>
              <dd className="font-semibold">{profile.fullName}</dd>
              <dt className="stat-label">Classe</dt>
              <dd className="font-semibold">{profile.title}</dd>
              <dt className="stat-label">Base</dt>
              <dd className="font-semibold">{profile.location}</dd>
              <dt className="stat-label">Nível</dt>
              <dd className="font-semibold">
                {years}+ anos · {seasons.length} temporadas
              </dd>
              <dt className="stat-label">Afiliação</dt>
              <dd className="font-semibold">Thoughtworks</dd>
              <dt className="stat-label">Hobbies</dt>
              <dd className="font-semibold">Skate · Animes · Séries · Filmes de herói</dd>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 200, damping: 24, delay: 0.1 }}
            className="panel p-6 sm:p-8"
          >
            <h3 className="font-display text-3xl uppercase">Poderes</h3>
            <p className="mt-1 text-sm text-muted">Barra = tempo de uso em produção registrado no CV.</p>
            <ul className="mt-6 space-y-4">
              {dated.map((p, i) => {
                const months = monthsBetween(p.since!, p.until, BUILD);
                const pct = Math.max(12, (months / maxMonths) * 100);
                return (
                  <li key={p.name}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-bold">{p.name}</span>
                      <span className="font-mono text-xs text-muted">
                        {p.until ? `${p.since!.slice(0, 4)}–${p.until.slice(0, 4)}` : `desde ${p.since!.slice(0, 4)}`}
                      </span>
                    </div>
                    <div className="power-track mt-1.5">
                      <motion.div
                        className="power-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>

            {undated.length > 0 && (
              <p className="mt-6 flex flex-wrap items-center gap-2 text-sm">
                <span className="text-muted">Também no arsenal:</span>
                {undated.map((p) => (
                  <span key={p.name} className="tag tag-sm">
                    {p.name}
                  </span>
                ))}
              </p>
            )}

            <h3 className="mt-10 font-display text-3xl uppercase">Passivas</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {passives.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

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
