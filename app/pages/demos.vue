<script setup lang="ts">
import { demos } from '~/data/portfolio'

const SITE = 'https://rodrigoaravena.cl'
const route = useRoute()
const router = useRouter()

const groups = computed(() => {
  const map = new Map<string, typeof demos>()
  for (const d of demos) map.set(d.group, [...(map.get(d.group) ?? []), d])
  return [...map.entries()]
})

const activeId = computed(() => {
  const q = String(route.query.d ?? '')
  return demos.some(d => d.id === q) ? q : demos[0]!.id
})
const active = computed(() => demos.find(d => d.id === activeId.value)!)

const loading = ref(true)
const frameKey = ref(0)
watch(activeId, () => { loading.value = true })

function select(id: string) {
  router.replace({ query: { d: id } })
  if (import.meta.client) window.scrollTo({ top: 0 })
}
function reload() { loading.value = true; frameKey.value++ }

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

const title = 'Demos en vivo — Rodrigo Aravena'
const description = 'Proyectos y recursos de Rodrigo Aravena desplegados en producción, para probarlos directamente desde el navegador.'
useHead({ title, link: [{ rel: 'canonical', href: `${SITE}/demos` }] })
useSeoMeta({
  description,
  ogType: 'website',
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${SITE}/demos`,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <div class="demos">
    <header class="top">
      <a href="/" class="brand" aria-label="Volver al portafolio"><SiteLogo /></a>
      <span class="mono crumb">/ demos</span>
      <a href="/#proyectos" class="btn btn-line back">Volver al portafolio</a>
    </header>

    <div class="layout">
      <aside class="menu" aria-label="Demos">
        <div v-for="[group, items] in groups" :key="group" class="group">
          <p class="eyebrow">{{ group }}</p>
          <ul>
            <li v-for="d in items" :key="d.id">
              <button :class="{ on: d.id === activeId }" :aria-current="d.id === activeId ? 'page' : undefined" @click="select(d.id)">
                <span class="name">{{ d.title }}</span>
                <span class="mono note">{{ d.embed === false ? '↗ pestaña nueva' : d.text }}</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>

      <section class="viewer card">
        <div class="chrome">
          <span class="dots"><i /><i /><i /></span>
          <span class="mono url">{{ host(active.url) }}</span>
          <button v-if="active.embed !== false" class="icon" aria-label="Recargar" @click="reload">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5" /></svg>
          </button>
          <a :href="active.url" target="_blank" rel="noopener" class="icon" aria-label="Abrir en pestaña nueva">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
          </a>
        </div>

        <div class="stage">
          <template v-if="active.embed !== false">
            <div v-if="loading" class="loading mono"><span class="dot-live" /> Cargando {{ active.title }}…</div>
            <iframe
              :key="`${active.id}-${frameKey}`"
              :src="active.url"
              :title="active.title"
              loading="lazy"
              allow="clipboard-write; fullscreen"
              referrerpolicy="no-referrer-when-downgrade"
              @load="loading = false"
            />
          </template>
          <div v-else class="blocked">
            <p class="h3">{{ active.title }}</p>
            <p class="lead">{{ active.text }} Este sitio no se puede mostrar embebido por su política de seguridad, ábrelo en una pestaña nueva.</p>
            <a :href="active.url" target="_blank" rel="noopener" class="btn btn-ink">Abrir {{ host(active.url) }}</a>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.demos { min-height: 100vh; min-height: 100dvh; display: flex; flex-direction: column; }

.top {
  display: flex; align-items: center; gap: 0.75rem;
  padding: 1rem var(--pad);
  border-bottom: 1px solid var(--line);
}
.brand { display: inline-flex; align-items: center; height: 2.5rem; }
.crumb { font-size: 0.8rem; color: var(--muted); }
.back { margin-left: auto; height: 2.4rem; font-size: 0.8rem; }

.layout {
  flex: 1; min-height: 0;
  display: grid; grid-template-columns: 260px 1fr; gap: 1.25rem;
  padding: 1.25rem var(--pad);
}

.menu { display: flex; flex-direction: column; gap: 1.5rem; overflow-y: auto; max-height: calc(100dvh - 7rem); position: sticky; top: 1.25rem; }
.group ul { display: flex; flex-direction: column; gap: 0.15rem; margin-top: 0.6rem; }
.group button {
  width: 100%; text-align: left;
  display: flex; flex-direction: column; gap: 0.1rem;
  padding: 0.55rem 0.75rem; border-radius: 10px;
  border: 1px solid transparent;
  transition: background 0.2s, border-color 0.2s;
}
.group button:hover { background: var(--bg-2); }
.group button.on { background: var(--card); border-color: var(--line); box-shadow: var(--shadow); }
.name { font-size: 0.9rem; font-weight: 500; }
.on .name { color: var(--accent); }
.note { font-size: 0.66rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.viewer { display: flex; flex-direction: column; overflow: hidden; min-height: calc(100dvh - 7rem); }
.chrome {
  display: flex; align-items: center; gap: 0.6rem;
  padding: 0.55rem 0.75rem; border-bottom: 1px solid var(--line); background: var(--bg-2);
}
.dots { display: flex; gap: 0.35rem; }
.dots i { width: 10px; height: 10px; border-radius: 50%; background: var(--line-2); }
.url {
  flex: 1; min-width: 0; font-size: 0.72rem; color: var(--ink-2);
  background: var(--card); border: 1px solid var(--line); border-radius: 999px;
  padding: 0.3rem 0.8rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.icon { width: 2rem; height: 2rem; display: grid; place-items: center; border-radius: 50%; color: var(--ink-2); transition: background 0.2s; }
.icon:hover { background: var(--card); color: var(--ink); }
.icon svg { width: 0.95rem; height: 0.95rem; }

.stage { position: relative; flex: 1; background: #fff; }
.stage iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
.loading {
  position: absolute; inset: 0; z-index: 1;
  display: flex; align-items: center; justify-content: center; gap: 0.6rem;
  font-size: 0.78rem; color: var(--muted); background: var(--card);
}
.blocked {
  position: absolute; inset: 0; background: var(--card);
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem;
  text-align: center; padding: 2rem;
}
.blocked .lead { max-width: 32rem; }
.h3 { font-size: 1.75rem; letter-spacing: -0.03em; }

@media (max-width: 860px) {
  .layout { grid-template-columns: 1fr; padding-top: 0.75rem; }
  .menu { position: static; max-height: none; flex-direction: row; gap: 1rem; overflow-x: auto; padding-bottom: 0.25rem; }
  .group { flex: none; }
  .group ul { flex-direction: row; }
  .group button { width: auto; white-space: nowrap; }
  .note { display: none; }
  .viewer { min-height: 75dvh; }
  .back { display: none; }
}
</style>
