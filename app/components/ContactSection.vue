<script setup lang="ts">
import { siWhatsapp } from 'simple-icons'
import { profile } from '~/data/portfolio'

const WA = siWhatsapp.path

// ---- Copy-to-clipboard channels ----
const copied = ref<string | null>(null)
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copied.value = value
    setTimeout(() => (copied.value = null), 1800)
  } catch {
    window.prompt('Copia este dato:', value)
  }
}
const channels = [
  { label: 'LinkedIn', value: 'rodrigo-alonso-aravena', href: profile.linkedin },
  { label: 'GitHub', value: 'rodrigog898', href: profile.github },
]

// ---- Contact form (sent through /api/contact → Resend) ----
const topics = ['Sitio web', 'Aplicación web o móvil', 'IA y agentes', 'Datos y cloud', 'Oferta laboral', 'Otro']
const form = reactive({ name: '', email: '', phone: '', topic: 'Sitio web', message: '', website: '' })
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const error = ref('')
// Time trap: the server ignores forms submitted only a few seconds after the page loaded
let startedAt = 0
onMounted(() => { startedAt = Date.now() })

async function send() {
  if (status.value === 'sending') return
  status.value = 'sending'
  error.value = ''
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form, elapsed: Date.now() - startedAt } })
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', phone: '', message: '', topic: 'Sitio web' })
  } catch (e: unknown) {
    const err = e as { data?: { statusMessage?: string; message?: string }; statusMessage?: string }
    error.value = err.data?.statusMessage || err.statusMessage || 'No se pudo enviar. Intenta de nuevo o escríbeme por correo.'
    status.value = 'error'
  }
}
</script>

<template>
  <section id="contacto" class="section">
    <div class="container">
      <div v-reveal class="box">
        <div class="glow" aria-hidden="true" />

        <div class="copy">
          <span class="eyebrow">Contacto</span>
          <h2 class="title">¿Tienes un proyecto<br><span>en mente?</span></h2>
          <p class="lead">Cuéntame qué necesitas y te respondo dentro de 24 horas. También puedes escribirme directo:</p>

          <ul class="channels">
            <li class="wa">
              <a :href="profile.whatsapp" target="_blank" rel="noopener">
                <span class="mono">WhatsApp · Teléfono</span>
                <span class="v">{{ profile.phone }}</span>
                <svg class="ic wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" :d="WA" /></svg>
              </a>
            </li>
            <li>
              <button type="button" @click="copy(profile.email)">
                <span class="mono">Email</span>
                <span class="v">{{ copied === profile.email ? '¡Copiado!' : profile.email }}</span>
                <span class="ic" aria-hidden="true">⧉</span>
              </button>
            </li>
            <li v-for="c in channels" :key="c.label">
              <a :href="c.href" target="_blank" rel="noopener">
                <span class="mono">{{ c.label }}</span>
                <span class="v">{{ c.value }}</span>
                <span class="ic" aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <button type="button" @click="copy(profile.discord)">
                <span class="mono">Discord</span>
                <span class="v">{{ copied === profile.discord ? '¡Copiado!' : profile.discord }}</span>
                <span class="ic" aria-hidden="true">⧉</span>
              </button>
            </li>
          </ul>
        </div>

        <div class="form-wrap">
            <!-- Both views share one grid cell so the box never changes height -->
            <div class="done layer" :class="{ on: status === 'sent' }" role="status" :aria-hidden="status !== 'sent'">
              <span class="done-ic" aria-hidden="true">✓</span>
              <h3>¡Mensaje enviado!</h3>
              <p>Gracias por escribir. Te respondo a tu correo lo antes posible.</p>
              <button type="button" class="btn btn-ghost" :tabindex="status === 'sent' ? 0 : -1" @click="status = 'idle'">Enviar otro mensaje</button>
            </div>

            <form class="form layer" :class="{ on: status !== 'sent' }" :inert="status === 'sent'" novalidate @submit.prevent="send">
              <div class="row2">
                <label class="field">
                  <span>Nombre</span>
                  <input v-model="form.name" name="name" type="text" autocomplete="name" maxlength="80" required placeholder="Tu nombre">
                </label>
                <label class="field">
                  <span>Correo</span>
                  <input v-model="form.email" name="email" type="email" autocomplete="email" maxlength="160" required placeholder="tu@correo.com">
                </label>
              </div>

              <label class="field">
                <span>Teléfono o WhatsApp <em>(opcional)</em></span>
                <input v-model="form.phone" name="phone" type="tel" autocomplete="tel" maxlength="30" placeholder="+56 9 1234 5678">
              </label>

              <fieldset class="field">
                <legend>¿En qué te puedo ayudar?</legend>
                <div class="topics">
                  <label v-for="t in topics" :key="t" class="topic" :class="{ on: form.topic === t }">
                    <input v-model="form.topic" type="radio" name="topic" :value="t">
                    {{ t }}
                  </label>
                </div>
              </fieldset>

              <label class="field">
                <span>Mensaje</span>
                <textarea v-model="form.message" name="message" rows="5" maxlength="4000" required placeholder="Cuéntame sobre tu proyecto, plazos o lo que necesites…" />
              </label>

              <!-- Honeypot: hidden from people, bots fill it -->
              <label class="hp" aria-hidden="true">
                Sitio web
                <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off">
              </label>

              <p v-if="status === 'error'" class="err" role="alert">{{ error }}</p>

              <button type="submit" class="btn btn-light send" :disabled="status === 'sending'">
                <template v-if="status === 'sending'"><i class="spin" aria-hidden="true" />Enviando…</template>
                <template v-else>
                  Enviar mensaje
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </template>
              </button>
            </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.box {
  position: relative; overflow: hidden;
  display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(2rem, 5vw, 4rem);
  padding: clamp(2rem, 5vw, 4rem);
  border-radius: 28px;
  background: var(--c-bg); color: var(--c-fg);
}
.glow { position: absolute; width: 60%; aspect-ratio: 1; left: -20%; bottom: -45%; background: radial-gradient(circle, color-mix(in srgb, var(--accent) 35%, transparent), transparent 65%); pointer-events: none; }

.copy { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 1.5rem; }
.eyebrow { color: color-mix(in srgb, var(--c-fg) 55%, transparent); }
.title { font-size: clamp(2.25rem, 4.6vw, 4rem); font-weight: 400; letter-spacing: -0.045em; line-height: 1; }
.title span { color: var(--accent-2); }
.lead { color: color-mix(in srgb, var(--c-fg) 70%, transparent); max-width: 40ch; }

/* Channels */
.channels { width: 100%; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
.channels a, .channels button {
  position: relative; width: 100%;
  display: flex; flex-direction: column; gap: 0.15rem;
  padding: 0.75rem 2.25rem 0.75rem 1rem;
  border-radius: 12px;
  background: color-mix(in srgb, var(--c-fg) 6%, transparent);
  border: 1px solid color-mix(in srgb, var(--c-fg) 10%, transparent);
  text-align: left; color: var(--c-fg);
  transition: background 0.25s, border-color 0.25s;
}
.channels a:hover, .channels button:hover { background: color-mix(in srgb, var(--c-fg) 10%, transparent); border-color: var(--accent-2); }
.channels .mono { font-size: 0.56rem; letter-spacing: 0.1em; text-transform: uppercase; color: color-mix(in srgb, var(--c-fg) 50%, transparent); }
.v { font-size: 0.85rem; font-weight: 500; overflow-wrap: anywhere; }
.field > span em { font-style: normal; text-transform: none; letter-spacing: 0; opacity: .7; }
.ic { position: absolute; right: 0.9rem; top: 50%; transform: translateY(-50%); color: var(--accent-2); font-size: 0.85rem; }

/* WhatsApp tile: full row, brand green */
.channels .wa { grid-column: 1 / -1; }
.channels .wa a { border-color: color-mix(in srgb, #25d366 45%, transparent); background: color-mix(in srgb, #25d366 10%, transparent); }
.channels .wa a:hover { background: color-mix(in srgb, #25d366 18%, transparent); border-color: #25d366; }
.wa-ic { width: 1.15rem; height: 1.15rem; color: #25d366; }

/* Form */
.form-wrap {
  position: relative;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-radius: 20px;
  background: color-mix(in srgb, var(--c-fg) 5%, transparent);
  border: 1px solid color-mix(in srgb, var(--c-fg) 10%, transparent);
}
.form { display: flex; flex-direction: column; gap: 1.1rem; }
.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.field { display: flex; flex-direction: column; gap: 0.45rem; border: 0; padding: 0; margin: 0; min-width: 0; }
.field > span, .field legend { font-family: 'JetBrains Mono', monospace; font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: color-mix(in srgb, var(--c-fg) 55%, transparent); padding: 0; margin-bottom: 0.45rem; }
.field input, .field textarea {
  width: 100%;
  padding: 0.8rem 0.95rem;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--c-fg) 14%, transparent);
  background: color-mix(in srgb, var(--c-fg) 4%, transparent);
  color: var(--c-fg);
  font: inherit; font-size: 0.92rem;
  transition: border-color 0.2s, background 0.2s;
}
.field textarea { resize: vertical; min-height: 7.5rem; }
.field input::placeholder, .field textarea::placeholder { color: color-mix(in srgb, var(--c-fg) 35%, transparent); }
.field input:focus, .field textarea:focus { outline: none; border-color: var(--accent-2); background: color-mix(in srgb, var(--c-fg) 7%, transparent); }

.topics { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.topic {
  position: relative;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--c-fg) 16%, transparent);
  font-size: 0.8rem;
  color: color-mix(in srgb, var(--c-fg) 75%, transparent);
  cursor: pointer;
  transition: all 0.2s;
}
.topic:hover { border-color: var(--accent-2); color: var(--c-fg); }
.topic.on { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.topic input { position: absolute; opacity: 0; pointer-events: none; }
.topic:has(input:focus-visible) { outline: 2px solid var(--accent-2); outline-offset: 2px; }

.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }

.err { padding: 0.7rem 0.9rem; border-radius: 10px; background: color-mix(in srgb, #ff5a5a 16%, transparent); color: #ffb4b4; font-size: 0.85rem; }

.send { align-self: flex-start; }
.btn-light { background: var(--c-fg); color: var(--c-bg); }
.btn-light:hover:not(:disabled) { background: var(--accent); color: var(--on-accent); }
.btn-light:disabled { opacity: 0.7; cursor: wait; }
.btn-ghost { border: 1px solid color-mix(in srgb, var(--c-fg) 25%, transparent); color: var(--c-fg); }
.btn-ghost:hover { border-color: var(--c-fg); }
.spin { width: 14px; height: 14px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: spin 0.7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.done { display: flex; flex-direction: column; align-items: flex-start; gap: 0.75rem; padding: 1rem 0; }
.done-ic { width: 3rem; height: 3rem; border-radius: 50%; display: grid; place-items: center; background: var(--green); color: #fff; font-size: 1.3rem; }
.done h3 { font-size: 1.6rem; font-weight: 400; letter-spacing: -0.04em; }
.done p { color: color-mix(in srgb, var(--c-fg) 70%, transparent); }

.form-wrap { display: grid; }
.layer { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity 0.3s, visibility 0s 0.3s; }
.layer.on { opacity: 1; visibility: visible; transition: opacity 0.3s 0.05s, visibility 0s; }
.done { justify-content: center; }

@media (max-width: 960px) { .box { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .row2, .channels { grid-template-columns: 1fr; } }
</style>
