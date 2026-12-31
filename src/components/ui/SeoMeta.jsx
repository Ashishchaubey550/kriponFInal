import { useEffect } from 'react'
import { notFound, OG_IMAGE, pages, pageSchema, pageUrl } from '../../data/seo'

const DEFAULT_ROBOTS = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'

function upsertMeta(attr, key, content) {
    let tag = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attr, key)
        document.head.appendChild(tag)
    }
    tag.setAttribute('content', content)
}

function setCanonical(url) {
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!url) {
        link?.remove()
        return
    }
    if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
    }
    link.setAttribute('href', url)
}

function setPageSchema(data) {
    let script = document.getElementById('page-schema')
    if (!data) {
        script?.remove()
        return
    }
    if (!script) {
        script = document.createElement('script')
        script.type = 'application/ld+json'
        script.id = 'page-schema'
        document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)
}

// Page details come from src/data/seo.js. An unknown path is treated as "not found".
function SeoMeta({ path }) {
    useEffect(() => {
        const page = pages[path] || notFound
        const url = pages[path] ? pageUrl(path) : null
        const image = page.image || OG_IMAGE

        document.title = page.title
        upsertMeta('name', 'description', page.description)
        upsertMeta('name', 'robots', page.robots || DEFAULT_ROBOTS)
        upsertMeta('property', 'og:type', page.blog ? 'article' : 'website')
        upsertMeta('property', 'og:title', page.title)
        upsertMeta('property', 'og:description', page.description)
        if (url) upsertMeta('property', 'og:url', url)
        upsertMeta('property', 'og:image', image)
        upsertMeta('name', 'twitter:title', page.title)
        upsertMeta('name', 'twitter:description', page.description)
        upsertMeta('name', 'twitter:image', image)
        setCanonical(url)
        setPageSchema(pageSchema(path))
    }, [path])

    return null
}

export default SeoMeta
