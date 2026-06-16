'use client'

import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/motion/reveal'
import { profile } from '@/lib/portfolio-data'

export function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden border-t border-border">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 size-[50vw] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-secondary">
            Let&apos;s build something
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Have a system worth scaling? Let&apos;s talk.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
            Open to senior engineering roles and ambitious builds across FinTech, iGaming, real-time
            and AI. Based in {profile.location}.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-shadow hover:shadow-[0_0_36px_var(--glow)]"
            >
              <Mail className="size-4" />
              {profile.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-medium transition-colors hover:bg-card"
            >
              <Phone className="size-4 text-secondary" />
              {profile.phone}
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 font-mono text-sm font-bold text-primary">
              VR
            </span>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {profile.name} · {profile.role}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
