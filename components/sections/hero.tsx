'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, MapPin } from 'lucide-react'
import { Scene } from '@/components/three/scene'
import { profile } from '@/lib/portfolio-data'

const rotatingWords = ['FinTech', 'iGaming', 'AI Agents', 'Real-Time', 'Cloud-Native']

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.35 } },
}
const child = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 160])
  const opacity = useTransform(scrollY, [0, 480], [1, 0])

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* 3D particle field */}
      <Scene className="absolute inset-0 -z-10 opacity-70" />

      {/* ambient gradient wash */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 size-[60vw] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 size-[40vw] rounded-full bg-secondary/10 blur-[140px]" />
      </div>
      <div className="grid-lines absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <motion.div
        style={{ y, opacity }}
        className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pb-20 pt-32"
      >
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={child} className="mb-7 flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-secondary" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {profile.role} · Available for work
            </span>
          </motion.div>

          <motion.h1
            variants={child}
            className="font-heading text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Building Scalable
            <br />
            Systems for{' '}
            <span className="relative inline-block align-baseline">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-glow">
                {rotatingWords[wordIndex]}
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={child}
            className="mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={child} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_32px_var(--glow)]"
            >
              View selected work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
            >
              Explore the journey
            </a>
            <span className="ml-1 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-4 text-secondary" />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown className="size-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
