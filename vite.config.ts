import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwind from '@tailwindcss/vite'
import { wedding } from './src/data/wedding'

const { social } = wedding
const escape = (value: string) => value.replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character)
const title = `${wedding.title} ${wedding.groom.name} និង ${wedding.bride.name}`
const image = new URL(social.image, social.domain).href

export default defineConfig({
  build: { rollupOptions: { input: ['index.html', 'guest-links.html'] } },
  plugins: [vue(), tailwind(), {
    name: 'wedding-metadata',
    transformIndexHtml(html) {
      return html.replace('<!-- wedding-meta -->', [
        `<title>${escape(title)}</title>`,
        `<link rel="canonical" href="${escape(new URL('/', social.domain).href)}">`,
        ...Object.entries({ description: social.description, robots: social.index ? 'index,follow' : 'noindex,nofollow',
          'twitter:card': 'summary_large_image', 'twitter:title': title, 'twitter:description': social.description, 'twitter:image': image,
        }).map(([name, value]) => `<meta name="${name}" content="${escape(value)}">`),
        ...Object.entries({ title, description: social.description, image, 'image:alt': social.imageAlt, url: new URL('/', social.domain).href, type: 'website', locale: 'km_KH' })
          .map(([key, value]) => `<meta property="og:${key}" content="${escape(value)}">`),
      ].join('\n'))
    },
  }],
})
