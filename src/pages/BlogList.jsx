import { Link } from 'react-router-dom'
import SeoMeta from '../components/ui/SeoMeta'
import BlogCover from '../components/pages/BlogCover'
import Footer from '../components/layout/Footer'
import { blogs } from '../data/blogs'

const posts = [...blogs].sort((a, b) => b.date.localeCompare(a.date))
const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function BlogList() {
    return (
        <>
            <SeoMeta path="/blog" />
            <div className="wrap page-top">
                <h1 className="display">Straight answers about websites and apps</h1>
            </div>
            <div className="wrap posts posts-drawn">
                {posts.map((post) => (
                    <article key={post.id}>
                        <BlogCover post={post} />
                        <div>
                            <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                            <p>{post.excerpt}</p>
                            <time dateTime={post.date}>{formatDate(post.date)}</time>
                        </div>
                    </article>
                ))}
            </div>
            <Footer />
        </>
    )
}
