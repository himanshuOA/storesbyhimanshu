import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

function Char({ c, i, n, p }: { c: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.2, 1])
  return (
    <span className="relative">
      <span className="invisible">{c}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span>
    </span>
  )
}

// Each character lights up as you scroll past the paragraph.
export default function AnimatedText({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] })
  const chars = Array.from(text)
  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((c, i) => <Char key={i} c={c} i={i} n={chars.length} p={scrollYProgress} />)}
    </p>
  )
}
