import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = { children: ReactNode; padding?: number; strength?: number; maxY?: number; tilt?: number; activeTransition?: string; inactiveTransition?: string; className?: string }

// Follows the mouse a little when the cursor is near the element. tilt: degrees of 3D turn towards it.
export default function Magnet({ children, padding = 100, strength = 2, maxY = Infinity, tilt = 0, activeTransition = 'transform 0.3s ease-out', inactiveTransition = 'transform 0.5s ease-in-out', className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, rx: 0, ry: 0 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (e: MouseEvent) => {
      const r = ref.current?.getBoundingClientRect()
      if (!r) return
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const near = Math.abs(cx - e.clientX) < r.width / 2 + padding && Math.abs(cy - e.clientY) < r.height / 2 + padding
      setActive(near)
      setPos(near ? { x: (e.clientX - cx) / strength, y: Math.max(-maxY, Math.min(maxY, (e.clientY - cy) / strength)), rx: -tilt * 0.5 * (e.clientY - cy) / (r.height / 2 + padding), ry: tilt * (e.clientX - cx) / (r.width / 2 + padding) } : { x: 0, y: 0, rx: 0, ry: 0 })
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [padding, strength, maxY, tilt])

  return (
    <div ref={ref} className={className}>
      <div style={{ transform: `perspective(900px) translate3d(${pos.x}px, ${pos.y}px, 0) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg)`, transition: active ? activeTransition : inactiveTransition, willChange: 'transform' }}>
        {children}
      </div>
    </div>
  )
}
