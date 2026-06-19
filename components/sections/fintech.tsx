'use client'

import { useEffect, useRef, useState } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, Zap, Wallet } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'

type Txn = { id: number; amount: string; method: string; status: string; ms: number }

const methods = ['VISA', 'Mastercard', 'Wallet', 'UPI', 'Bank', 'Crypto']
const currencies = ['$', '€', 'AED ', '£']

function makeTxn(id: number): Txn {
  const cur = currencies[Math.floor(Math.random() * currencies.length)]
  const amt = (Math.random() * 9000 + 50).toFixed(2)
  return {
    id,
    amount: `${cur}${Number(amt).toLocaleString()}`,
    method: methods[Math.floor(Math.random() * methods.length)],
    status: 'Settled · T+0',
    ms: Math.floor(Math.random() * 60 + 18),
  }
}

// Deterministic seed so server and client render identically before hydration.
const initialTxns: Txn[] = [
  { id: 0, amount: '$4,820.50', method: 'VISA', status: 'Settled · T+0', ms: 34 },
  { id: 1, amount: 'AED 1,290.00', method: 'Wallet', status: 'Settled · T+0', ms: 41 },
  { id: 2, amount: '€760.25', method: 'Bank', status: 'Settled · T+0', ms: 28 },
  { id: 3, amount: '£3,140.75', method: 'UPI', status: 'Settled · T+0', ms: 52 },
]

export function FinTech() {
  const [txns, setTxns] = useState<Txn[]>(initialTxns)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    let id = 4
    let interval: ReturnType<typeof setInterval> | null = null
    const start = () => {
      if (interval) return
      interval = setInterval(() => {
        setTxns((prev) => [makeTxn(id++), ...prev].slice(0, 5))
      }, 1900)
    }
    const stop = () => {
      if (interval) clearInterval(interval)
      interval = null
    }
    // Only mutate state (and trigger layout animations) while on screen.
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
      id="fintech"
      className="relative overflow-hidden border-y border-border bg-card/30"
    >
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHeading
          index="05"
          eyebrow="FinTech · Payment Infrastructure"
          title="Money that moves in real time"
          description="A payment gateway engineered from scratch — collapsing settlement from T+1/T+2 to near real-time T+0, with wallet services that stay consistent under thousands of concurrent transactions per second."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            {[
              { icon: Zap, title: 'T+0 settlement', body: 'Near-instant merchant settlement, transforming cash flow.' },
              { icon: Wallet, title: 'Wallet & ledger services', body: 'Consistent balances at ~5K requests/sec under peak load.' },
              { icon: ShieldCheck, title: 'Reliable by design', body: 'Event-driven processing with Kafka / RabbitMQ for durability.' },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-background/40 p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <f.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* live transaction stream */}
          <Reveal delay={0.1}>
            <div className="glass relative overflow-hidden rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-secondary" />
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-foreground">
                    Live transaction stream
                  </span>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </div>

              <div className="flex flex-col gap-2.5">
                <AnimatePresence initial={false} mode="popLayout">
                  {txns.map((t) => (
                    <m.div
                      key={t.id}
                      layout
                      initial={{ opacity: 0, y: -16, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-center justify-between rounded-xl border border-border bg-background/50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-secondary/15 font-mono text-[10px] font-semibold text-secondary">
                          {t.method.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <p className="font-mono text-sm font-semibold tabular-nums text-foreground">
                            {t.amount}
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">{t.method}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[11px] text-secondary">{t.status}</p>
                        <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
                          {t.ms}ms
                        </p>
                      </div>
                    </m.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
