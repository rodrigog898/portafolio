<script setup lang="ts">
import { capabilities } from '~/data/portfolio'

const icons = [
  'M4 6h16M4 12h10M4 18h7', // full stack
  'M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2', // IA
  'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z', // cloud
  'M5 13l4 4L19 7', // producción
]
</script>

<template>
  <section id="capacidades" class="section section-alt">
    <div class="container">
      <div class="top">
        <SectionHead label="Capacidades" title="Lo que hago" muted="mejor." />
        <p v-reveal="160" class="lead aside">
          Más de tres años construyendo software para empresas: seguros, reclutamiento con IA,
          portales de datos y automatización de reportes.
        </p>
      </div>

      <div class="cards">
        <article v-for="(c, i) in capabilities" :key="c.title" v-reveal="i * 90" class="cap card">
          <div class="cap-top">
            <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path :d="icons[i]" /></svg></span>
            <span class="mono n">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3>{{ c.title }}</h3>
          <span class="sub">{{ c.sub }}</span>
          <p>{{ c.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.top { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 3rem; margin-bottom: 3.5rem; }
.aside { max-width: 42ch; justify-self: end; }

.cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.cap { position: relative; overflow: hidden; padding: 1.75rem 1.5rem 2rem; display: flex; flex-direction: column; box-shadow: none; transition: transform 0.4s var(--ease), box-shadow 0.4s; }
.cap::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--accent); transform: scaleX(0); transform-origin: left; transition: transform 0.6s var(--ease); }
.cap:hover { transform: translateY(-4px); box-shadow: var(--shadow); }
.cap:hover::after { transform: scaleX(1); }
.cap-top { display: flex; justify-content: space-between; align-items: center; }
.ic { width: 2.6rem; height: 2.6rem; border-radius: 12px; display: grid; place-items: center; background: var(--soft); color: var(--accent); transition: background 0.3s, color 0.3s; }
.ic svg { width: 1.2rem; height: 1.2rem; }
.cap:hover .ic { background: var(--accent); color: var(--on-accent); }
.n { font-size: 0.7rem; color: var(--muted); }
.cap h3 { margin-top: 2.5rem; font-size: 1.35rem; font-weight: 500; letter-spacing: -0.03em; }
.sub { font-size: 0.8rem; color: var(--accent); margin-top: 0.15rem; }
.cap p { margin-top: 1rem; font-size: 0.88rem; color: var(--ink-2); }

@media (max-width: 1050px) { .cards { grid-template-columns: 1fr 1fr; } }
@media (max-width: 760px) { .top { grid-template-columns: 1fr; } .aside { justify-self: start; } }
@media (max-width: 560px) { .cards { grid-template-columns: 1fr; } }
</style>
