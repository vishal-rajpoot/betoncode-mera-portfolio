'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'

type Node = { id: string; x: number; y: number; label: string; sub: string; accent?: boolean }

const nodes: Node[] = [
  { id: 'trigger', x: 70, y: 170, label: 'Trigger', sub: 'Webhook · n8n' },
  { id: 'orchestrator', x: 330, y: 170, label: 'Agent Orchestrator', sub: 'Routing & state', accent: true },
  { id: 'llm', x: 620, y: 70, label: 'LLM Reasoning', sub: 'Plan · decide' },
  { id: 'tools', x: 620, y: 170, label: 'Tool Calls', sub: 'APIs · DB · search' },
  { id: 'memory', x: 620, y: 270, label: 'Memory', sub: 'Context · vectors' },
]

const links = [
  ['trigger', 'orchestrator'],
  ['orchestrator', 'llm'],
  ['orchestrator', 'tools'],
  ['orchestrator', 'memory'],
]

const NODE_W = 150
const NODE_H = 64

function center(n: Node) {
  return { cx: n.x + NODE_W / 2, cy: n.y + NODE_H / 2 }
}

export function AiAgents() {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))

  return (
    <section
      id="ai"
      className="relative overflow-hidden border-y border-border bg-card/30"
    >
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
        <SectionHeading
          index="07"
          eyebrow="AI Agents · Automation"
          title="Agents that reason, act and remember"
          description="Orchestrated AI workflows that connect LLM reasoning with real tools, memory and automation pipelines — turning natural-language intent into reliable, multi-step execution."
        />

        <Reveal>
          <div className="glass overflow-hidden rounded-3xl p-4 sm:p-8">
            <svg
              viewBox="0 0 800 360"
              className="h-auto w-full"
              role="img"
              aria-label="AI agent orchestration flow diagram"
            >
              <defs>
                <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="oklch(0.82 0.14 200)" />
                  <stop offset="100%" stopColor="oklch(0.74 0.12 178)" />
                </linearGradient>
              </defs>

              {/* connectors */}
              {links.map(([from, to], i) => {
                const a = center(byId[from])
                const b = center(byId[to])
                const midX = (a.cx + b.cx) / 2
                const d = `M ${a.cx} ${a.cy} C ${midX} ${a.cy}, ${midX} ${b.cy}, ${b.cx} ${b.cy}`
                return (
                  <g key={i}>
                    <path d={d} fill="none" stroke="oklch(0.66 0.012 240 / 0.35)" strokeWidth="1.5" />
                    <path
                      d={d}
                      fill="none"
                      stroke="url(#flowGrad)"
                      strokeWidth="2"
                      strokeDasharray="6 10"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="64"
                        to="0"
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                    </path>
                    <circle r="3.5" fill="oklch(0.82 0.14 200)">
                      <animateMotion dur={`${2 + i * 0.3}s`} repeatCount="indefinite" path={d} />
                    </circle>
                  </g>
                )
              })}

              {/* nodes */}
              {nodes.map((n) => (
                <g key={n.id}>
                  {n.accent && (
                    <rect
                      x={n.x - 4}
                      y={n.y - 4}
                      width={NODE_W + 8}
                      height={NODE_H + 8}
                      rx="16"
                      fill="none"
                      stroke="oklch(0.82 0.14 200 / 0.4)"
                      strokeWidth="1.5"
                    >
                      <animate
                        attributeName="opacity"
                        values="0.3;0.9;0.3"
                        dur="2.4s"
                        repeatCount="indefinite"
                      />
                    </rect>
                  )}
                  <rect
                    x={n.x}
                    y={n.y}
                    width={NODE_W}
                    height={NODE_H}
                    rx="13"
                    fill={n.accent ? 'oklch(0.2 0.014 240)' : 'oklch(0.2 0.014 240 / 0.8)'}
                    stroke={n.accent ? 'oklch(0.82 0.14 200 / 0.6)' : 'oklch(0.98 0.01 240 / 0.12)'}
                    strokeWidth="1"
                  />
                  <text
                    x={n.x + NODE_W / 2}
                    y={n.y + 27}
                    textAnchor="middle"
                    className="fill-foreground"
                    style={{ fontSize: 14, fontWeight: 600 }}
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x + NODE_W / 2}
                    y={n.y + 46}
                    textAnchor="middle"
                    className="fill-muted-foreground"
                    style={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}
                  >
                    {n.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { k: 'Workflow automation', v: 'n8n pipelines' },
            { k: 'LLM integrations', v: 'Reasoning + tools' },
            { k: 'Chatbots', v: 'Conversational UX' },
            { k: 'Orchestration', v: 'Multi-step agents' },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-background/40 p-5">
                <p className="font-heading text-sm font-semibold">{c.k}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{c.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
