<script setup lang="ts">
import { profile } from '~/data/portfolio'

const links = [
  { href: '/#experiencia', label: 'Experiencia' },
  { href: '/#capacidades', label: 'Capacidades' },
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/#stack', label: 'Stack' },
  { href: '/#formacion', label: 'Formación' },
  { href: '/demos', label: 'Demos' },
]

const scrolled = ref(false)
const open = ref(false)
const dark = ref(false)

function onScroll() { scrolled.value = window.scrollY > 30 }
function toggleTheme() {
  dark.value = !dark.value
  if (dark.value) document.documentElement.dataset.theme = 'dark'
  else delete document.documentElement.dataset.theme
  try { localStorage.setItem('theme', dark.value ? 'dark' : 'light') } catch {}
}

watch(open, v => { document.body.style.overflow = v ? 'hidden' : '' })
onMounted(() => {
  dark.value = document.documentElement.dataset.theme === 'dark'
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ scrolled }">
    <div class="bar">
      <a href="/#top" class="brand" @click="open = false">
        <SiteLogo />
      </a>

      <nav class="links" aria-label="Navegación principal">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>

      <div class="actions">
        <button class="theme" :aria-label="dark ? 'Activar tema claro' : 'Activar tema oscuro'" @click="toggleTheme">
          <svg v-if="!dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <a href="/#contacto" class="btn btn-ink cta">Contactar</a>
        <button class="burger" :aria-expanded="open" aria-label="Menú" @click="open = !open">
          <span :class="{ x: open }" /><span :class="{ x: open }" />
        </button>
      </div>
    </div>

    <div class="sheet" :class="{ open }">
      <nav>
        <a
          v-for="(l, i) in [...links, { href: '/#contacto', label: 'Contacto' }]"
          :key="l.href"
          :href="l.href"
          :style="{ transitionDelay: open ? `${i * 60 + 80}ms` : '0ms' }"
          @click="open = false"
        >{{ l.label }}</a>
      </nav>
      <div class="sheet-foot">
        <a :href="profile.cv" download class="btn btn-line">Descargar CV</a>
        <a :href="`mailto:${profile.email}`" class="btn btn-ink">Escríbeme</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav { position: fixed; inset: 0 0 auto; z-index: 50; padding: 1rem var(--pad) 0; }

.bar {
  max-width: var(--max);
  margin: 0 auto;
  height: 3.6rem;
  padding: 0 0.45rem 0 0.45rem;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  border: 1px solid transparent;
  border-radius: 999px;
  transition: all 0.5s var(--ease);
}
.scrolled .bar {
  max-width: 900px;
  background: color-mix(in srgb, var(--card) 82%, transparent);
  border-color: var(--line);
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px) saturate(160%);
}

.brand { display: inline-flex; align-items: center; padding: 0 0.5rem; height: 2.5rem; }

.links { display: flex; gap: 1.75rem; font-size: 0.85rem; color: var(--ink-2); }
.links a { position: relative; transition: color 0.2s; }
.links a::after { content: ''; position: absolute; left: 50%; bottom: -6px; width: 4px; height: 4px; border-radius: 50%; background: var(--accent); transform: translateX(-50%) scale(0); transition: transform 0.3s var(--ease); }
.links a:hover { color: var(--ink); }
.links a:hover::after { transform: translateX(-50%) scale(1); }

.actions { display: flex; align-items: center; justify-content: flex-end; gap: 0.5rem; }
.theme { width: 2.4rem; height: 2.4rem; border-radius: 50%; display: grid; place-items: center; color: var(--ink-2); transition: background 0.2s; }
.theme:hover { background: var(--bg-2); }
.theme svg { width: 1rem; height: 1rem; }
.cta { height: 2.5rem; padding: 0 1.2rem; font-size: 0.82rem; }

.burger { display: none; width: 2.5rem; height: 2.5rem; position: relative; }
.burger span { position: absolute; left: 0.65rem; right: 0.65rem; height: 1.5px; background: var(--ink); transition: transform 0.4s var(--ease); }
.burger span:first-child { top: 1rem; }
.burger span:last-child { top: 1.45rem; }
.burger span.x:first-child { transform: translateY(0.225rem) rotate(45deg); }
.burger span.x:last-child { transform: translateY(-0.225rem) rotate(-45deg); }

.sheet {
  position: fixed; inset: 0; z-index: -1;
  background: var(--bg);
  padding: 7rem var(--pad) 2rem;
  display: flex; flex-direction: column;
  opacity: 0; pointer-events: none;
  transition: opacity 0.4s var(--ease);
}
.sheet.open { opacity: 1; pointer-events: auto; }
.sheet nav { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 1rem; }
.sheet nav a {
  font-size: 2.75rem; letter-spacing: -0.04em; line-height: 1.05;
  opacity: 0; transform: translateY(1rem);
  transition: opacity 0.5s var(--ease), transform 0.5s var(--ease), color 0.2s;
}
.sheet.open nav a { opacity: 1; transform: none; }
.sheet nav a:hover { color: var(--accent); }
.sheet-foot { display: flex; gap: 0.75rem; padding-top: 2rem; border-top: 1px solid var(--line); }
.sheet-foot .btn { flex: 1; height: 3.25rem; }

@media (max-width: 960px) {
  .bar { grid-template-columns: 1fr auto; }
  .scrolled .bar { max-width: none; }
  .links, .cta { display: none; }
  .burger { display: block; }
}
</style>
