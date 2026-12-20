import { nav } from '../data'

// Section links start with "/#" so they also work from the blog pages.
export default function Nav() {
  return (
    <nav className="flex justify-between px-6 pt-6 md:px-10 md:pt-8">
      {nav.map(([label, href]) => (
        <a key={label} href={href} className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]">
          {label}
        </a>
      ))}
    </nav>
  )
}
