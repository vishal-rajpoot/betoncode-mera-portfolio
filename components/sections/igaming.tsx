'use client'

import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { Activity, Users, Gauge } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'

const BARS = 28

export function IGaming() {
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BARS }, () => 30 + Math.random() * 70),
  )
  const [users, setUsers] = useState(9840)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    let interval: ReturnType<typeof setInterval> | null = null
    const start = () => {
      if (interval) return
      interval = setInterval(() => {
        setBars((prev) => [...prev.slice(1), 30 + Math.random() * 70])
        setUsers((u) =>
          Math.max(8800, Math.min(11200, u + Math.floor((Math.random() - 0.5) * 240))),
        )
      }, 700)
    }
    const stop = () => {
      if (interval) clearInterval(interval)
      interval = null
    }
    // The bar/width animations reflow every tick — only run them when visible.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: '0px' },
    )
    io.observe(el)
    return () => {
      stop()
      io.disconnect()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="igaming"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <SectionHeading
        index="06"
        eyebrow="iGaming · High Concurrency"
        title="Real-time engines built for the crowd"
        description="WebSocket and Socket.IO infrastructure powering live iGaming and trading experiences — sustaining roughly 10K concurrent users with low-latency event delivery and resilient state."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="glass relative h-full overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Activity className="size-4 text-secondary" />
                <span className="font-mono text-xs uppercase tracking-[0.2em]">
                  Live event throughput
                </span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">events / sec</span>
            </div>

            <div className="flex h-48 items-end gap-1.5 sm:h-56">
              {bars.map((h, i) => (
                <m.div
                  key={i}
                  layout
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-primary/30 to-secondary"
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { label: 'Avg latency', value: '< 45ms' },
                { label: 'Delivery', value: 'At-least-once' },
                { label: 'Protocol', value: 'WebSocket' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-heading text-lg font-bold text-foreground">{s.value}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-6">
            <div className="glass flex-1 rounded-3xl p-6">
              <div className="flex items-center gap-2 text-secondary">
                <Users className="size-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  Concurrent users
                </span>
              </div>
              <p className="mt-4 font-heading text-4xl font-bold tabular-nums sm:text-5xl">
                {users.toLocaleString()}
              </p>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <m.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                  animate={{ width: `${(users / 11200) * 100}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Connected sessions across live tables and trading rooms.
              </p>
            </div>

            <div className="glass rounded-3xl p-6">
              <div className="flex items-center gap-2 text-secondary">
                <Gauge className="size-4" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                  System health
                </span>
              </div>
              <p className="mt-4 font-heading text-4xl font-bold tabular-nums sm:text-5xl">99.9%</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Uptime sustained on autoscaling Kubernetes clusters.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
