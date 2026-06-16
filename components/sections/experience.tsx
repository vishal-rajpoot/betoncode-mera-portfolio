'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'
import { experiences } from '@/lib/portfolio-data'

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 70%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="02"
        eyebrow="Experience Timeline"
        title="A journey across fintech, healthcare and real-time platforms"
        description="From intern to senior engineer — progressively owning more of the stack, the architecture and the people."
      />

      <div ref={trackRef} className="relative pl-8 sm:pl-12">
        {/* base line */}
        <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-border sm:left-[15px]" />
        {/* animated progress line */}
        <motion.div
          style={{ scaleY }}
          className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-primary to-secondary sm:left-[15px]"
        />

        <div className="flex flex-col gap-12">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="relative"
            >
              {/* node */}
              <span className="absolute -left-8 top-1.5 flex size-4 items-center justify-center sm:-left-12">
                <span className="size-4 rounded-full border-2 border-primary bg-background shadow-[0_0_16px_var(--glow)]" />
              </span>

              <div className="glass rounded-2xl p-6 transition-colors hover:border-primary/30 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-wide text-secondary">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {exp.role} · {exp.location}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {exp.points.map((p, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-muted/40 px-3 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
