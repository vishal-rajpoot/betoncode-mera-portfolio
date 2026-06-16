'use client'

import { motion } from 'framer-motion'
import { Globe, Boxes, Database, Radio, Eye, GitBranch } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { StaggerGroup, StaggerItem } from '@/components/motion/reveal'

const layers = [
  {
    icon: Globe,
    title: 'Edge & Networking',
    items: ['Route 53', 'Load Balancers', 'Nginx', 'TLS / DNS'],
  },
  {
    icon: Boxes,
    title: 'Compute & Orchestration',
    items: ['AWS EKS', 'Kubernetes', 'Docker', 'EC2 autoscaling'],
  },
  {
    icon: Database,
    title: 'Data Layer',
    items: ['PostgreSQL (RDS)', 'Redis', 'MongoDB', 'S3'],
  },
  {
    icon: Radio,
    title: 'Messaging & Streaming',
    items: ['Apache Kafka', 'RabbitMQ', 'Event-driven', 'Socket.IO'],
  },
  {
    icon: Eye,
    title: 'Observability',
    items: ['CloudWatch', 'Metrics', 'Alerting', 'Logging'],
  },
  {
    icon: GitBranch,
    title: 'Delivery',
    items: ['Jenkins', 'CI/CD', 'Linux', 'Blue/green'],
  },
]

export function Infrastructure() {
  return (
    <section id="infrastructure" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        index="08"
        eyebrow="Cloud-Native Infrastructure"
        title="A platform blueprint, built to scale"
        description="From the network edge to delivery pipelines — a cloud-native stack designed for autoscaling, resilience and 99.9% uptime."
      />

      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {layers.map((layer) => (
          <StaggerItem key={layer.title}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6"
            >
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-secondary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
                  <layer.icon className="size-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Layer
                </span>
              </div>
              <h3 className="font-heading text-lg font-semibold tracking-tight">{layer.title}</h3>
              <ul className="mt-4 flex flex-col gap-2">
                {layer.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-foreground/85"
                  >
                    <span className="size-1.5 rounded-full bg-secondary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  )
}
