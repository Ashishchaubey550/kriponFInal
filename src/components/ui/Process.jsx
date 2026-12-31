import { useEffect, useRef, useState } from 'react'
import { steps } from '../../data/site'

// One website, followed from the first message to the day it goes live.
export default function Process() {
    const list = useRef(null)
    const [step, setStep] = useState(0)

    useEffect(() => {
        const update = () => {
            const middle = innerHeight * 0.55
            const passed = [...list.current.children].filter((item) => item.getBoundingClientRect().top < middle).length
            setStep(Math.max(0, passed - 1))
        }
        update()
        addEventListener('scroll', update, { passive: true })
        return () => removeEventListener('scroll', update)
    }, [])

    return (
        <section className="process">
            <div className="wrap">
                <h2 className="display">From first call to live website</h2>
                <div className="process-grid">
                    <div className="process-stage" data-step={step} aria-hidden="true">
                        <p className="talk talk-1">We run a bakery in Raipur. Can people order cakes online?</p>
                        <p className="talk talk-2">Yes. Here is the plan and the price.</p>
                        <div className="build">
                            <div className="build-bar"><i /><i /><i /><span>yourbakery.in</span></div>
                            <div className="build-page">
                                <b className="build-name">Fresh today</b>
                                <span className="build-text">Order by 6 pm, collect tomorrow.</span>
                                <span className="build-button">Order a cake</span>
                                <svg className="build-cake" viewBox="0 0 200 170">
                                    <path d="M100 8c9 12 9 20 0 24-9-4-9-12 0-24Z" />
                                    <path d="M95 34h10v28H95z" />
                                    <path d="M42 62h116a14 14 0 0 1 14 14v26H28V76a14 14 0 0 1 14-14Z" />
                                    <path d="M28 102h144v42H28z" />
                                    <path d="M8 146h184v12H8z" />
                                </svg>
                                <i className="build-card" /><i className="build-card" /><i className="build-card" />
                            </div>
                        </div>
                        <p className="order">New order: 1 chocolate cake</p>
                    </div>
                    <ol ref={list}>
                        {steps.map((item, i) => (
                            <li key={item.name} data-on={i === step}>
                                <h3 className="heading">{i + 1}. {item.name}</h3>
                                <p className="lead">{item.text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
