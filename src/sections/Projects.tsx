import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Heading } from './About'
import { LiveProjectButton } from '../components/Buttons'
import { projects } from '../data'

const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]'

function Card({ p, i, n, progress }: { p: (typeof projects)[number]; i: number; n: number; progress: MotionValue<number> }) {
  const target = 1 - (n - 1 - i) * 0.03
  const scale = useTransform(progress, [i / n, 1], [1, target])
  const img = (c: string, k: number) => <img src={p.imgs[k]} alt={p.name} loading="lazy" className={`w-full object-cover object-left-top ${R} ${c}`} />
  return (
    <div className="sticky top-0 flex h-screen items-start" style={{ paddingTop: `calc(5rem + ${i * 28}px)` }}>
      <motion.div
        className={`w-full border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 ${R}`}
        style={{ scale, transformOrigin: 'top' }}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>0{i + 1}</span>
            <div className="text-[#D7E2EA]">
              <p className="text-xs font-light uppercase tracking-widest opacity-60 sm:text-sm">{p.kind}</p>
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{p.name}</h3>
            </div>
          </div>
          <LiveProjectButton href={p.url} />
        </div>
        <div className="flex items-stretch gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">{img('h-[min(16vw,24vh)]', 0)}{img('h-[min(16vw,24vh)]', 1)}</div>
          <div className="w-[60%]">{img('h-full', 2)}</div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32">
      <Heading className="mb-16 sm:mb-20 md:mb-28">Project</Heading>
      <div ref={ref} className="mx-auto max-w-6xl">
        {projects.map((p, i) => <Card key={p.name} p={p} i={i} n={projects.length} progress={scrollYProgress} />)}
      </div>
    </section>
  )
}
