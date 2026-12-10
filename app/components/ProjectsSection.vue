<script setup lang="ts">
import { profile, projects } from '~/data/portfolio'

const featured = projects.find(p => p.title === 'Devorux Health')!
const rest = projects.filter(p => p !== featured)
const highlights = ['Nutrición, progreso físico e hidratación', 'Asistente virtual Olivia', 'Suscripciones con Stripe']
</script>

<template>
  <section id="proyectos" class="section">
    <div class="container">
      <div class="top">
        <SectionHead label="Proyectos" title="Lo que he" muted="construido." />
        <a v-reveal="160" :href="profile.github" target="_blank" rel="noopener" class="btn btn-line">Ver GitHub ↗</a>
      </div>

      <article v-reveal class="feat card">
        <a :href="featured.live" target="_blank" rel="noopener" class="feat-media">
          <img :src="featured.image" :alt="`Captura de ${featured.title}`" loading="lazy">
        </a>
        <div class="feat-body">
          <span class="pill pill-accent">★ Proyecto destacado</span>
          <h3>{{ featured.title }}</h3>
          <p>{{ featured.text }}</p>
          <ul class="hl">
            <li v-for="h in highlights" :key="h"><span class="check">✓</span>{{ h }}</li>
          </ul>
          <div class="feat-foot">
            <a :href="featured.live" target="_blank" rel="noopener" class="btn btn-ink">
              Ver en vivo
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </a>
            <ul class="tags"><li v-for="t in featured.tags" :key="t" class="pill">{{ t }}</li></ul>
          </div>
        </div>
      </article>

      <div class="grid">
        <a
          v-for="(p, i) in rest"
          :key="p.title"
          v-reveal="(i % 3) * 80"
          :href="p.live ?? p.code"
          target="_blank"
          rel="noopener"
          class="item card"
          :class="{ wide: p.wide }"
        >
          <div class="media">
            <img :src="p.image" :alt="`Captura de ${p.title}`" loading="lazy">
          </div>
          <div class="body">
            <div class="row">
              <h3>{{ p.title }}</h3>
              <span class="go" aria-hidden="true">↗</span>
            </div>
            <p>{{ p.text }}</p>
            <div class="foot">
              <span class="mono kind" :class="{ live: p.live }">{{ p.live ? (p.live.includes('apps.apple.com') ? '● App Store' : '● En vivo') : '○ Open source' }}</span>
              <span class="mono muted">{{ p.tags.join(' · ') }}</span>
            </div>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.top { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; margin-bottom: 3rem; }

.feat { display: grid; grid-template-columns: 1.35fr 1fr; overflow: hidden; border-radius: 22px; }
.feat-media { display: grid; place-items: center; background: linear-gradient(135deg, var(--soft), var(--bg-2)); padding: clamp(1.25rem, 3vw, 2.25rem); overflow: hidden; }
.feat-media img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-radius: 12px; border: 1px solid var(--line); box-shadow: 0 20px 50px -20px rgba(15, 15, 18, 0.35); transition: transform 1s var(--ease); }
.feat:hover .feat-media img { transform: translateY(-4px); }
.feat-body { padding: 2.5rem; display: flex; flex-direction: column; align-items: flex-start; gap: 1rem; }
.feat-body h3 { font-size: clamp(2rem, 3.5vw, 2.75rem); font-weight: 400; letter-spacing: -0.045em; line-height: 1; margin-top: 0.5rem; }
.feat-body p { color: var(--ink-2); }
.hl { display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9rem; }
.check { display: inline-grid; place-items: center; width: 1.2rem; height: 1.2rem; margin-right: 0.6rem; border-radius: 50%; background: var(--soft); color: var(--accent); font-size: 0.65rem; }
.feat-foot { margin-top: auto; padding-top: 1rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
.tags { display: flex; gap: 0.35rem; flex-wrap: wrap; }

.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1rem; }
.item { overflow: hidden; display: flex; flex-direction: column; box-shadow: none; transition: transform 0.4s var(--ease), box-shadow 0.4s, border-color 0.3s; }
.item.wide { grid-column: span 2; }
.item:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--line-2); }
.media { height: clamp(200px, 17vw, 240px); overflow: hidden; background: var(--bg-2); border-bottom: 1px solid var(--line); }
.media img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform 1s var(--ease); }
.item:hover .media img { transform: scale(1.04); }
.body { padding: 1.25rem 1.35rem 1.4rem; display: flex; flex-direction: column; gap: 0.5rem; flex: 1; }
.row { display: flex; justify-content: space-between; align-items: center; }
.body h3 { font-size: 1.25rem; font-weight: 500; letter-spacing: -0.03em; }
.go { width: 1.9rem; height: 1.9rem; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--line); font-size: 0.8rem; transition: all 0.3s; }
.item:hover .go { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.body p { color: var(--ink-2); font-size: 0.86rem; }
.foot { margin-top: auto; padding-top: 0.75rem; display: flex; justify-content: space-between; gap: 0.75rem; font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.06em; }
.kind { color: var(--muted); white-space: nowrap; }
.kind.live { color: var(--green); }
.foot .muted { text-align: right; }

@media (max-width: 960px) {
  .feat { grid-template-columns: 1fr; }
  .grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } .item.wide { grid-column: auto; } }
</style>
