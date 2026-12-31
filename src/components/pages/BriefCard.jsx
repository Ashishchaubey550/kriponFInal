import { useEffect, useRef, useState } from 'react'

const wants = { 'web-dev': 'a website', 'app-dev': 'a mobile app', design: 'a design', marketing: 'marketing', other: 'something else' }
const clock = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })

// A letter that writes itself while the visitor fills in the form.
export default function BriefCard({ values, sent }) {
    const card = useRef(null)
    const [time, setTime] = useState(clock)
    useEffect(() => {
        const timer = setInterval(() => setTime(clock()), 10000)
        const tilt = (event) => {
            if (event.pointerType !== 'mouse') return
            card.current.style.setProperty('--x', (event.clientX / innerWidth - 0.5).toFixed(3))
            card.current.style.setProperty('--y', (event.clientY / innerHeight - 0.5).toFixed(3))
        }
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('pointermove', tilt, { passive: true })
        return () => {
            clearInterval(timer)
            removeEventListener('pointermove', tilt)
        }
    }, [])
    const name = values.name?.trim()
    const message = values.message?.trim()
    return (
        <div className="brief" ref={card} data-sent={sent} aria-hidden="true">
            <div className="brief-card">
                <p className="brief-to">To Ashish at Kripon Digital</p>
                <p className="brief-main">Hi, I’m <b data-empty={!name}>{name || 'your name'}</b> and I need <b data-empty={!wants[values.service]}>{wants[values.service] || 'your project'}</b>.</p>
                <p className="brief-more">{message || 'Your message appears here as you type.'}</p>
                <p className="brief-time">{time} in Raipur</p>
            </div>
        </div>
    )
}
