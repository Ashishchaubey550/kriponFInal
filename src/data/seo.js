import { blogs } from './blogs.js'

// Titles, descriptions and share data for every page live here.
// The browser (SeoMeta) and the build (scripts/seo-pages.js) both read this file.
export const SITE_URL = 'https://www.kripon.in'
export const SITE_NAME = 'Kripon Digital'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`

const ORGANIZATION = { '@id': `${SITE_URL}/#organization` }

export const pages = {
    '/': {
        title: 'Kripon Digital | Web, App & UI/UX Agency in India',
        description: 'Kripon Digital designs and builds fast websites, mobile apps and UI/UX for growing brands in India, Nepal and Bhutan. Get a free consultation.',
        heading: 'Web, app and UI/UX agency for India, Nepal and Bhutan',
    },
    '/services': {
        title: 'Web, App & UI/UX Design Services | Kripon Digital',
        description: 'Website development, mobile apps, UI/UX design, dashboards, forex systems and video editing for businesses in India, Nepal and Bhutan.',
        heading: 'Our services',
    },
    '/services/website-development': {
        title: 'Website Development Company in India | Kripon Digital',
        description: 'Custom websites and web applications for businesses in India, Nepal and Bhutan. Talk to Kripon Digital about your website project.',
        heading: 'Website development',
        service: 'Website Development',
    },
    '/services/app-development': {
        title: 'Mobile App Development Company in India | Kripon Digital',
        description: 'iOS and Android app development with React Native and Flutter, from MVP to full product. Discuss your app idea with Kripon Digital.',
        heading: 'Mobile app development',
        service: 'Mobile App Development',
    },
    '/for-startups': {
        title: 'MVP Development for Startups | Kripon Digital',
        description: 'A tech partner for startups. Kripon Digital helps founders build MVPs and scale digital products with fixed pricing and scalable code.',
        heading: 'MVP development for startups',
        service: 'MVP Development for Startups',
    },
    '/projects': {
        title: 'Our Work: Website & App Projects | Kripon Digital',
        description: 'See recent website, app and design projects by Kripon Digital for brands in India, Nepal and Bhutan.',
        heading: 'Our projects',
    },
    '/about': {
        title: 'About Us | Kripon Digital',
        description: 'Meet Kripon Digital: our design-first process, and how we help brands across India, Nepal and Bhutan grow online.',
        heading: 'About Kripon Digital',
    },
    '/blog': {
        title: 'Web Development & Business Growth Blog | Kripon Digital',
        description: 'Practical guides on website costs, mobile apps, SEO and UI/UX design from the team at Kripon Digital.',
        heading: 'Blog',
    },
    '/contact': {
        title: 'Contact Us for a Website or App Quote | Kripon Digital',
        description: 'Tell Kripon Digital about your website, app or growth project. We work with clients across India, Nepal and Bhutan.',
        heading: 'Contact Kripon Digital',
    },
}

for (const blog of blogs) {
    pages[`/blog/${blog.slug}`] = {
        title: blog.seoTitle || blog.title,
        description: blog.excerpt.length > 160 ? `${blog.excerpt.slice(0, 157).replace(/\s+\S*$/, '')}...` : blog.excerpt,
        heading: blog.title,
        image: blog.coverImage,
        blog,
    }
}

export const notFound = {
    title: 'Page Not Found | Kripon Digital',
    description: 'The page you are looking for does not exist or may have moved.',
    robots: 'noindex, follow',
}

export function pageUrl(path) {
    return `${SITE_URL}${path}`
}

export function pageSchema(path) {
    const page = pages[path]
    if (!page || path === '/') return null
    const graph = []

    if (page.service) {
        graph.push({
            '@type': 'Service',
            name: page.service,
            description: page.description,
            url: pageUrl(path),
            provider: ORGANIZATION,
            areaServed: ['India', 'Nepal', 'Bhutan'],
        })
    }

    if (page.blog) {
        graph.push({
            '@type': 'BlogPosting',
            headline: page.blog.title,
            description: page.description,
            image: page.blog.coverImage,
            datePublished: page.blog.date,
            mainEntityOfPage: pageUrl(path),
            author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
            publisher: ORGANIZATION,
        })
    }

    const parent = path.startsWith('/blog/') ? '/blog' : path.startsWith('/services/') ? '/services' : null
    const crumbs = [['Home', '/']]
    if (parent) crumbs.push([parent === '/blog' ? 'Blog' : 'Services', parent])
    crumbs.push([page.heading, path])
    graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, to], index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name,
            item: pageUrl(to),
        })),
    })

    return { '@context': 'https://schema.org', '@graph': graph }
}
