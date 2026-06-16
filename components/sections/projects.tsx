'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { projects } from '@/lib/portfolio-data'

export function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="04"
        eyebrow="Featured Projects"
        title="Selected work, engineered for scale"
        description="Real-time platforms and distributed backends — each focused on throughput, reliability and clean architecture."
      />

      <div className="flex flex-col gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-border bg-card p-8 transition-colors hover:border-primary/30 md:grid-cols-12 md:p-10"
          >
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10"
                aria-label={`Visit ${p.title} (opens in a new tab)`}
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/0 via-transparent to-secondary/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:from-primary/5 group-hover:to-secondary/5" />

            <div className="md:col-span-7">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                  {p.category}
                </span>
                {p.domain && (
                  <span className="font-mono text-[11px] tracking-wide text-secondary">
                    {p.domain}
                  </span>
                )}
              </div>
              <h3 className="mt-4 flex items-center gap-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {p.title}
                <ArrowUpRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </h3>
              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-border bg-muted/30 px-2.5 py-1 font-mono text-xs text-foreground/85"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="h-full rounded-2xl border border-border bg-background/40 p-6">
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Highlights
                </p>
                <ul className="flex flex-col gap-3">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-foreground/90">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
