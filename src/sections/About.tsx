import { useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { Box, Code2, Layers, Palette } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import { ContactButton } from '../components/Buttons'

// Corner decorations. Replace the icons with 3D renders later if you want.
const Deco = ({ Icon, pos, size, x, delay }: { Icon: typeof Box; pos: string; size: string; x: number; delay: number }) => (
  <FadeIn className={`absolute ${pos}`} delay={delay} x={x} y={0} duration={0.9}>
    <div className={`${size} grid aspect-square place-items-center rounded-[28%] border border-[#D7E2EA]/25 bg-gradient-to-br from-[#D7E2EA]/15 to-transparent shadow-[0_0_60px_rgba(187,204,215,0.12)] backdrop-blur-sm`}>
      <Icon className="h-1/2 w-1/2 text-[#BBCCD7]" strokeWidth={1.2} />
    </div>
  </FadeIn>
)

export function Heading({ children, className = '', dark = false }: { children: string; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  return (
    <h2 ref={ref} aria-label={children} className={`${seen ? 'flip-in' : ''} text-center font-black uppercase leading-none tracking-tight ${className}`} style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
      {Array.from(children).map((c, i) => (
        <span key={i} aria-hidden="true" className="flip-letter" style={{ '--i': i } as CSSProperties}>
          <span className={`inline-block px-[0.05em] -mx-[0.05em] ${dark ? 'text-[#0C0C0C]' : 'hero-heading'}`}>{c === ' ' ? '\u00A0' : c}</span>
        </span>
      ))}
    </h2>
  )
}

export default function About() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10" style={{ overflowX: 'clip' }}>
      <Deco Icon={Box} pos="top-[4%] left-[1%] sm:left-[2%] md:left-[4%]" size="w-[100px] sm:w-[140px] md:w-[190px]" x={-80} delay={0.1} />
      <Deco Icon={Code2} pos="bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]" size="w-[80px] sm:w-[120px] md:w-[160px]" x={-80} delay={0.25} />
      <Deco Icon={Layers} pos="top-[4%] right-[1%] sm:right-[2%] md:right-[4%]" size="w-[100px] sm:w-[140px] md:w-[190px]" x={80} delay={0.15} />
      <Deco Icon={Palette} pos="bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]" size="w-[110px] sm:w-[150px] md:w-[200px]" x={80} delay={0.3} />

      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <Heading>About me</Heading>
          <AnimatedText
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
            text="I am a Shopify and web developer from Delhi NCR. I build premium stores and fast websites, fix slow ones, and share how it is done in tutorials. I truly enjoy working with brands that want to stand out. Let's build something incredible together!"
          />
        </div>
        <ContactButton />
      </div>
    </section>
  )
}
