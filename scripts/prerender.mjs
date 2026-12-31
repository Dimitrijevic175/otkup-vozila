/**
 * Runs after `vite build`. Writes every page as ready HTML in Serbian, so text shows before
 * JavaScript loads and search engines and link previews see it. 404.html is what hosts such as
 * Vercel serve, with a real 404 status, for unknown addresses.
 * VITE_SITE_URL (https://domain) adds what needs a full address: canonical, og:image, sitemap.
 */
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { build, loadEnv } from 'vite'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const temp = path.join(root, 'node_modules/.prerender')
// Without VITE_SITE_URL, Vercel's own name for the production domain (it comes without https://).
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (
  loadEnv('production', root).VITE_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : '')
).replace(/\/+$/, '')

await build({
  root,
  logLevel: 'warn',
  ssr: { noExternal: true },
  build: { ssr: 'src/prerender.tsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
})
const { pages, business } = await import(pathToFileURL(path.join(temp, 'prerender.js')).href)

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Fails the build when index.html no longer has what is being replaced. */
const replace = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

/* The stylesheet goes into the page itself: one round trip less before the first paint. */
const cssFile = (await readdir(path.join(dist, 'assets'))).find((name) =>
  /^index-.*\.css$/.test(name),
)
if (!cssFile) throw new Error('prerender: stylesheet not found in dist/assets')
const css = await readFile(path.join(dist, 'assets', cssFile), 'utf8')
const template = replace(
  await readFile(path.join(dist, 'index.html'), 'utf8'),
  /<link rel="stylesheet"[^>]*>/,
  `<style>${css}</style>`,
)

/* The security header allows the inline scripts in index.html only by their hashes. */
const headers = await readFile(path.join(root, 'vercel.json'), 'utf8')
for (const [, inline] of template.matchAll(/<script>([^<]*)<\/script>/g)) {
  const hash = `sha256-${createHash('sha256').update(inline).digest('base64')}`
  if (!headers.includes(hash)) {
    throw new Error(`prerender: vercel.json must allow '${hash}' in script-src`)
  }
}

for (const { page, file, title, description, html } of pages) {
  const head = []
  if (page === '404') head.push('<meta name="robots" content="noindex" />')
  else if (siteUrl) {
    head.push(
      `<link rel="canonical" href="${siteUrl}${page}" />`,
      `<meta property="og:url" content="${siteUrl}${page}" />`,
      `<meta property="og:image" content="${siteUrl}/og.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
    )
  }
  if (page === '/') {
    const data = JSON.stringify(siteUrl ? { ...business, url: siteUrl } : business)
    head.push(`<script type="application/ld+json">${data.replace(/</g, '\\u003c')}</script>`)
  }

  let output = replace(template, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
  output = replace(output, /(?<=name="description"\s+content=")[^"]*/, escape(description))
  output = replace(output, /(?<=property="og:title"\s+content=")[^"]*/, escape(title))
  output = replace(output, /(?<=property="og:description"\s+content=")[^"]*/, escape(description))
  output = replace(output, /<\/head>/, `${head.join('\n')}\n</head>`)
  output = replace(
    output,
    /<div id="root"><\/div>/,
    `<div id="root" data-page="${page}">${html}</div>`,
  )
  await mkdir(path.dirname(path.join(dist, file)), { recursive: true })
  await writeFile(path.join(dist, file), output)
}

if (siteUrl) {
  const urls = pages
    .filter(({ page }) => page !== '404')
    .map(({ page }) => `  <url><loc>${siteUrl}${page}</loc></url>`)
  await writeFile(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  )
  await writeFile(
    path.join(dist, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
  )
} else {
  console.warn('No site address (VITE_SITE_URL): no canonical, og:image or sitemap in this build.')
}
await rm(temp, { recursive: true, force: true })
