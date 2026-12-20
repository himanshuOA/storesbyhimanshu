import { ContactButton } from '../components/Buttons'
import Nav from '../components/Nav'
import { posts, type Block, type Post } from '../posts'
import { fmtDate, PostGrid, Tags } from './Blog'

export function BlogIndex() {
  return (
    <>
      <Nav />
      <section className="px-5 pb-24 pt-16 sm:px-8 md:px-10">
        <div className="mx-auto mb-14 max-w-6xl">
          <h1 className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.5rem, 7vw, 96px)' }}>Shopify &amp; web design, explained</h1>
          <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#D7E2EA]/70">Practical guides on store speed, Shopify Liquid and modern website design, written from real projects.</p>
        </div>
        <PostGrid items={posts} />
      </section>
    </>
  )
}

function Body({ b }: { b: Block }) {
  if (b.h) return <h2 className="pt-6 text-2xl font-medium leading-snug text-white sm:text-3xl">{b.h}</h2>
  if (b.p) return <p>{b.p}</p>
  if (b.ul) return <ul className="list-disc space-y-3 pl-6">{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>
  if (b.ol) return <ol className="list-decimal space-y-3 pl-6">{b.ol.map((x) => <li key={x}>{x}</li>)}</ol>
  if (b.code) return <pre className="overflow-x-auto rounded-2xl border border-[#D7E2EA]/20 p-5 text-sm"><code>{b.code}</code></pre>
  if (b.tip) return <p className="rounded-2xl border border-[#B600A8]/60 bg-[#B600A8]/10 px-5 py-4 text-white">{b.tip}</p>
  return null
}

export function PostPage({ post }: { post: Post }) {
  return (
    <>
      <Nav />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-14 text-[#D7E2EA] sm:px-8">
        <a href="/blog" className="text-sm font-medium uppercase tracking-wider hover:opacity-70">← All posts</a>
        <h1 className="mb-5 mt-8 text-3xl font-semibold leading-tight text-white sm:text-5xl">{post.title}</h1>
        <p className="mb-5 opacity-60">By Himanshu · {fmtDate(post.date)}</p>
        <Tags tags={post.tags} />
        <img src={post.image} alt={post.title} className="my-10 w-full rounded-3xl" />
        {post.youtube && (
          <iframe src={`https://www.youtube-nocookie.com/embed/${post.youtube}`} title={post.title} allowFullScreen className="mb-10 aspect-video w-full rounded-3xl" />
        )}
        <div className="space-y-5 text-lg font-light leading-relaxed">{post.body.map((b, i) => <Body b={b} key={i} />)}</div>
        <div className="mt-16 rounded-[32px] border-2 border-[#D7E2EA]/30 p-7 sm:p-10">
          <h2 className="text-2xl font-medium text-white">Want this on your store?</h2>
          <p className="mb-7 mt-3 font-light leading-relaxed opacity-70">I audit and speed up Shopify stores, and build new ones that load fast from day one.</p>
          <ContactButton />
        </div>
      </article>
    </>
  )
}
