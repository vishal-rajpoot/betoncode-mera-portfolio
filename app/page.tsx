import { ScrollProgress } from '@/components/motion/scroll-progress'
import { NavBar } from '@/components/sections/nav-bar'
import { Hero } from '@/components/sections/hero'
import { Impact } from '@/components/sections/impact'
import { Experience } from '@/components/sections/experience'
import { Expertise } from '@/components/sections/expertise'
import { Projects } from '@/components/sections/projects'
import { FinTech } from '@/components/sections/fintech'
import { IGaming } from '@/components/sections/igaming'
import { AiAgents } from '@/components/sections/ai-agents'
import { Infrastructure } from '@/components/sections/infrastructure'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <main className="relative overflow-x-hidden">
      <ScrollProgress />
      <NavBar />
      <Hero />
      <Impact />
      <Experience />
      <Expertise />
      <Projects />
      <FinTech />
      <IGaming />
      <AiAgents />
      <Infrastructure />
      <Footer />
    </main>
  )
}
