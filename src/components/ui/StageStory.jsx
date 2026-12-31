import { useCallback, useRef, useState } from 'react'
import { prefersStill, useProgress } from './useProgress'

// A pinned picture on one side, and a list that opens one point at a time as you scroll.
export default function StageStory({ title, items, tones, children }) {
    const section = useRef(null)
    const [still] = useState(prefersStill)
    const [step, setStep] = useState(0)
    const onChange = useCallback((p) => setStep(Math.min(items.length - 1, Math.floor(p * items.length))), [items.length])
    useProgress(section, onChange)
    const goTo = (i) => {
        const box = section.current.getBoundingClientRect()
        scrollTo({ top: box.top + scrollY + ((i + 0.5) / items.length) * (box.height - innerHeight), behavior: 'smooth' })
    }
    const [bg, ink] = still ? ['#ffffff', '#20123b'] : tones[step]
    const at = still ? 0 : step

    return (
        <section ref={section} className="stage-story" data-still={still || undefined} style={{ '--bg': bg, '--ink': ink, '--steps': items.length }}>
            <div className="stage-pin">
                <div className="wrap">
                    <div className="stage-text">
                        <h2 className="stage-title">{title}</h2>
                        <ol>
                            {items.map(([name, text], i) => (
                                <li key={name} data-on={still || i === at}>
                                    <h3>{still ? name : <button type="button" onClick={() => goTo(i)} aria-current={i === at ? 'step' : undefined}>{name}</button>}</h3>
                                    <div><p>{text}</p></div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="stage" data-step={at} aria-hidden="true">{children}</div>
                </div>
            </div>
        </section>
    )
}
