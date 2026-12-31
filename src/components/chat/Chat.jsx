import { useEffect, useRef, useState } from 'react'
import { trackLeadConversion } from '../../lib/analytics'
import { whatsApp } from '../../data/site'
import Buddy from './Buddy'

const HELLO = 'Hi! I’m the AI assistant at Kripon Digital. Ask me about websites, prices or our work, in English or Hindi.'
const STARTERS = ['How much does a website cost?', 'I need an online store', 'मुझे वेबसाइट चाहिए']
const PROBLEMS = {
    busy: 'That was a lot of messages. Wait a few minutes, or write to us on WhatsApp.',
    refused: 'I can’t help with that one. For anything about your project, write to us on WhatsApp.',
    failed: 'I can’t answer right now. Write to us on WhatsApp and Ashish will reply.',
}
const SERVICES = { 'web-dev': 'Web Development', 'app-dev': 'App Development', design: 'UI/UX Design', marketing: 'Marketing', other: 'Other' }
const STORE = 'kripon-chat'

function saved() {
    try {
        return JSON.parse(sessionStorage.getItem(STORE)) || []
    } catch {
        return []
    }
}

// What the assistant sees of the conversation: words only.
const history = (items) => items.filter((item) => !item.problem).map((item) => ({
    role: item.from === 'visitor' ? 'user' : 'assistant',
    content: [item.text, item.form && (item.form.sent ? '[The visitor sent the contact form.]' : '[Contact form shown.]')].filter(Boolean).join('\n') || '...',
}))

const withLinks = (text) => text.split(/(https?:\/\/[^\s)]+[^\s).,!?।])/).map((part, i) => (i % 2 ? <a key={i} href={part} target="_blank" rel="noopener noreferrer">{part.replace(/^https?:\/\/(www\.)?/, '')}</a> : part))

export default function Chat() {
    const [open, setOpen] = useState(false)
    const [items, setItems] = useState(saved)
    const [busy, setBusy] = useState(false)
    const [draft, setDraft] = useState('')
    const input = useRef(null)
    const launcher = useRef(null)
    const wasOpen = useRef(false)
    const list = useRef(null)
    const request = useRef(null)

    useEffect(() => {
        try {
            sessionStorage.setItem(STORE, JSON.stringify(items))
        } catch { /* private windows may block storage */ }
        const box = list.current
        if (!box) return
        // A new form is read from its top; everything else from the newest line.
        const form = items.at(-1)?.form
        const turn = box.querySelector('.chat-turn:last-of-type')
        box.scrollTo({ top: form && !form.sent ? turn.offsetTop - box.offsetTop - 12 : box.scrollHeight })
    }, [items, open])

    useEffect(() => {
        document.documentElement.toggleAttribute('data-chat', open)
        if (!open && wasOpen.current) launcher.current.focus()
        wasOpen.current = open
        if (open && matchMedia('(hover: hover)').matches) input.current.focus()
    }, [open])

    useEffect(() => () => request.current?.abort(), [])

    const close = () => setOpen(false)

    const ask = async (text) => {
        const question = text.trim()
        if (!question || busy) return
        const before = [...items, { from: 'visitor', text: question }]
        setDraft('')
        setItems([...before, { from: 'assistant', text: '' }])
        setBusy(true)
        const reply = { from: 'assistant', text: '' }
        const show = () => setItems([...before, { ...reply }])
        try {
            request.current = new AbortController()
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: history(before) }),
                signal: request.current.signal,
            })
            if (!response.ok) throw new Error(response.status === 429 ? 'busy' : 'failed')
            const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
            let rest = ''
            for (;;) {
                const { done, value } = await reader.read()
                if (done) break
                const lines = (rest + value).split('\n')
                rest = lines.pop()
                for (const line of lines) {
                    const part = JSON.parse(line)
                    if (part.error) throw new Error(part.error)
                    if (part.text) reply.text += part.text
                    if (part.form) reply.form = part.form
                }
                show()
            }
            if (!reply.text && !reply.form) throw new Error('failed')
        } catch (error) {
            if (error.name === 'AbortError') return
            const problem = { from: 'assistant', problem: true, text: PROBLEMS[error.message] || PROBLEMS.failed }
            setItems([...before, ...(reply.text ? [reply] : []), problem])
        } finally {
            setBusy(false)
        }
    }

    const startAgain = () => {
        request.current?.abort()
        setBusy(false)
        setItems([])
    }

    const markSent = (index) => setItems((all) => all.map((item, i) => (i === index ? { ...item, form: { ...item.form, sent: true } } : item)))

    if (!open) {
        return (
            <button ref={launcher} type="button" className="chat-launcher" aria-label="Ask our AI assistant" onClick={() => setOpen(true)}>
                <Buddy /><span>Ask AI</span>
            </button>
        )
    }

    const waiting = busy && !items.at(-1)?.text
    return (
        <section className="chat" role="dialog" aria-label="AI assistant" onKeyDown={(event) => event.key === 'Escape' && close()}>
            <header>
                <Buddy talking={busy} />
                <h2>AI assistant</h2>
                {items.length > 0 && <button type="button" onClick={startAgain}>Start again</button>}
                <button type="button" onClick={close}>Close</button>
            </header>
            <div className="chat-list" ref={list} role="log" aria-live="polite" aria-busy={busy} tabIndex={0}>
                <p className="chat-item">{HELLO}</p>
                {items.map((item, i) => (
                    <div key={i} className="chat-turn">
                        {item.text && <p className="chat-item" data-from={item.from}>{withLinks(item.text)}</p>}
                        {item.problem && <a className="button" href={whatsApp(items.findLast((other) => other.from === 'visitor')?.text)} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>}
                        {item.form && <LeadForm form={item.form} onSent={() => markSent(i)} />}
                    </div>
                ))}
                {waiting && <p className="chat-item chat-wait"><i /><i /><i /><span className="sr-only">Writing a reply</span></p>}
                {items.length === 0 && <div className="chat-starters">{STARTERS.map((text) => <button key={text} type="button" onClick={() => ask(text)}>{text}</button>)}</div>}
            </div>
            <form className="chat-ask" onSubmit={(event) => { event.preventDefault(); ask(draft) }}>
                <label className="sr-only" htmlFor="chat-input">Your message</label>
                <input id="chat-input" ref={input} value={draft} maxLength={800} autoComplete="off" placeholder="Type your message" onChange={(event) => setDraft(event.target.value)} />
                <button type="submit" disabled={busy || !draft.trim()}>Send</button>
            </form>
            <p className="chat-note">AI can make mistakes. <a href={whatsApp()} target="_blank" rel="noopener noreferrer">Talk to Ashish on WhatsApp</a></p>
        </section>
    )
}

function LeadForm({ form, onSent }) {
    const [state, setState] = useState('idle')
    const [problem, setProblem] = useState('')
    if (form.sent) return <p className="chat-item chat-sent" role="status">Sent. Ashish will reply within 24 hours.</p>

    const submit = async (event) => {
        event.preventDefault()
        const data = Object.fromEntries(new FormData(event.currentTarget))
        if (!data.phone.trim() && !data.email.trim()) return setProblem('Add a phone number or an email, so Ashish can reply.')
        setProblem('')
        setState('sending')
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...data,
                    service: SERVICES[form.service],
                    submittedAt: new Date().toLocaleString('en-IN'),
                    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                    sourceUrl: `${location.href} (AI chat)`,
                }),
            })
            if (!response.ok) throw new Error()
            trackLeadConversion({ pagePath: `${location.pathname} (AI chat)`, service: form.service })
            return onSent()
        } catch {
            setState('idle')
            return setProblem('The form was not sent. Try again, or use WhatsApp below.')
        }
    }

    return (
        <form className="chat-lead" onSubmit={submit}>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" maxLength={25} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" /></label>
            <label>What you need<textarea name="message" rows={3} required defaultValue={form.summary} /></label>
            <input className="trap" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {problem && <p role="alert">{problem}</p>}
            <button type="submit" className="button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send to Ashish'}</button>
        </form>
    )
}
