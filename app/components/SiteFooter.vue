<script setup lang="ts">
import { profile } from '~/data/portfolio'

const cols = [
  { title: 'Secciones', links: [
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Capacidades', href: '#capacidades' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Formación', href: '#formacion' },
    { label: 'Demos en vivo', href: '/demos' },
  ] },
  { title: 'Contacto', links: [
    { label: 'Email', href: `mailto:${profile.email}` },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Curriculum', href: profile.cv },
  ] },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="top">
        <div class="brand">
          <div>
            <a href="#top" class="name"><SiteLogo /></a>
            <p class="desc">Desarrollador Full Stack · Ingeniero en Informática.<br>Santiago, Chile.</p>
          </div>
        </div>
        <div v-for="c in cols" :key="c.title" class="col">
          <h4 class="mono">{{ c.title }}</h4>
          <a
            v-for="l in c.links"
            :key="l.label"
            :href="l.href"
            :target="l.href.startsWith('http') ? '_blank' : undefined"
            rel="noopener"
          >{{ l.label }}</a>
        </div>
      </div>
      <div class="bottom">
        <span>© {{ new Date().getFullYear() }} Rodrigo Aravena.</span>
        <a href="#top">Volver arriba ↑</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { padding: 3rem 0 2rem; }
.top { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 2rem; padding-bottom: 2.5rem; border-bottom: 1px solid var(--line); }
.brand { display: flex; gap: 1rem; align-items: flex-start; }
.name { font-weight: 600; letter-spacing: -0.02em; }
.desc { margin-top: 0.75rem; color: var(--muted); font-size: 0.85rem; }
.col { display: flex; flex-direction: column; gap: 0.6rem; font-size: 0.88rem; }
.col h4 { font-size: 0.6rem; font-weight: 400; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.3rem; }
.col a { color: var(--ink-2); transition: color 0.2s; }
.col a:hover { color: var(--accent); }
.bottom { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding-top: 1.5rem; font-size: 0.8rem; color: var(--muted); }
.bottom a:hover { color: var(--accent); }

@media (max-width: 700px) { .top { grid-template-columns: 1fr 1fr; } .brand { grid-column: 1 / -1; } }
</style>
