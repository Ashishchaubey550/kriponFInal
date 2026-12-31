import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { trackLeadConversion } from '../../lib/analytics'
import { whatsApp } from '../../data/site'
import { chat, needs } from './answers'
import Buddy from './Buddy'

const STORE = 'kripon-chat'

// The conversation is a list of steps: a topic id, 'start', or { need, sent }.
function saved() {
    try {
        const { lang, steps } = JSON.parse(sessionStorage.getItem(STORE))
        return { lang: chat[lang] ? lang : 'en', steps: Array.isArray(steps) ? steps : [] }
    } catch {
        return { lang: 'en', steps: [] }
    }
}

export default function Chat() {
    const [open, setOpen] = useState(false)
    const [small, setSmall] = useState(false)
    const [{ lang, steps }, setTalk] = useState(saved)
    const launcher = useRef(null)
    const wasOpen = useRef(false)
    const list = useRef(null)
    const t = chat[lang]

    useEffect(() => {
        try {
            sessionStorage.setItem(STORE, JSON.stringify({ lang, steps }))
        } catch { /* private windows may block storage */ }
    }, [lang, steps])

    useEffect(() => {
        const box = list.current
        const last = box && [...box.querySelectorAll('.chat-turn')].at(-1)
        if (last) box.scrollTo({ top: last.offsetTop - box.offsetTop - 12 })
    }, [steps, open])

    useEffect(() => {
        document.documentElement.toggleAttribute('data-chat', open)
        if (open) list.current.focus({ preventScroll: true })
        else if (wasOpen.current) launcher.current.focus()
        wasOpen.current = open
    }, [open])

    // The label steps aside once people start reading the page.
    useEffect(() => {
        const update = () => setSmall(scrollY > 200)
        update()
        addEventListener('scroll', update, { passive: true })
        return () => removeEventListener('scroll', update)
    }, [])

    const close = () => setOpen(false)
    const add = (step) => {
        setTalk({ lang, steps: [...steps, step] })
        // The tapped button is replaced by the answer, so keep the keyboard in the chat.
        list.current.focus({ preventScroll: true })
    }

    if (!open) {
        return (
            <button ref={launcher} type="button" className="chat-launcher" data-small={small} aria-label="Quick answers" onClick={() => setOpen(true)}>
                <Buddy /><span>Quick answers</span>
            </button>
        )
    }

    const left = t.topics.filter((topic) => !steps.includes(topic.id))
    const last = steps.at(-1)
    const filling = last?.need !== undefined && !last.sent

    return (
        <section className="chat" role="dialog" aria-label={t.title} lang={lang} onKeyDown={(event) => event.key === 'Escape' && close()}>
            <header>
                <Buddy />
                <h2>{t.title}</h2>
                <button type="button" lang={lang === 'en' ? 'hi' : 'en'} onClick={() => setTalk({ lang: lang === 'en' ? 'hi' : 'en', steps })}>{t.other}</button>
                <button type="button" onClick={close}>{t.close}</button>
            </header>
            <div className="chat-list" ref={list} role="log" tabIndex={0} aria-label={t.title}>
                <p className="chat-item">{t.hello}</p>
                {steps.map((step, i) => (
                    <div key={i} className="chat-turn">
                        <Turn t={t} step={step} onSent={() => setTalk({ lang, steps: steps.map((other, j) => (j === i ? { ...other, sent: true } : other)) })} onLeave={close} />
                    </div>
                ))}
                {!filling && (
                    <div className="chat-choices">
                        {last !== 'start' && <button type="button" className="chat-main" onClick={() => add('start')}>{t.start}</button>}
                        {last === 'start'
                            ? t.needs.map((name, need) => <button key={name} type="button" onClick={() => add({ need })}>{name}</button>)
                            : left.map((topic) => <button key={topic.id} type="button" onClick={() => add(topic.id)}>{topic.q}</button>)}
                    </div>
                )}
                {steps.length > 0 && <button type="button" className="chat-restart" onClick={() => { setTalk({ lang, steps: [] }); list.current.focus() }}>{t.restart}</button>}
            </div>
            <p className="chat-note">{t.note} <a href={whatsApp()} target="_blank" rel="noopener noreferrer">{t.whatsApp}</a></p>
        </section>
    )
}

function Turn({ t, step, onSent, onLeave }) {
    if (step === 'start') return <><p className="chat-item" data-from="visitor">{t.start}</p><p className="chat-item">{t.whatNeed}</p></>
    if (step?.need !== undefined) {
        return (
            <>
                <p className="chat-item" data-from="visitor">{t.needs[step.need]}</p>
                {step.sent ? <p className="chat-item chat-sent" role="status">{t.sent}</p> : <><p className="chat-item">{t.form}</p><LeadForm t={t} need={needs[step.need]} onSent={onSent} /></>}
            </>
        )
    }
    const topic = t.topics.find((other) => other.id === step)
    if (!topic) return null
    return (
        <>
            <p className="chat-item" data-from="visitor">{topic.q}</p>
            <div className="chat-item">
                <p>{topic.a}</p>
                {topic.sites && <ul>{topic.sites.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ul>}
                {topic.to && <p><Link to={topic.to} onClick={onLeave}>{topic.link}</Link></p>}
            </div>
        </>
    )
}

function LeadForm({ t, need, onSent }) {
    const [sending, setSending] = useState(false)
    const [problem, setProblem] = useState('')

    const submit = async (event) => {
        event.preventDefault()
        const data = Object.fromEntries(new FormData(event.currentTarget))
        if (!data.phone.trim() && !data.email.trim()) return setProblem('noContact')
        setProblem('')
        setSending(true)
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...data,
                    service: need,
                    submittedAt: new Date().toLocaleString('en-IN'),
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    sourceUrl: `${location.href} (website chat)`,
                }),
            })
            if (!response.ok) throw new Error()
            trackLeadConversion({ pagePath: `${location.pathname} (chat)`, service: need })
            return onSent()
        } catch {
            setSending(false)
            return setProblem('notSent')
        }
    }

    return (
        <form className="chat-lead" onSubmit={submit}>
            <label>{t.name}<input name="name" autoComplete="name" required /></label>
            <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={25} /></label>
            <label>{t.email}<input name="email" type="email" autoComplete="email" /></label>
            <label>{t.message}<textarea name="message" rows={3} required /></label>
            <input className="trap" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {problem && <p role="alert">{t[problem]}</p>}
            <button type="submit" className="button" disabled={sending}>{sending ? t.sending : t.send}</button>
        </form>
    )
}
