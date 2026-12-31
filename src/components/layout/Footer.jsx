import { Link } from 'react-router-dom'
import StretchText from '../ui/StretchText'
import Logo from '../ui/Logo'
import { EMAIL, PHONE, PHONE_LABEL, whatsApp } from '../../data/site'

const pages = [
    ['Work', '/projects'],
    ['Services', '/services'],
    ['Website development', '/services/website-development'],
    ['App development', '/services/app-development'],
    ['For startups', '/for-startups'],
    ['About', '/about'],
    ['Blog', '/blog'],
    ['Contact', '/contact'],
]

const social = [
    ['Instagram', 'https://www.instagram.com/kripon_digital/'],
    ['LinkedIn', 'https://www.linkedin.com/company/kripon-digital'],
    ['Facebook', 'https://www.facebook.com/kripondigital'],
    ['X', 'https://x.com/kripondigital'],
]

export default function Footer({ invite = true }) {
    return (
        <footer className="site-footer">
            <div className="wrap">
                {invite && (
                    <div className="invite">
                        <StretchText lines={['Tell us about', 'your business']} />
                        <div>
                            <p>Send a line or two about what you do. We reply within 24 hours with ideas and a price.</p>
                            <div className="actions">
                                <a className="button" href={whatsApp()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                                <Link className="button button-line" to="/contact">Send a message</Link>
                            </div>
                        </div>
                    </div>
                )}
                <div className="footer-grid">
                    <div>
                        <Logo />
                        <p>Websites, online stores and apps for businesses in India, Nepal and Bhutan.</p>
                    </div>
                    <nav aria-label="Pages" className="footer-pages">
                        {pages.map(([name, to]) => <Link key={to} to={to}>{name}</Link>)}
                    </nav>
                    <div className="footer-links">
                        <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                        {social.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
                    </div>
                </div>
                <p className="copyright">Copyright {new Date().getFullYear()} Kripon Digital</p>
            </div>
        </footer>
    )
}
