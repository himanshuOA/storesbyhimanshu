import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import HeroName from '../components/HeroName'
import HeroPortrait, { HeroAura } from '../components/HeroPortrait'
import { ContactButton } from '../components/Buttons'
import Nav from '../components/Nav'
import { site } from '../data'

// Shared by the portrait and the glow behind it. max-w keeps the portrait below the menu on short screens.
const SPOT = 'absolute left-1/2 top-1/2 w-[280px] sm:max-w-[68vh] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:w-[360px] sm:translate-y-0 sm:bottom-0 md:w-[440px] lg:w-[520px]'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const [ready, setReady] = useState(false)

  // Start the intro once the portrait and font are here (or after 1.5s on a slow connection).
  useEffect(() => {
    const img = new Image()
    img.src = site.portrait
    const assets = Promise.allSettled([img.decode(), document.fonts.load('900 1em Kanit')])
    const timer = setTimeout(() => setReady(true), 1500)
    assets.then(() => setReady(true))
    return () => clearTimeout(timer)
  }, [])

  // Name and glow drift against the cursor for depth.
  const onMouseMove = (e: MouseEvent) => {
    if (still) return
    ref.current!.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
    ref.current!.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
  }

  // While scrolling away, the name sinks behind the portrait.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : 320])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, still ? 1 : 0])

  return (
    <section ref={ref} onMouseMove={onMouseMove} className={`hero relative isolate flex h-screen flex-col ${ready ? 'hero-go' : ''}`} style={{ overflowX: 'clip' }}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className={SPOT}><HeroAura /></div>
      </div>

      <FadeIn y={-20} className="relative z-20">
        <Nav />
      </FadeIn>

      <motion.div style={{ y, opacity }} className="px-3">
        <HeroName text={`Hi, i'm ${site.name}`} className="hn mt-6 w-full whitespace-nowrap font-black uppercase leading-none tracking-tight text-[11.4vw] sm:mt-4 md:mt-2" />
      </motion.div>

      <div className="mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a shopify and web creator driven by crafting fast, striking and unforgettable stores
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>

      {/* pointer-events-none: the portrait must never block the menu or button. */}
      <div className={`pointer-events-none z-10 ${SPOT}`}>
        <HeroPortrait src={site.portrait} alt="Himanshu, StoresByHimanshu" />
      </div>
    </section>
  )
}
