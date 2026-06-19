'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'

const ParticleField = dynamic(
  () => import('./particle-field').then((m) => m.ParticleField),
  { ssr: false },
)

export function Scene({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  // Mount the WebGL context only after the browser is idle, and only render
  // frames while the hero is actually on screen.
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number
      cancelIdleCallback?: (id: number) => void
    }
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(() => setMounted(true))
      : window.setTimeout(() => setMounted(true), 200)
    return () => {
      if (w.cancelIdleCallback && typeof id === 'number') w.cancelIdleCallback(id)
      else clearTimeout(id as number)
    }
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: '120px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {mounted && <ParticleField active={visible} />}
    </div>
  )
}
