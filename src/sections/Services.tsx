import FadeIn from '../components/FadeIn'
import { Heading } from './About'
import { services } from '../data'

export default function Services() {
  return (
    <section id="services" className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32">
      <Heading dark className="mb-16 sm:mb-20 md:mb-28">Services</Heading>
      <div className="mx-auto max-w-5xl">
        {services.map(([name, desc], i) => (
          <FadeIn key={name} delay={i * 0.1}>
            <div className="flex items-start gap-5 py-8 sm:gap-8 sm:py-10 md:gap-12 md:py-12" style={{ borderTop: '1px solid rgba(12, 12, 12, 0.15)' }}>
              <span className="font-black leading-none text-[#0C0C0C]" style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}>0{i + 1}</span>
              <div className="flex flex-col gap-3 pt-1 text-[#0C0C0C]">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>{name}</h3>
                <p className="max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}>{desc}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
