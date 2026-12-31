import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../ui/Logo'

const links = [
    ['Work', '/projects'],
    ['Services', '/services'],
    ['About', '/about'],
    ['Blog', '/blog'],
]

export default function Header() {
    const { pathname } = useLocation()
    const [openOn, setOpenOn] = useState(null)
    const open = openOn === pathname

    useEffect(() => {
        if (!open) return undefined
        const onKey = (event) => event.key === 'Escape' && setOpenOn(null)
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [open])

    return (
        <header className={`site-header ${open ? 'is-open' : ''}`}>
            <div className="wrap site-header-row">
                <Link to="/" aria-label="Kripon Digital, home"><Logo /></Link>
                <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenOn(open ? null : pathname)}>
                    {open ? 'Close' : 'Menu'}
                </button>
                <nav id="site-nav" aria-label="Main">
                    {links.map(([name, to]) => <NavLink key={to} to={to} onClick={() => setOpenOn(null)}>{name}</NavLink>)}
                    <Link to="/contact" className="nav-contact" onClick={() => setOpenOn(null)}>Contact us</Link>
                </nav>
            </div>
        </header>
    )
}
