'use client'

import { LazyMotion, domMax } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Loads Framer Motion's feature bundle lazily and code-split, instead of the
 * full `motion` component being pulled into the initial JS. Components must use
 * the lightweight `m` primitive (enforced by `strict`). `domMax` is required
 * because the FinTech stream uses layout animations.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      {children}
    </LazyMotion>
  )
}
