import { useEffect, useRef, useState } from 'react'
import { marquee } from '../data'

const Row = ({ items, offset }: { items: string[]; offset: number }) => (
  <div className="flex gap-3" style={{ transform: `translateX(${offset}px)`, willChange: 'transform' }}>
    {[...items, ...items, ...items].map((src, i) => (
      <img key={i} src={src} alt="" loading="lazy" className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover" />
    ))}
  </div>
)

export default function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const top = (ref.current?.offsetTop ?? 0)
      setOffset((window.scrollY - top + window.innerHeight) * 0.3)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={ref} className="flex flex-col gap-3 bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40" style={{ overflowX: 'clip' }}>
      <Row items={marquee.slice(0, 11)} offset={offset - 200} />
      <Row items={marquee.slice(11)} offset={-(offset - 200)} />
    </section>
  )
}
