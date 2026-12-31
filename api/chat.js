import Anthropic from '@anthropic-ai/sdk'
import { contactFormTool, systemPrompt } from '../server/chat-prompt.js'

// Set CHAT_MODEL in Vercel to use another Claude model, for example a cheaper one.
const MODEL = process.env.CHAT_MODEL?.trim() || 'claude-opus-5-6'
const MAX_MESSAGES = 24
const MAX_LENGTH = 800
const PER_VISITOR = 25
const WINDOW = 10 * 60 * 1000

// Slows down one visitor sending too much. Each server copy keeps its own count,
// so the real cost limit is the spending limit in the Claude Console.
const visits = new Map()
function tooMany(visitor) {
  const now = Date.now()
  if (visits.size > 5000) visits.clear()
  const recent = (visits.get(visitor) || []).filter((time) => now - time < WINDOW)
  recent.push(now)
  visits.set(visitor, recent)
  return recent.length > PER_VISITOR
}

function sameSite(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host
  } catch {
    return false
  }
}

function readMessages(body) {
  const list = body?.messages
  if (!Array.isArray(list) || !list.length) return null
  const valid = list.every((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
  if (!valid || list.at(-1).role !== 'user' || list.at(-1).content.length > MAX_LENGTH) return null
  const recent = list.slice(-MAX_MESSAGES)
  while (recent[0].role !== 'user') recent.shift()
  return recent.map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
}

function readForm(message) {
  if (message.stop_reason !== 'tool_use') return null
  const input = message.content.find((block) => block.type === 'tool_use' && block.name === contactFormTool.name)?.input
  if (!input || typeof input.summary !== 'string') return null
  const known = contactFormTool.input_schema.properties.service.enum
  return { service: known.includes(input.service) ? input.service : 'other', summary: input.summary.slice(0, 1000) }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' })
  if (!sameSite(req)) return res.status(403).json({ error: 'origin' })
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Missing ANTHROPIC_API_KEY environment variable')
    return res.status(503).json({ error: 'offline' })
  }
  const messages = readMessages(req.body)
  if (!messages) return res.status(400).json({ error: 'message' })
  if (tooMany(req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown')) return res.status(429).json({ error: 'busy' })

  const haiku = MODEL.includes('haiku')
  const client = new Anthropic({ timeout: 45_000, maxRetries: 1 })
  // One line of JSON for each piece of the reply.
  const send = (data) => res.write(`${JSON.stringify(data)}\n`)

  try {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: 2000, // a chat reply is short; this also caps the cost of one message
      output_config: { effort: 'low' },
      cache_control: { type: 'ephemeral' },
      system: systemPrompt,
      tools: [{ ...contactFormTool, eager_input_streaming: true }],
      messages,
      // If a safety check wrongly stops a reply, another model answers. Not offered for Haiku.
      ...(haiku ? {} : { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }),
    })
    res.on('close', () => { if (!res.writableEnded) stream.abort() })

    let started = false
    const start = () => {
      if (started) return
      started = true
      res.writeHead(200, { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store, no-transform' })
    }
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        start()
        send({ text: event.delta.text })
      }
    }
    const message = await stream.finalMessage()
    console.log('Chat:', message.model, message.stop_reason, JSON.stringify({
      in: message.usage.input_tokens, cached: message.usage.cache_read_input_tokens, out: message.usage.output_tokens,
    }))
    start()
    const form = readForm(message)
    if (form) send({ form })
    else if (message.stop_reason === 'refusal') send({ error: 'refused' })
    return res.end()
  } catch (error) {
    if (error instanceof Anthropic.APIUserAbortError) return res.end()
    if (error instanceof Anthropic.AuthenticationError) console.error('Chat: the ANTHROPIC_API_KEY is wrong or was deleted')
    else if (error instanceof Anthropic.RateLimitError) console.error('Chat: rate limit or spending limit reached')
    else if (error instanceof Anthropic.APIError) console.error('Chat API error:', error.status, error.message)
    else console.error('Chat error:', error)
    if (res.headersSent) {
      send({ error: 'failed' })
      return res.end()
    }
    return res.status(502).json({ error: 'failed' })
  }
}
