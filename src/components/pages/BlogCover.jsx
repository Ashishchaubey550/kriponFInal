import { useEffect, useRef, useState } from 'react'

const covers = {
    'website-cost-india-2026': { bg: '#ffe27a', ink: '#3a2c00', Art: Cost },
    'why-business-needs-mobile-app': { bg: '#b9e4c9', ink: '#0c3320', Art: Phone },
    'mastering-seo-keywords-blog-writing': { bg: '#5a22c0', ink: '#ffffff', Art: Search },
}

function Cost({ on }) {
    return <div className="cover-cost">{[28, 42, 60, 80, 100].map((size, i) => <span key={size} style={{ height: on ? `${size}%` : '6%', transitionDelay: `${i * 90}ms` }}>₹</span>)}</div>
}
function Phone({ on }) {
    return (
        <div className="cover-phone" data-on={on}>
            <p><b>Order ready</b>Your order is packed.</p>
            <p><b>Reminder</b>Your appointment is at 5 pm.</p>
            <p><b>Back in stock</b>The one you saved is here.</p>
        </div>
    )
}
function Search({ on }) {
    return <div className="cover-search" data-on={on}><p>how to find good keywords</p></div>
}

// Drawn covers that play once when they come into view. A new post without one gets its title.
export default function BlogCover({ post }) {
    const box = useRef(null)
    const [on, setOn] = useState(false)
    const { bg = '#ebe4fa', ink = '#2a0f63', Art } = covers[post.slug] || {}
    useEffect(() => {
        const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setOn(true), { threshold: 0.35 })
        seen.observe(box.current)
        return () => seen.disconnect()
    }, [])
    return <div ref={box} className="cover" style={{ background: bg, color: ink }} aria-hidden="true">{Art ? <Art on={on} /> : <p className="cover-title">{post.title}</p>}</div>
}
