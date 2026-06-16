'use client'

import dynamic from 'next/dynamic'

const ParticleField = dynamic(
  () => import('./particle-field').then((m) => m.ParticleField),
  { ssr: false },
)

export function Scene({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <ParticleField />
    </div>
  )
}
