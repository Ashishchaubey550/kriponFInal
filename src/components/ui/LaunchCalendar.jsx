import { useEffect, useRef, useState } from 'react'

const DAYS = Array.from({ length: 28 }, (_, i) => i + 1)

// Four weeks of blocks. Scrolling presses the days down until launch.
export default function LaunchCalendar() {
    const section = useRef(null)
    const [day, setDay] = useState(0)

    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const frame = requestAnimationFrame(() => setDay(28))
            return () => cancelAnimationFrame(frame)
        }
        const update = () => {
            const box = section.current.getBoundingClientRect()
            const value = -box.top / (box.height - innerHeight)
            setDay(Math.min(28, Math.max(0, Math.round(value * 32))))
        }
        update()
        addEventListener('scroll', update, { passive: true })
        return () => removeEventListener('scroll', update)
    }, [])

    return (
        <section ref={section} className="calendar">
            <div className="calendar-pin">
                <div className="wrap">
                    <div className="calendar-text">
                        <h2 className="display">Websites start at ₹40,000. Most are live in 2&nbsp;to&nbsp;4&nbsp;weeks.</h2>
                        <p className="lead">You get the price before we start. Online stores and apps cost more and take 6 to 12 weeks.</p>
                    </div>
                    <div className="calendar-view" aria-hidden="true">
                        <div className="calendar-days">
                            {DAYS.map((n) => <span key={n} data-on={n <= day} data-live={n >= 14}><b>{n}</b></span>)}
                        </div>
                        <p className="calendar-flag" data-on={day >= 14}>{day < 14 ? day ? `Day ${day}: we are working on it` : 'Day 1 starts when you agree the price' : 'Most websites go live in these days'}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
