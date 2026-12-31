import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BriefCard from '../components/pages/BriefCard'
import Footer from '../components/layout/Footer'
import SeoMeta from '../components/ui/SeoMeta'
import { trackLeadConversion } from '../lib/analytics'
import { EMAIL, PHONE, PHONE_LABEL, whatsApp } from '../data/site'

function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState('idle')
    const [errorMessage, setErrorMessage] = useState('')
    const [whatsAppText, setWhatsAppText] = useState('')
    const [typed, setTyped] = useState({})
    const [searchParams] = useSearchParams()
    const [selectedService, setSelectedService] = useState(() => searchParams.get('service') || '')

    const handleSubmit = async (event) => {
        event.preventDefault()
        setIsSubmitting(true)
        setStatus('idle')
        setErrorMessage('')

        const form = event.currentTarget
        const formData = new FormData(form)

        const name = String(formData.get('name') || '').trim()
        const email = String(formData.get('email') || '').trim()
        const phone = String(formData.get('phone') || '').trim()
        const companyWebsite = String(formData.get('company_website') || '')
        const preferredDate = String(formData.get('Preferred Call Date') || '').trim()
        const timeSlot = String(formData.get('Preferred Time Slot') || '').trim()
        const service = String(formData.get('service') || '').trim()
        const message = String(formData.get('message') || '').trim()
        const customRequirement = String(formData.get('custom_service_requirement') || '').trim()

        const serviceLabelMap = {
            'web-dev': 'Web Development',
            'app-dev': 'App Development',
            'design': 'UI/UX Design',
            'marketing': 'Marketing',
            'other': 'Other (Custom Requirement)'
        }

        const serviceLabel = serviceLabelMap[service] || service
        const submittedAt = new Date().toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time'
        const sourceUrl = window.location.href

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    companyWebsite,
                    service: serviceLabel,
                    preferredDate,
                    timeSlot,
                    message,
                    customRequirement: service === 'other' ? customRequirement : '',
                    submittedAt,
                    timezone,
                    sourceUrl
                })
            })

            let result = {}
            try {
                result = await response.json()
            } catch {
                result = {}
            }

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Something went wrong while sending your message.')
            }

            trackLeadConversion({
                pagePath: window.location.pathname,
                service,
                preferredDate,
                timeSlot
            })

            form.reset()
            setTyped({ name, message })
            setStatus('success')
        } catch (error) {
            setWhatsAppText(`Hi Kripon Digital! I'm ${name}. I need: ${serviceLabel}. ${message}`)
            setStatus('error')
            setErrorMessage(error.message || 'Failed to send. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <>
            <SeoMeta path="/contact" />
            <div className="contact-page" data-service={selectedService || undefined}>
            <div className="wrap page-top contact">
                <div className="contact-intro">
                    <h1 className="display">Tell us what you need</h1>
                    <p className="lead">The quickest way is WhatsApp. Or fill in the form and we will reply within 24 hours.</p>
                    <div className="contact-ways">
                        <a className="button" href={whatsApp()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
                        <a href={`tel:${PHONE}`}>{PHONE_LABEL}</a>
                        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </div>
                    <BriefCard values={{ ...typed, service: selectedService }} sent={status === 'success'} />
                </div>

                {status === 'success' ? (
                    <div className="form-done" role="status">
                        <h2 className="heading">Message sent</h2>
                        <p className="lead">Thank you. We will reply within 24 hours.</p>
                        <button type="button" className="button button-line" onClick={() => { setTyped({}); setSelectedService(''); setStatus('idle') }}>Send another message</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} onInput={({ target }) => ['name', 'message'].includes(target.name) && setTyped((now) => ({ ...now, [target.name]: target.value }))}>
                        <div className="field">
                            <label htmlFor="name">Your name</label>
                            <input id="name" name="name" type="text" autoComplete="name" required />
                        </div>
                        <div className="field">
                            <label htmlFor="email">Email</label>
                            <input id="email" name="email" type="email" autoComplete="email" required />
                        </div>
                        <div className="field">
                            <label htmlFor="phone">Phone or WhatsApp (optional)</label>
                            <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={25} />
                        </div>
                        <div className="field">
                            <label htmlFor="service">What do you need?</label>
                            <select id="service" name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required>
                                <option value="" disabled>Choose one</option>
                                <option value="web-dev">Website or online store</option>
                                <option value="app-dev">Mobile app</option>
                                <option value="design">UI/UX design</option>
                                <option value="marketing">Marketing</option>
                                <option value="other">Something else</option>
                            </select>
                        </div>
                        {selectedService === 'other' && (
                            <div className="field field-wide">
                                <label htmlFor="customService">What is it?</label>
                                <input id="customService" name="custom_service_requirement" type="text" required />
                            </div>
                        )}
                        <div className="field field-wide">
                            <label htmlFor="message">About your business and project</label>
                            <textarea id="message" name="message" rows={5} minLength={10} required aria-describedby="message-help" />
                            <p id="message-help">A line or two is enough.</p>
                        </div>
                        <div className="field">
                            <label htmlFor="preferredDate">Best day to call (optional)</label>
                            <input id="preferredDate" name="Preferred Call Date" type="date" min={new Date().toISOString().split('T')[0]} />
                        </div>
                        <div className="field">
                            <label htmlFor="timeSlot">Best time (optional)</label>
                            <select id="timeSlot" name="Preferred Time Slot" defaultValue="">
                                <option value="">Any time</option>
                                <option value="09:00-11:00">9 am to 11 am</option>
                                <option value="11:00-13:00">11 am to 1 pm</option>
                                <option value="13:00-15:00">1 pm to 3 pm</option>
                                <option value="15:00-17:00">3 pm to 5 pm</option>
                                <option value="17:00-19:00">5 pm to 7 pm</option>
                            </select>
                        </div>
                        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />

                        {status === 'error' && (
                            <div className="form-error" role="alert">
                                <p>{errorMessage}</p>
                                <a className="button" href={whatsApp(whatsAppText)} target="_blank" rel="noopener noreferrer">Send it on WhatsApp instead</a>
                            </div>
                        )}
                        <button type="submit" className="button field-wide" disabled={isSubmitting}>{isSubmitting ? 'Sending' : 'Send message'}</button>
                    </form>
                )}
            </div>
            </div>
            <Footer invite={false} />
        </>
    )
}

export default ContactPage
