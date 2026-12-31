import { useLocation } from 'react-router-dom'
import { whatsApp } from '../../data/site'

export default function WhatsAppButton() {
    // The contact page already has its own WhatsApp button, and this one would cover the form.
    if (useLocation().pathname === '/contact') return null

    return (
        <a className="whatsapp" href={whatsApp()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Kripon Digital on WhatsApp">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.82 14.12c-.24.68-1.42 1.34-1.96 1.38-.52.04-1 .24-3.37-.7-2.86-1.14-4.68-4.06-4.82-4.25-.14-.19-1.14-1.52-1.14-2.9 0-1.38.72-2.06.98-2.34s.56-.36.76-.36c.2 0 .38 0 .54.01.18.01.42-.07.66.5.24.58.82 2 .9 2.14.06.14.1.32.02.5-.1.2-.14.32-.28.48-.14.18-.3.38-.42.52-.14.14-.28.3-.12.58.16.28.72 1.18 1.54 1.92 1.06.94 1.96 1.24 2.24 1.38.28.14.44.12.6-.06.16-.2.7-.82.9-1.1.18-.28.38-.24.64-.14.26.08 1.66.78 1.94.92.28.14.46.22.54.34.06.12.06.68-.18 1.36z" />
            </svg>
        </a>
    )
}
