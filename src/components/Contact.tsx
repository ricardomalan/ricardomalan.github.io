"use client";

import { motion } from "motion/react";
import { BUILD_DATE, profile } from "@/data/profile";

const channels = [
  { label: "E-mail", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
  { label: "LinkedIn", value: "in/ricardomalanjc", href: profile.contact.linkedin },
  { label: "GitHub", value: "@ricardomalan", href: profile.contact.github },
];

export function Contact() {
  return (
    <section id="contato" className="contact relative overflow-hidden px-4 pb-36 pt-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="panel contact-panel relative p-8 sm:p-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Próximo episódio</p>
          <h2 className="section-title mt-2 max-w-3xl font-display uppercase">
            Bora escrever a próxima temporada?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Aberto a conversas sobre arquitetura front-end, mobile, micro front-ends e times que gostam de
            construir coisa boa.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {channels.map((c) => (
              <li key={c.label}>
                <motion.a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="contact-link flex h-full flex-col p-5"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{c.label}</span>
                  <span className="mt-2 break-all font-display text-xl">{c.value}</span>
                  <span className="mt-4 text-sm font-bold">Abrir →</span>
                </motion.a>
              </li>
            ))}
          </ul>
        </motion.div>

        <footer className="mt-16 flex flex-col items-start justify-between gap-3 font-mono text-xs uppercase tracking-wider text-muted sm:flex-row sm:pr-52">
          <span>© {BUILD_DATE.getFullYear()} {profile.fullName}</span>
          <span>Feito com Next.js + TypeScript · aperte ~ para o terminal</span>
        </footer>
      </div>
    </section>
  );
}
