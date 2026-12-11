// POST /api/contact: validates the contact form and sends it to Rodrigo through Resend.
// The Resend key only lives on the server (NUXT_RESEND_API_KEY), never in the page.

const TOPICS = ['Sitio web', 'Aplicación web o móvil', 'IA y agentes', 'Datos y cloud', 'Oferta laboral', 'Otro'] as const
const LIMITS = { name: 80, email: 160, phone: 30, message: 4000 }

// ---- Anti-spam (in memory; resets when the server restarts) ----
const MIN = 60 * 1000
const DAY = 24 * 60 * MIN
// Each rule: how many messages are allowed per key within the window
const RULES = {
  ipBurst: { max: 2, window: 10 * MIN }, // per IP: 2 every 10 minutes
  ipDay: { max: 5, window: DAY }, //        per IP: 5 a day
  emailDay: { max: 3, window: DAY }, //     per sender email: 3 a day
  global: { max: 40, window: DAY }, //      whole site: 40 a day (protects the inbox and the Resend quota)
}
const MIN_FILL_MS = 3000 // a person needs more than 3 s to fill the form; bots don't
const MAX_LINKS = 3

const hits = new Map<string, number[]>()
const recentOf = (key: string, window: number, now: number) => (hits.get(key) ?? []).filter(t => now - t < window)

// Returns how many seconds to wait if any rule is exceeded; records the hit otherwise
function checkLimits(keys: [key: string, rule: { max: number; window: number }][]) {
  const now = Date.now()
  let wait = 0
  for (const [key, rule] of keys) {
    const recent = recentOf(key, rule.window, now)
    if (recent.length >= rule.max) wait = Math.max(wait, Math.ceil((recent[0]! + rule.window - now) / 1000))
  }
  if (wait) return wait
  for (const [key, rule] of keys) hits.set(key, [...recentOf(key, rule.window, now), now])
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < DAY)) hits.delete(k) // never grow without bound
  return 0
}

// Same message already delivered within a day: drop it silently
const sent = new Map<string, number>()
const messageKey = (email: string, message: string) => `${email.toLowerCase()}|${message.toLowerCase().replace(/\s+/g, ' ')}`
function isDuplicate(key: string) {
  const now = Date.now()
  for (const [k, t] of sent) if (now - t > DAY) sent.delete(k)
  return sent.has(key)
}

// Real client IP: Cloudflare sits in front of Railway and sets cf-connecting-ip.
// Fallbacks use what the last proxy added, never the first x-forwarded-for value (the client can forge that one).
function clientIp(event: Parameters<typeof getRequestHeader>[0]) {
  const cf = getRequestHeader(event, 'cf-connecting-ip')
  if (cf) return cf.trim()
  const real = getRequestHeader(event, 'x-real-ip')
  if (real) return real.trim()
  const xff = getRequestHeader(event, 'x-forwarded-for')
  if (xff) return xff.split(',').pop()!.trim()
  return getRequestIP(event) ?? 'unknown'
}

const waitText = (s: number) => (s < 90 ? `${s} segundos` : s < 5400 ? `${Math.ceil(s / 60)} minutos` : `${Math.ceil(s / 3600)} horas`)

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => null)
  if (!body || typeof body !== 'object') throw createError({ statusCode: 400, statusMessage: 'Solicitud inválida.' })

  // Honeypot: real people never fill the hidden "website" field. Pretend success to bots.
  if (clean(body.website, 200)) return { ok: true }
  // Time trap: filled faster than a human could (or the field is missing). Same silent success.
  const elapsed = Number(body.elapsed)
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return { ok: true }

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const message = clean(body.message, LIMITS.message)
  const phone = clean(body.phone, LIMITS.phone)
  const topic = TOPICS.includes(body.topic as (typeof TOPICS)[number]) ? (body.topic as string) : 'Otro'

  if (name.length < 2) throw createError({ statusCode: 422, statusMessage: 'Escribe tu nombre.' })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw createError({ statusCode: 422, statusMessage: 'El correo no parece válido.' })
  if (phone && !/^\+?[\d\s().-]{7,}$/.test(phone)) throw createError({ statusCode: 422, statusMessage: 'El teléfono no parece válido.' })
  if (message.length < 10) throw createError({ statusCode: 422, statusMessage: 'Cuéntame un poco más (mínimo 10 caracteres).' })

  if ((message.match(/https?:\/\/|www\./gi) ?? []).length > MAX_LINKS)
    throw createError({ statusCode: 422, statusMessage: `Incluye como máximo ${MAX_LINKS} enlaces en el mensaje.` })

  const dupKey = messageKey(email, message)
  if (isDuplicate(dupKey)) return { ok: true }

  const ip = clientIp(event)
  const wait = checkLimits([
    [`ip:${ip}`, RULES.ipBurst],
    [`ipd:${ip}`, RULES.ipDay],
    [`mail:${email.toLowerCase()}`, RULES.emailDay],
    ['global', RULES.global],
  ])
  if (wait) {
    setResponseHeader(event, 'Retry-After', wait)
    throw createError({
      statusCode: 429,
      statusMessage: `Se alcanzó el límite de mensajes. Intenta de nuevo en ${waitText(wait)} o escríbeme directo por correo o WhatsApp.`,
    })
  }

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

  sent.set(dupKey, Date.now())
  return { ok: true }
})
