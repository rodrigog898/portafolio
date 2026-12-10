<script setup lang="ts">
import { experience, profile } from '~/data/portfolio'

// Unique companies (with logo) for the strip under the hero
const companies = experience.filter((e, i, a) => a.findIndex(x => x.company === e.company) === i)

// Clicking a company opens it in the experience chart
const active = useState('exp-active', () => 0)
const select = (company: string) => { active.value = experience.findIndex(e => e.company === company) }
</script>

<template>
  <section id="top" class="hero">
    <div class="blob" aria-hidden="true" />
    <HeroCells />

    <div class="container inner">
      <div class="copy">
        <span v-reveal class="badge"><i class="dot-live" />Disponible para nuevos desafíos</span>

        <h1 v-reveal="80" class="title">
          <span class="who">Rodrigo Aravena · Desarrollador Full Stack</span>
          Software que<br>llega a <em>producción.</em>
        </h1>

        <p v-reveal="160" class="lead intro">
          Soy <strong>Rodrigo Aravena</strong>, desarrollador Full Stack e Ingeniero en Informática en Santiago de Chile.
          Construyo productos completos con <strong>Python</strong>, <strong>Node.js</strong>, <strong>Nuxt</strong>,
          <strong>React</strong> y <strong>GCP</strong>.
        </p>

        <div v-reveal="240" class="cta">
          <a href="#proyectos" class="btn btn-ink">
            Ver proyectos
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a :href="profile.cv" download class="btn btn-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
            Descargar CV
          </a>
        </div>
      </div>

      <div v-reveal="200" class="visual">
        <div class="ring" aria-hidden="true" />
        <div class="photo">
          <img src="/img/avatar.png" alt="Rodrigo Aravena" width="440" height="440">
        </div>
        <div class="float f1 card">
          <span class="mono muted">Stack principal</span>
          <span>Nuxt · Node.js · Python</span>
        </div>
        <div class="float f2 card">
          <span class="num">3+</span>
          <span class="mono muted">años en<br>producción</span>
        </div>
        <a href="#contacto" class="float f3 card hire">
          <span class="hire-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v10H8l-4 4zM8 10h8M8 13h5" /></svg>
          </span>
          <span class="hire-txt">
            <span class="mono muted">¿Tienes un proyecto?</span>
            <span>Cotiza conmigo <span class="arrow">→</span></span>
          </span>
        </a>
      </div>
    </div>

    <div class="container">
      <div v-reveal="300" class="companies">
        <span class="mono label">He trabajado en</span>
        <ul>
          <li v-for="c in companies" :key="c.company">
            <a href="#experiencia" :title="`Ver mi experiencia en ${c.company}`" @click="select(c.company)">
              <img :src="c.logo" alt="" loading="lazy">
              {{ c.company }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; min-height: 100svh; display: flex; flex-direction: column; overflow: hidden; }
.blob {
  position: absolute; width: 60vw; height: 60vw; right: -18vw; top: -12vw;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 16%, transparent), transparent 62%);
  filter: blur(20px);
  pointer-events: none;
}

.hero > .container { position: relative; }
.inner {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
  padding-top: 8rem;
  padding-bottom: 3rem;
}

.badge {
  display: inline-flex; align-items: center; gap: 0.55rem;
  padding: 0.4rem 0.9rem 0.4rem 0.7rem;
  border: 1px solid var(--line); border-radius: 999px;
  background: var(--card);
  font-size: 0.78rem; font-weight: 500;
  box-shadow: var(--shadow);
}

.title {
  margin-top: 1.75rem;
  font-size: clamp(3rem, 6.6vw, 6.25rem);
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.045em;
}
.title .who {
  display: block;
  margin-bottom: 1.1rem;
  font-family: var(--mono);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--muted);
}
.title em {
  font-style: normal;
  background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #9fd9b9));
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
}

.intro { margin-top: 1.75rem; max-width: 46ch; }
.cta { display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 2rem; }

.visual { position: relative; justify-self: center; width: min(100%, 400px); aspect-ratio: 1; }
.ring { position: absolute; inset: -6%; border-radius: 50%; border: 1px dashed var(--line-2); animation: spin 60s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.photo { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: var(--soft); border: 6px solid var(--card); box-shadow: var(--shadow); }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.float { position: absolute; padding: 0.7rem 1rem; border-radius: 14px; display: flex; flex-direction: column; gap: 0.1rem; font-size: 0.85rem; font-weight: 500; animation: bob 6s ease-in-out infinite; }
.float .mono { font-size: 0.58rem; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 400; line-height: 1.35; }
.num { font-size: 1.9rem; letter-spacing: -0.04em; line-height: 1; color: var(--accent); }
.f1 { left: -16%; top: 10%; }
.f2 { right: -12%; top: 40%; flex-direction: row; align-items: center; gap: 0.6rem; animation-delay: -2s; }
.f3 { left: -4%; bottom: -2%; flex-direction: row; align-items: center; gap: 0.6rem; animation-delay: -4s; }
.hire-ic { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: var(--accent); color: var(--on-accent); flex-shrink: 0; }
.hire-ic svg { width: 17px; height: 17px; }
.hire-txt { display: flex; flex-direction: column; gap: 0.15rem; }
.hire .arrow { display: inline-block; color: var(--accent); transition: transform 0.3s var(--ease); }
.hire:hover { border-color: var(--accent); }
.hire:hover .arrow { transform: translateX(4px); }
@keyframes bob { 50% { transform: translateY(-8px); } }

.companies { display: flex; align-items: center; gap: 2rem; padding: 1.5rem 0 2rem; border-top: 1px solid var(--line); flex-wrap: wrap; }
.label { font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); white-space: nowrap; }
.companies ul { display: flex; flex-wrap: wrap; gap: 0.5rem 1.75rem; }
.companies a { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.95rem; letter-spacing: -0.02em; color: var(--ink-2); transition: color 0.2s; }
.companies a:hover { color: var(--accent); }
.companies img { width: 24px; height: 24px; border-radius: 6px; object-fit: cover; background: #fff; border: 1px solid var(--line); transition: transform 0.3s var(--ease); }
.companies a:hover img { transform: scale(1.1); }

@media (max-width: 960px) {
  .inner { grid-template-columns: 1fr; padding-top: 7rem; }
  .visual { width: min(72%, 320px); margin: 2.5rem auto 1rem; }
  .f1 { left: -22%; }
}
</style>
