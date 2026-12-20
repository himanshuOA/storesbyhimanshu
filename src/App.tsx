import { useEffect } from 'react'
import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Blog from './sections/Blog'
import { BlogIndex, PostPage } from './sections/BlogPages'
import { posts } from './posts'

function Home() {
  // Coming from a blog page with /#services etc.: scroll once the section exists.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Blog />
    </>
  )
}

export default function App() {
  const path = location.pathname.replace(/\/$/, '')
  const post = posts.find((p) => path === `/blog/${p.slug}`)
  return (
    <main className="min-h-screen bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      {post ? <PostPage post={post} /> : path.startsWith('/blog') ? <BlogIndex /> : <Home />}
    </main>
  )
}
