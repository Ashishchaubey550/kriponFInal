import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { OG_IMAGE, pages, pageSchema, pageUrl } from '../src/data/seo.js'

const escapeHtml = (text) =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceOnce(html, pattern, value) {
    if (!pattern.test(html)) throw new Error(`seo-pages: ${pattern} not found in index.html`)
    return html.replace(pattern, () => value)
}

function renderPage(template, path) {
    const page = pages[path]
    const title = escapeHtml(page.title)
    const description = escapeHtml(page.description)
    const url = pageUrl(path)
    const image = escapeHtml(page.image || OG_IMAGE)
    const schema = pageSchema(path)
    const links = Object.entries(pages)
        .map(([to, { heading }]) => `<li><a href="${to}">${escapeHtml(heading)}</a></li>`)
        .join('')

    let html = template
    html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    html = replaceOnce(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    for (const [attr, key, content] of [
        ['name', 'description', description],
        ['property', 'og:type', page.blog ? 'article' : 'website'],
        ['property', 'og:title', title],
        ['property', 'og:description', description],
        ['property', 'og:url', url],
        ['property', 'og:image', image],
        ['name', 'twitter:title', title],
        ['name', 'twitter:description', description],
        ['name', 'twitter:image', image],
    ]) {
        html = replaceOnce(html, new RegExp(`<meta ${attr}="${key}"[^>]*>`), `<meta ${attr}="${key}" content="${content}" />`)
    }
    if (schema) {
        const json = JSON.stringify(schema).replace(/</g, '\\u003c')
        html = replaceOnce(html, /<\/head>/, `<script type="application/ld+json" id="page-schema">${json}</script>\n</head>`)
    }
    return replaceOnce(
        html,
        /<noscript>[\s\S]*?<\/noscript>/,
        `<noscript><div style="padding:2rem;color:#fff;background:#000;font-family:system-ui"><h1>${escapeHtml(page.heading)}</h1><p>${description}</p><ul>${links}</ul></div></noscript>`,
    )
}

function renderSitemap() {
    const urls = Object.entries(pages).map(([path, { blog }]) =>
        `  <url>\n    <loc>${pageUrl(path)}</loc>${blog ? `\n    <lastmod>${blog.date}</lastmod>` : ''}\n  </url>`)
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

// Gives every page its own HTML file, so search engines and link previews
// see the right title and description without running JavaScript.
export default function seoPages() {
    let outDir
    return {
        name: 'seo-pages',
        apply: 'build',
        configResolved(config) {
            outDir = join(config.root, config.build.outDir)
        },
        closeBundle() {
            const template = readFileSync(join(outDir, 'index.html'), 'utf8')
            for (const path of Object.keys(pages)) {
                const file = join(outDir, path, 'index.html')
                mkdirSync(dirname(file), { recursive: true })
                writeFileSync(file, renderPage(template, path))
            }
            writeFileSync(join(outDir, 'sitemap.xml'), renderSitemap())
        },
    }
}
