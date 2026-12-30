import fs from 'node:fs'
import { createHash } from 'node:crypto'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
try {
  const { newsArticles } = await vite.ssrLoadModule('/src/content/articles.ts')
  const seen = new Map()
  const errors = []
  for (const article of newsArticles) {
    const images = [
      { src: article.hero, alt: article.heroAlt },
      ...article.body.filter(block => block.type === 'image'),
    ]
    for (const { src, alt } of images) {
      if (!alt?.trim()) errors.push(article.slug + ' missing alt')
      const file = src.replace(/^\/designsworklife\//, 'public/')
      if (!file.startsWith('public/images/') || !fs.existsSync(file)) {
        errors.push(article.slug + ' missing or external: ' + src)
        continue
      }
      const bytes = fs.readFileSync(file)
      if (!bytes.length) errors.push(file + ' empty')
      const hash = createHash('sha256').update(bytes).digest('hex')
      if (seen.has(hash)) errors.push(article.slug + ' duplicates ' + seen.get(hash))
      seen.set(hash, article.slug)
    }
  }
  console.log(newsArticles.length, 'articles,', seen.size, 'distinct local images')
  if (errors.length) throw new Error(errors.join('\n'))
} finally {
  await vite.close()
}
