'use client'

import { AnimatedCounter } from '@/components/motion/animated-counter'
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/section-heading'
import { metrics } from '@/lib/portfolio-data'

export function Impact() {
  return (
    <section id="impact" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="01"
        eyebrow="Engineering Impact"
        title="Numbers from systems built at scale"
        description="Outcomes from production platforms — payment rails, real-time engines and cloud infrastructure engineered to stay fast and reliable under heavy concurrent load."
      />

      <StaggerGroup className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <StaggerItem
            key={m.label}
            className="group relative bg-card p-8 transition-colors hover:bg-card/60"
          >
            <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
            <div className="font-heading text-5xl font-bold tracking-tight text-foreground">
              <AnimatedCounter
                value={m.value}
                suffix={m.suffix}
                decimals={m.decimals ?? 0}
              />
            </div>
            <p className="mt-4 text-sm font-medium text-foreground">{m.label}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wide text-muted-foreground">
              {m.sub}
            </p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  )
}
