import { budgetRanges, contactEmail, contactLimits, projectTypes } from '@/lib/contact-form'

const maxBytes = 36_000
const windowMs = 10 * 60 * 1000
const attempts = new Map<string, { count: number; until: number }>()

function errorResponse(error: string, status: number, headers?: HeadersInit) {
  return Response.json({ ok: false, error }, { status, headers })
}

async function readSubmission(request: Request): Promise<Record<string, unknown> | null> {
  const reader = request.body?.getReader()
  if (!reader) return null
  const decoder = new TextDecoder()
  let raw = ''
  let size = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > maxBytes) {
        await reader.cancel()
        return null
      }
      raw += decoder.decode(value, { stream: true })
    }
    const data: unknown = JSON.parse(raw + decoder.decode())
    return data && typeof data === 'object' && !Array.isArray(data) ? data as Record<string, unknown> : null
  } catch {
    return null
  } finally {
    reader.releaseLock()
  }
}

function allowAttempt(request: Request) {
  const key = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim().slice(0, 80) || 'unknown'
  const now = Date.now()
  const current = attempts.get(key)
  if (current && current.until > now) {
    if (current.count >= 6) return false
    current.count++
    return true
  }
  if (attempts.size >= 1024) {
    for (const [ip, attempt] of attempts) if (attempt.until <= now) attempts.delete(ip)
    if (attempts.size >= 1024) return false
  }
  attempts.set(key, { count: 1, until: now + windowMs })
  return true
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return errorResponse('Please submit from the contact page.', 403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return errorResponse('Please submit from the contact page.', 415)
  }
  if (Number(request.headers.get('content-length')) > maxBytes) return errorResponse('Your message is too long.', 413)
  const data = await readSubmission(request)
  if (!data) return errorResponse('Please check the form and try again.', 400)
  const field = (key: string) => typeof data[key] === 'string' ? data[key].trim() : ''
  const name = field('name')
  const email = field('email')
  const message = field('message')
  const type = field('project-type')
  const budget = field('budget')
  if (field('website')) return errorResponse('Please submit from the contact page.', 400)
  if (
    !name || name.length > contactLimits.name || /[\r\n]/.test(name) ||
    email.length > contactLimits.email || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    !message || message.length > contactLimits.message ||
    !projectTypes.includes(type) || !budgetRanges.includes(budget)
  ) return errorResponse('Enter a valid name, email, and message, and select a project type and budget.', 400)

  if (!allowAttempt(request)) {
    return errorResponse('Too many attempts. Please wait a few minutes or email Hammad directly.', 429, { 'Retry-After': '600' })
  }
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()
  const failureMessage = 'The message could not be sent right now. Please try again later or email Hammad directly.'
  if (!apiKey || !from) return errorResponse(failureMessage, 503)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(12_000),
      redirect: 'error',
      body: JSON.stringify({
        from,
        to: [contactEmail],
        reply_to: email,
        subject: `Portfolio project brief — ${type}`,
        text: `Name: ${name}\nEmail: ${email}\nProject type: ${type}\nBudget: ${budget}\n\nMessage:\n${message}`,
      }),
    })
    if (!response.ok) {
      console.warn('Contact email provider returned status', response.status)
      return errorResponse(failureMessage, 502)
    }
    const receipt: unknown = await response.json()
    if (!receipt || typeof receipt !== 'object' || !('id' in receipt) || typeof receipt.id !== 'string' || !receipt.id) {
      return errorResponse(failureMessage, 502)
    }
    return Response.json({ ok: true })
  } catch {
    return errorResponse('Could not confirm that your message was sent. Please try again or email Hammad directly.', 502)
  }
}
