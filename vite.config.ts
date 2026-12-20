import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { posts } from './src/posts.ts'

const site = 'https://storesbyhimanshu.com'
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Writes one HTML file per blog page with its own title, description and
// share image, plus sitemap.xml and robots.txt, so Google can index them.
function blogPages(): Plugin {
  return {
    name: 'blog-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') throw new Error('index.html missing from build')
      const base = String(index.source)
      const pages = [
        { path: '/blog', title: 'Blog: Shopify Speed, Liquid & Web Design Guides | StoresByHimanshu', description: 'Practical guides on Shopify store speed, Shopify Liquid sections and modern website design, written from real projects.', image: posts[0].image, type: 'website' },
        ...posts.map((p) => ({ path: `/blog/${p.slug}`, title: `${p.title} | StoresByHimanshu`, description: p.description, image: p.image, type: 'article' })),
      ]
      for (const p of pages) {
        const head = `<title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <link rel="canonical" href="${site}${p.path}" />
    <meta property="og:type" content="${p.type}" />
    <meta property="og:site_name" content="StoresByHimanshu" />
    <meta property="og:title" content="${esc(p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${site}${p.path}" />
    <meta property="og:image" content="${site}${p.image}" />
  </head>`
        const source = base
          .replace(/<title>[\s\S]*?<\/title>/, '')
          .replace(/<meta name="description"[^>]*>/, '')
          .replace('</head>', () => head)
        this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}/index.html`, source })
      }
      const urls = ['/', ...pages.map((p) => p.path)].map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({ plugins: [react(), blogPages()] })
