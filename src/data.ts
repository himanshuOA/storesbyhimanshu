// Everything you will want to edit lives here.
export const site = {
  name: 'himanshu',
  whatsapp: '919971998992',
  message: 'Hi Himanshu, I saw your portfolio and want to talk about a project.',
  portrait: '/img/me-3d.webp',
}
export const contactHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.message)}`

export const nav = [['About', '/#about'], ['Services', '/#services'], ['Projects', '/#projects'], ['Blog', '/blog'], ['Contact', contactHref]]

// Marquee tiles: your own screenshots from /public/img. Add more names here as you get them.
const tiles = ['vebe-1', 'cameo-1', 'ranu-1', 'blog-slow', 'vebe-2', 'cameo-2', 'promo', 'ranu-2', 'blog-otp', 'vebe-3', 'cameo-3', 'blog-guard'].map((n) => `/img/${n}.webp`)
export const marquee = Array.from({ length: 21 }, (_, i) => tiles[(i * 5) % tiles.length])

export const services = [
  ['Shopify Store Design', 'Custom Shopify 2.0 themes and sections, built to look premium and turn visitors into customers.'],
  ['Speed Optimisation', 'Audits and fixes for slow stores: duplicate tags, heavy apps and oversized images, measured on mobile.'],
  ['Website Development', 'Fast, modern React websites with smooth motion for studios, brands and service businesses.'],
  ['Liquid Sections & Apps', 'Custom Liquid sections and small Shopify apps, like a WhatsApp OTP discount popup.'],
  ['Store Checkups', 'Theme Guard checks for a broken Add to Cart, JavaScript errors and layout changes after every edit.'],
]

// Three screenshots per project: first two go left, third goes in the tall right slot.
export const projects = [
  { name: 'Ranu Digital', kind: 'Demo', url: 'https://ranu-digital-kappa.vercel.app/', imgs: ['/img/ranu-1.webp', '/img/ranu-2.webp', '/img/ranu-1.webp'] },
  { name: 'The Cameo Studio', kind: 'Client', url: 'https://cameo-studio.vercel.app/', imgs: ['/img/cameo-1.webp', '/img/cameo-2.webp', '/img/cameo-3.webp'] },
  { name: 'Vebe Interiors', kind: 'Client', url: 'https://www.vebeinteriors.com/', imgs: ['/img/vebe-1.webp', '/img/vebe-2.webp', '/img/vebe-3.webp'] },
]
