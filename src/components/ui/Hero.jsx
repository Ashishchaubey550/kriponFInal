import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import logoSrc from '../../assets/logo.webp'
import { featuredProjects } from '../../data/projects'
import { whatsApp } from '../../data/site'
import Showcase from './Showcase'

const STAGES = featuredProjects.length * 2 // one shape and one website for each client
const violet = { bg: '#5a22c0', ink: '#ffffff' }

function canAnimate() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
        return Boolean(document.createElement('canvas').getContext('webgl2'))
    } catch {
        return false
    }
}

export default function Hero() {
    const [animated, setAnimated] = useState(canAnimate)
    return animated ? <Stage onFail={() => setAnimated(false)} /> : <Showcase />
}

function Stage({ onFail }) {
    const section = useRef(null)
    const canvas = useRef(null)
    const [stage, setStage] = useState(0)
    const [ready, setReady] = useState(false)
    const active = stage === 0 ? null : featuredProjects[Math.floor((stage - 1) / 2)]
    const { bg, ink } = active || violet

    useEffect(() => {
        let scene
        let gone = false
        const root = document.documentElement
        const progress = () => {
            const box = section.current.getBoundingClientRect()
            return Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)))
        }
        const onScroll = () => {
            const value = progress()
            scene?.setProgress(value)
            setStage(Math.min(STAGES, Math.round(value * STAGES)))
            // The menu stays while the scene is pinned, then leaves with it.
            root.dataset.hero = value < 1 ? 'pinned' : 'done'
            root.style.setProperty('--hero-end', `${section.current.offsetHeight - innerHeight}px`)
        }
        const visible = new IntersectionObserver(([entry]) => scene?.setRunning(entry.isIntersecting))
        onScroll()
        addEventListener('scroll', onScroll, { passive: true })
        addEventListener('resize', onScroll)
        import('../../stage/scene')
            .then(({ createStage }) => createStage(canvas.current, { logoSrc, screens: featuredProjects, onReady: () => !gone && setReady(true) }))
            .then((made) => {
                if (gone) return made.destroy()
                scene = made
                scene.setProgress(progress())
                visible.observe(section.current)
                return undefined
            })
            .catch(() => !gone && onFail())
        return () => {
            gone = true
            removeEventListener('scroll', onScroll)
            removeEventListener('resize', onScroll)
            visible.disconnect()
            scene?.destroy()
            delete root.dataset.hero
            root.style.removeProperty('--hero-end')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        const { style } = document.documentElement
        style.setProperty('--header-ink', ink)
        style.setProperty('--header-bg', bg)
        return () => {
            style.removeProperty('--header-ink')
            style.removeProperty('--header-bg')
        }
    }, [bg, ink])

    const goTo = (index) => {
        const { offsetTop, offsetHeight } = section.current
        scrollTo({ top: offsetTop + ((offsetHeight - innerHeight) * index) / STAGES, behavior: 'smooth' })
    }

    return (
        <section ref={section} className="hero" style={{ '--bg': bg, '--ink': ink, '--stages': STAGES }}>
            <div className="hero-pin">
                <canvas ref={canvas} className={ready ? 'is-ready' : ''} aria-hidden="true" />
                <div className="wrap hero-text">
                    <div className="hero-panel" data-on={stage === 0} inert={stage !== 0}>
                        <h1 className="display">Your website should look like your business.</h1>
                        <p className="lead">We design and build websites, online stores and apps for businesses in India, Nepal and Bhutan.</p>
                        <div className="actions">
                            <a className="button" href={whatsApp()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                            <button type="button" className="button button-line" onClick={() => goTo(2)}>Show me</button>
                        </div>
                    </div>
                    {featuredProjects.map((project, i) => (
                        <div key={project.id} className="hero-panels">
                            <div className="hero-panel" data-on={stage === i * 2 + 1} inert={stage !== i * 2 + 1}>
                                <p className="display">{project.need}</p>
                            </div>
                            <div className="hero-panel" data-on={stage === i * 2 + 2} inert={stage !== i * 2 + 2}>
                                <h2 className="display">{project.title}</h2>
                                <p className="lead">{project.text}</p>
                                <div className="actions">
                                    <a className="button" href={project.link} target="_blank" rel="noopener noreferrer">Open the website</a>
                                    {i === featuredProjects.length - 1 && <Link className="button button-line" to="/projects">See all our work</Link>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <nav className="wrap hero-nav" aria-label="Show a business">
                    {featuredProjects.map((project, i) => (
                        <button key={project.id} type="button" aria-current={active === project ? 'true' : undefined} onClick={() => goTo(i * 2 + 1)}>{project.tab}</button>
                    ))}
                </nav>
            </div>
        </section>
    )
}
