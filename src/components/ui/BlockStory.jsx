import { useEffect, useRef, useState } from 'react'
import BlockCanvas from './BlockCanvas'

const Panel = ({ content, goTo }) => content(goTo)

// A pinned scene that moves from one shape to the next as the page scrolls.
// items: [{ key, tab, bg, ink, content }]
export default function BlockStory({ set, label, items, onFail, children }) {
    const section = useRef(null)
    const stage = useRef(null)
    const [active, setActive] = useState(0)
    const count = items.length - 1

    const progress = () => {
        const box = section.current.getBoundingClientRect()
        return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)))
    }
    useEffect(() => {
        const update = () => {
            const value = progress()
            stage.current?.setProgress(value)
            setActive(Math.round(value * count))
        }
        update()
        addEventListener('scroll', update, { passive: true })
        addEventListener('resize', update)
        return () => {
            removeEventListener('scroll', update)
            removeEventListener('resize', update)
        }
    }, [count])

    const goTo = (index) => {
        const top = section.current.getBoundingClientRect().top + scrollY
        scrollTo({ top: top + ((section.current.offsetHeight - innerHeight) * index) / count, behavior: 'smooth' })
    }
    const { bg, ink } = items[active]

    return (
        <section ref={section} className="hero story" aria-label={label} style={{ '--bg': bg, '--ink': ink, '--stages': count }}>
            <div className="hero-pin">
                <BlockCanvas set={set} onFail={onFail} onStage={(made) => { stage.current = made; made.setProgress(progress()) }} />
                {children?.(active)}
                <div className="wrap hero-text">
                    {items.map((item, i) => (
                        <div key={item.key} className="hero-panel" data-on={i === active} inert={i !== active}><Panel content={item.content} goTo={goTo} /></div>
                    ))}
                </div>
                <nav className="wrap hero-nav" aria-label={label}>
                    {items.map((item, i) => item.tab && <button key={item.key} type="button" aria-current={i === active ? 'true' : undefined} onClick={() => goTo(i)}>{item.tab}</button>)}
                </nav>
            </div>
        </section>
    )
}
