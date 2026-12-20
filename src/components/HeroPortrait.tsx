import Magnet from './Magnet'

// Glow and ring that sit behind both the name and the portrait.
export function HeroAura() {
  return (
    <div className="hp-aura">
      <div className="hp-glow" />
      <svg className="hp-ring" viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id="hp-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#B600A8" /><stop offset="0.5" stopColor="#BBCCD7" /><stop offset="1" stopColor="#BE4C00" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="98" pathLength="1" stroke="url(#hp-stroke)" strokeWidth="0.7" />
      </svg>
    </div>
  )
}

// Rises as a dark silhouette, then a band of light wipes it into full colour.
export default function HeroPortrait({ src, alt }: { src: string; alt: string }) {
  return (
    <Magnet padding={150} strength={3} maxY={24} tilt={9} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
      <div className="hp-rise">
        <div className="hp-float">
          <img src={src} alt="" className="hp-shade w-full" />
          <img src={src} alt={alt} className="hp-colour absolute inset-0 w-full" />
          <div className="hp-glint" style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }} />
        </div>
      </div>
    </Magnet>
  )
}
