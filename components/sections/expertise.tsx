'use client'

import { motion } from 'framer-motion'
import {
  Layout,
  Server,
  Database,
  Cloud,
  Radio,
  Bot,
  type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal'
import { skillGroups } from '@/lib/portfolio-data'

const icons: Record<string, LucideIcon> = {
  Frontend: Layout,
  Backend: Server,
  'Databases & ORMs': Database,
  'Cloud & DevOps': Cloud,
  'Messaging & Streaming': Radio,
  'Automation & AI': Bot,
}

export function Expertise() {
  return (
    <section id="expertise" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="03"
        eyebrow="Technology Ecosystem"
        title="A full-stack toolkit, end to end"
        description="An interconnected stack spanning interface, services, data, infrastructure and intelligence — chosen to ship resilient products fast."
      />

      <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.title] ?? Layout
          return (
            <StaggerItem key={group.title}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/5 blur-2xl transition-opacity duration-500 group-hover:bg-primary/15" />
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-heading text-lg font-semibold tracking-tight">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-muted/30 px-2.5 py-1 text-xs text-foreground/85 transition-colors group-hover:border-primary/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          )
        })}
      </StaggerGroup>
    </section>
  )
}
