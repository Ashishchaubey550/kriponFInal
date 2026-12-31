import { useEffect } from 'react'

// The menu sits on top of the page's first section, so it takes that section's text colour.
export function useHeaderInk(ink) {
    useEffect(() => {
        const { style } = document.documentElement
        style.setProperty('--header-ink', ink)
        return () => style.removeProperty('--header-ink')
    }, [ink])
}
