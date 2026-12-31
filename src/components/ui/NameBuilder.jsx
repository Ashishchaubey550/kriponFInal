import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { whatsApp } from '../../data/site'
import BlockCanvas from './BlockCanvas'

// The visitor types a name and the blocks spell it.
export default function NameBuilder({ onFail }) {
    const [name, setName] = useState('')
    const stage = useRef(null)
    const section = useRef(null)
    const clean = name.trim().replace(/\s+/g, ' ')

    // On a phone the round buttons would cover this form, and it has its own WhatsApp button.
    useEffect(() => {
        const root = document.documentElement
        const seen = new IntersectionObserver(([entry]) => root.toggleAttribute('data-name', entry.isIntersecting), { rootMargin: '-55% 0px 0px' })
        seen.observe(section.current)
        return () => {
            seen.disconnect()
            root.removeAttribute('data-name')
        }
    }, [])

    useEffect(() => {
        const wait = setTimeout(() => stage.current?.build(clean || 'Your name'), 250)
        return () => clearTimeout(wait)
    }, [clean])

    const message = clean ? `Hi Kripon Digital! My business is ${clean}. I'd like to talk about a website.` : undefined
    return (
        <section ref={section} className="name-builder">
            <div className="name-stage"><BlockCanvas set="name" center onFail={onFail} onStage={(made) => { stage.current = made; made.build(clean || 'Your name') }} /></div>
            <div className="wrap">
                <h2 className="display">Now build yours</h2>
                <form onSubmit={(event) => { event.preventDefault(); open(whatsApp(message), '_blank', 'noopener') }}>
                    <label htmlFor="business-name">Type your business name, in English or Hindi</label>
                    <div>
                        <input id="business-name" value={name} maxLength={28} autoComplete="organization" placeholder="Your business name" onChange={(event) => setName(event.target.value)} />
                        <button type="submit" className="button">Send it on WhatsApp</button>
                    </div>
                    <p>We reply within 24 hours with ideas and a price. <Link to="/contact">Send a message instead</Link></p>
                </form>
            </div>
        </section>
    )
}
