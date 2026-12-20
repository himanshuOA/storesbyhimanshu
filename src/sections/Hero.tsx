import FadeIn from '../components/FadeIn'
import Magnet from '../components/Magnet'
import { ContactButton } from '../components/Buttons'
import { nav, site } from '../data'

export default function Hero() {
  return (
    <section className="relative flex h-screen flex-col" style={{ overflowX: 'clip' }}>
      <FadeIn y={-20}>
        <nav className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
          {nav.map(([label, href]) => (
            <a key={label} href={href} className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]">
              {label}
            </a>
          ))}
        </nav>
      </FadeIn>

      <FadeIn delay={0.15} y={40}>
        <div className="overflow-hidden px-3">
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap font-black uppercase leading-none tracking-tight text-[11.4vw] sm:mt-4 md:mt-2">
            Hi, i&apos;m {site.name}
          </h1>
        </div>
      </FadeIn>

      <div className="mt-auto flex items-end justify-between px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}>
            a shopify and web creator driven by crafting fast, striking and unforgettable stores
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
      </div>

      <div className="absolute left-1/2 top-1/2 z-10 w-[280px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:w-[360px] sm:translate-y-0 sm:bottom-0 md:w-[440px] lg:w-[520px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
            <img src={site.portrait} alt="Himanshu, StoresByHimanshu" className="w-full" style={{ maskImage: 'linear-gradient(to bottom, black 82%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent)' }} />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  )
}
