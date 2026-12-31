import { useCallback, useRef, useState } from 'react'
import { prefersStill, useProgress } from '../ui/useProgress'

// An example idea: a tutor booking app. true = needed to test it with real people.
const features = [
    ['Find a tutor', true], ['Video classes'], ['Reward points'], ['Book a class', true], ['Group chat'], ['Dark mode'], ['Pay online', true],
    ['Refer a friend'], ['Badges'], ['Class reminders', true], ['Tutor ranking'], ['Study notes'], ['Parent accounts'],
]
const cuts = features.filter(([, keep]) => !keep).length
const order = features.map(([, keep], i) => (keep ? -1 : features.slice(0, i).filter(([, k]) => !k).length))

export default function CutDown() {
    const section = useRef(null)
    const [still] = useState(prefersStill)
    const [cut, setCut] = useState(0)
    const onChange = useCallback((p) => setCut(Math.min(cuts, Math.floor(Math.max(0, p - 0.08) * 1.28 * cuts))), [])
    useProgress(section, onChange)
    const gone = still ? cuts : cut
    const done = gone === cuts

    return (
        <section ref={section} className="cutdown" data-still={still || undefined} data-done={done}>
            <div className="cutdown-pin">
                <div className="wrap">
                    <div className="cutdown-top">
                        <h2 className="heading">{done ? 'Now it is small enough to launch' : 'Every idea starts too big'}</h2>
                        <p aria-hidden="true"><b>{features.length - gone}</b> features</p>
                    </div>
                    <ul>
                        {features.map(([name, keep], i) => <li key={name} data-cut={!keep && order[i] < gone} data-keep={Boolean(keep)}>{name}</li>)}
                    </ul>
                    <p className="lead">Example: a tutor booking app. Four features are enough to learn if people want it. The rest can wait until they do.</p>
                </div>
            </div>
        </section>
    )
}
