<script setup lang="ts">
import { siWhatsapp } from 'simple-icons'
import { profile } from '~/data/portfolio'

// Floating WhatsApp bubble. A small "¿Hablamos?" tooltip pops out once after a few
// seconds and hides again; it can be closed and stays closed for the session.
const hint = ref(false)
let t1: ReturnType<typeof setTimeout> | undefined
let t2: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (sessionStorage.getItem('wa-hint') === 'off') return
  t1 = setTimeout(() => {
    hint.value = true
    t2 = setTimeout(() => (hint.value = false), 7000)
  }, 4000)
})
onBeforeUnmount(() => { clearTimeout(t1); clearTimeout(t2) })

function closeHint() {
  hint.value = false
  sessionStorage.setItem('wa-hint', 'off')
}
</script>

<template>
  <div class="wa">
    <Transition name="hint">
      <div v-if="hint" class="hint" role="status">
        <button type="button" class="x" aria-label="Cerrar" @click="closeHint">×</button>
        <strong>¿Hablamos?</strong>
        <span>Escríbeme por WhatsApp</span>
      </div>
    </Transition>
    <a :href="profile.whatsapp" class="bubble" target="_blank" rel="noopener" aria-label="Escríbeme por WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" :d="siWhatsapp.path" /></svg>
    </a>
  </div>
</template>

<style scoped>
.wa {
  position: fixed;
  right: clamp(1rem, 3vw, 1.75rem);
  bottom: clamp(1rem, 3vw, 1.75rem);
  z-index: 60;
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
}
.bubble {
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #25d366;
  color: #fff;
  box-shadow: 0 8px 24px -6px rgba(37, 211, 102, 0.55), 0 2px 6px rgba(0, 0, 0, 0.12);
  transition: transform 0.3s var(--ease), box-shadow 0.3s;
}
.bubble svg { width: 28px; height: 28px; }
.bubble:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 12px 28px -6px rgba(37, 211, 102, 0.65), 0 2px 6px rgba(0, 0, 0, 0.12); }
/* soft pulse ring, cheap (transform + opacity only) */
.bubble::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid #25d366;
  animation: ring 2.6s ease-out infinite;
  pointer-events: none;
}
@keyframes ring {
  0% { transform: scale(1); opacity: 0.6; }
  70%, 100% { transform: scale(1.45); opacity: 0; }
}

.hint {
  position: relative;
  margin-bottom: 0.5rem;
  padding: 0.7rem 2rem 0.7rem 0.95rem;
  border-radius: 14px 14px 4px 14px;
  background: var(--card, #fff);
  color: var(--ink);
  border: 1px solid var(--line, rgba(0, 0, 0, 0.08));
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  font-size: 0.82rem;
  line-height: 1.35;
  white-space: nowrap;
}
.hint strong { font-weight: 600; }
.hint span { color: var(--muted); }
.x {
  position: absolute;
  top: 0.3rem;
  right: 0.45rem;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 50%;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1;
}
.x:hover { color: var(--ink); background: color-mix(in srgb, var(--ink) 8%, transparent); }

.hint-enter-active, .hint-leave-active { transition: opacity 0.3s, transform 0.35s var(--ease); }
.hint-enter-from, .hint-leave-to { opacity: 0; transform: translateX(8px) scale(0.96); }

@media (prefers-reduced-motion: reduce) {
  .bubble::after { animation: none; display: none; }
}
@media print { .wa { display: none; } }
</style>
