import FadeIn from '../components/FadeIn'
import { Heading } from './About'
import { posts, type Post } from '../posts'

export const fmtDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export const Tags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((t) => <span key={t} className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs uppercase tracking-wider text-[#D7E2EA]/80">{t}</span>)}
  </div>
)

export const PostGrid = ({ items }: { items: Post[] }) => (
  <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
    {items.map((p, i) => (
      <FadeIn key={p.slug} delay={(i % 3) * 0.1} className="h-full">
        <a href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[32px] border-2 border-[#D7E2EA]/30 text-[#D7E2EA] transition-colors hover:border-[#D7E2EA]">
          <img src={p.image} alt="" loading="lazy" className="h-auto w-full" />
          <div className="flex flex-1 flex-col gap-4 p-6">
            <Tags tags={p.tags} />
            <h3 className="text-xl font-medium leading-snug">{p.title}</h3>
            <p className="font-light leading-relaxed opacity-60">{p.description}</p>
            <div className="mt-auto flex justify-between pt-2 text-sm">
              <span className="opacity-60">{fmtDate(p.date)}</span>
              <span className="font-medium uppercase tracking-wider group-hover:underline">Read</span>
            </div>
          </div>
        </a>
      </FadeIn>
    ))}
  </div>
)

// Homepage section: the three newest posts.
export default function Blog() {
  return (
    <section id="blog" className="bg-[#0C0C0C] px-5 pb-24 pt-10 sm:px-8 md:px-10 md:pb-32">
      <Heading className="mb-16 sm:mb-20 md:mb-28">Blog</Heading>
      <PostGrid items={posts.slice(0, 3)} />
      <div className="mt-12 text-center">
        <a href="/blog" className="inline-block rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base">All posts</a>
      </div>
    </section>
  )
}
