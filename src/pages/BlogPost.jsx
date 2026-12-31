import { useParams, Navigate, Link } from 'react-router-dom'
import { blogs } from '../data/blogs'
import SeoMeta from '../components/ui/SeoMeta'
import BlogCover from '../components/pages/BlogCover'
import Footer from '../components/layout/Footer'

const inline = (text) => text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')

// Small markdown parser for headings, lists, bold, italics and links.
function toHtml(text) {
    const html = []
    let list = null
    const closeList = () => {
        if (list) html.push(`</${list}>`)
        list = null
    }
    for (const raw of text.split('\n')) {
        const line = raw.trim()
        const item = line.match(/^(\*|\d+\.) (.*)$/)
        if (item) {
            const type = item[1] === '*' ? 'ul' : 'ol'
            if (list !== type) {
                closeList()
                html.push(`<${type}>`)
                list = type
            }
            html.push(`<li>${inline(item[2])}</li>`)
            continue
        }
        if (!line) continue
        closeList()
        const heading = line.match(/^(#{2,3}) (.*)$/)
        html.push(heading ? `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>` : `<p>${inline(line)}</p>`)
    }
    closeList()
    return html.join('')
}

export default function BlogPost() {
    const { slug } = useParams()
    const blog = blogs.find((post) => post.slug === slug)
    if (!blog) return <Navigate to="/blog" replace />

    return (
        <>
            <SeoMeta path={`/blog/${blog.slug}`} />
            <div className="reading" aria-hidden="true" />
            <article className="wrap post">
                <Link to="/blog" className="text-link">All posts</Link>
                <h1>{blog.title}</h1>
                <time dateTime={blog.date}>{new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                <BlogCover key={blog.slug} post={blog} />
                <div className="prose" dangerouslySetInnerHTML={{ __html: toHtml(blog.content) }} />
            </article>
            <Footer />
        </>
    )
}
