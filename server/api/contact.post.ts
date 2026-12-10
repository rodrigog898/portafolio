// POST /api/contact: validates the contact form and sends it to Rodrigo through Resend.
// The Resend key only lives on the server (NUXT_RESEND_API_KEY), never in the page.

const TOPICS = ['Sitio web', 'Aplicación web o móvil', 'IA y agentes', 'Datos y cloud', 'Oferta laboral', 'Otro'] as const
const LIMITS = { name: 80, email: 160, phone: 30, message: 4000 }

// Simple in-memory rate limit: 5 messages per IP every 15 minutes
const WINDOW_MS = 15 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear() // never grow without bound
  return recent.length > MAX_PER_WINDOW
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => null)
  if (!body || typeof body !== 'object') throw createError({ statusCode: 400, statusMessage: 'Solicitud inválida.' })

  // Honeypot: real people never fill the hidden "website" field. Pretend success to bots.
  if (clean(body.website, 200)) return { ok: true }

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const message = clean(body.message, LIMITS.message)
  const phone = clean(body.phone, LIMITS.phone)
  const topic = TOPICS.includes(body.topic as (typeof TOPICS)[number]) ? (body.topic as string) : 'Otro'

  if (name.length < 2) throw createError({ statusCode: 422, statusMessage: 'Escribe tu nombre.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw createError({ statusCode: 422, statusMessage: 'El correo no parece válido.' })
  if (phone && !/^\+?[\d\s().-]{7,}$/.test(phone)) throw createError({ statusCode: 422, statusMessage: 'El teléfono no parece válido.' })
  if (message.length < 10) throw createError({ statusCode: 422, statusMessage: 'Cuéntame un poco más (mínimo 10 caracteres).' })

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (rateLimited(ip)) throw createError({ statusCode: 429, statusMessage: 'Demasiados mensajes seguidos. Intenta de nuevo en unos minutos.' })

  const { resendApiKey, contactTo, contactFrom } = useRuntimeConfig(event)
  if (!resendApiKey || !contactTo) {
    console.error('[contact] Falta NUXT_RESEND_API_KEY o NUXT_CONTACT_TO')
    throw createError({ statusCode: 503, statusMessage: 'El formulario no está disponible ahora. Escríbeme por correo.' })
  }

  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;color:#111;line-height:1.6;max-width:560px">
      <p style="margin:0 0 4px;color:#86868f;font-size:12px;letter-spacing:.08em;text-transform:uppercase">Nuevo mensaje desde tu portafolio</p>
      <h2 style="margin:0 0 16px;font-weight:500">${escapeHtml(topic)}</h2>
      <p style="margin:0"><strong>${escapeHtml(name)}</strong> · <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>${phone ? ` · <a href="https://wa.me/${phone.replace(/\D/g, '')}">${escapeHtml(phone)}</a> (WhatsApp)` : ''}</p>
      <div style="margin-top:16px;padding:16px;border-radius:12px;background:#f7f6f3;white-space:pre-wrap">${escapeHtml(message)}</div>
      <p style="margin-top:16px;color:#86868f;font-size:13px">Responde este correo para contestarle directamente.</p>
    </div>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendApiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: contactFrom || 'Portafolio <onboarding@resend.dev>',
      to: [contactTo],
      reply_to: email,
      subject: `Portafolio · ${topic} · ${name}`.replace(/[\r\n]+/g, ' '),
      html,
      text: `${topic}\n${name} <${email}>${phone ? `\nTeléfono: ${phone}` : ''}\n\n${message}`,
    }),
  }).catch(() => null)

  if (!res || !res.ok) {
    console.error('[contact] Resend respondió', res?.status, res ? await res.text().catch(() => '') : 'sin respuesta')
    throw createError({ statusCode: 502, statusMessage: 'No se pudo enviar el mensaje. Intenta de nuevo o escríbeme por correo.' })
  }

  return { ok: true }
})
