import { useEffect } from 'react'

export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls back with 0 to 1 while a tall section with a pinned inside scrolls past.
export function useProgress(section, onChange) {
    useEffect(() => {
        const update = () => {
            const box = section.current.getBoundingClientRect()
            onChange(Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight))))
        }
        update()
        addEventListener('scroll', update, { passive: true })
        addEventListener('resize', update)
        return () => {
            removeEventListener('scroll', update)
            removeEventListener('resize', update)
        }
    }, [section, onChange])
}
