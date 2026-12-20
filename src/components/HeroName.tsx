import { useEffect, useRef, type CSSProperties } from 'react'

// Letters fly out from behind the portrait, then light up near the cursor.
// The look lives in index.css under "Hero intro".
export default function HeroName({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const chars = Array.from(text)
  const mid = (chars.length - 1) / 2

  useEffect(() => {
    const letters = Array.from(ref.current!.querySelectorAll<HTMLElement>('.hn-glyph'))
    let frame = 0
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rects = letters.map((l) => l.parentElement!.getBoundingClientRect())
        letters.forEach((l, i) => {
          const r = rects[i]
          const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2)
          l.style.setProperty('--glow', Math.max(0, 1 - d / (r.height * 1.6)).toFixed(3))
        })
      })
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => { cancelAnimationFrame(frame); window.removeEventListener('mousemove', move) }
  }, [])

  return (
    <h1 ref={ref} aria-label={text} className={className}>
      {chars.map((c, i) => (
        <span
          key={i} aria-hidden="true" className="hn-letter"
          style={{ '--dx': `${(mid - i) * 5.6}vw`, '--rot': `${(i - mid) * 14}deg`, '--out': Math.abs(i - mid), '--i': i } as CSSProperties}
        >
          <span className="hn-glyph">{c === ' ' ? '\u00A0' : c}</span>
        </span>
      ))}
    </h1>
  )
}
