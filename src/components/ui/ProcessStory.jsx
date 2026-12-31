import { useState } from 'react'
import { steps } from '../../data/site'
import BlockStory from './BlockStory'
import { canAnimate } from './canAnimate'
import Process from './Process'

const looks = [
    { bg: '#ebe4fa', ink: '#2a0f63' },
    { bg: '#1c3aa8', ink: '#ffffff' },
    { bg: '#ffd08a', ink: '#40230a' },
    { bg: '#9fdcff', ink: '#0d2c48' },
]

// One bakery, followed from the first message to its first order.
export default function ProcessStory() {
    const [animated, setAnimated] = useState(canAnimate)
    if (!animated) return <Process />
    const items = steps.map((step, i) => ({
        key: step.name,
        tab: `${i + 1}. ${step.name}`,
        ...looks[i],
        content: () => (
            <>
                {i === 0 && <h2 className="heading">From first call to live website</h2>}
                <h3 className="display">{i + 1}. {step.name}</h3>
                <p className="lead">{step.text}</p>
            </>
        ),
    }))
    return (
        <BlockStory set="process" label="How a project goes" items={items} onFail={() => setAnimated(false)}>
            {(active) => (
                <div className="story-orders" data-on={active === 3} aria-hidden="true">
                    <p>New order: 1 chocolate cake</p>
                    <p>New order: 2 boxes of cupcakes</p>
                </div>
            )}
        </BlockStory>
    )
}
