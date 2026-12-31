import { useEffect, useEffectEvent, useRef, useState } from 'react'

// A canvas of 3D blocks. It loads shortly before it is needed and only draws while on screen.
export default function BlockCanvas({ set, center, onStage, onFail }) {
    const canvas = useRef(null)
    const [ready, setReady] = useState(false)
    const give = useEffectEvent((stage) => onStage?.(stage))
    const fail = useEffectEvent(() => onFail())

    useEffect(() => {
        let stage
        let gone = false
        let asked = false
        const area = canvas.current.parentElement
        const visible = new IntersectionObserver(([entry]) => stage?.setRunning(entry.isIntersecting), { rootMargin: '5%' })
        const close = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting || asked) return
            asked = true
            close.disconnect()
            import('../../stage/scene')
                .then(({ createStage }) => createStage(canvas.current, { set, center, onReady: () => !gone && setReady(true) }))
                .then((made) => {
                    if (gone) return made.destroy()
                    stage = made
                    give(made)
                    visible.observe(area)
                    return undefined
                })
                .catch(() => !gone && fail())
        }, { rootMargin: '120%' })
        close.observe(area)
        return () => {
            gone = true
            close.disconnect()
            visible.disconnect()
            stage?.destroy()
        }
    }, [set, center])

    return <canvas ref={canvas} className={ready ? 'is-ready' : ''} aria-hidden="true" />
}
