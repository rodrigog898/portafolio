<script setup lang="ts">
import { stack } from '~/data/portfolio'

const filters = ['Todo', ...stack.map(g => g.group)]
const current = ref('Todo')
const tiles = computed(() =>
  stack
    .filter(g => current.value === 'Todo' || g.group === current.value)
    .flatMap(g => g.items.map(name => ({ name, group: g.group }))),
)
const total = stack.reduce((n, g) => n + g.items.length, 0)
</script>

<template>
  <section id="stack" class="section section-alt">
    <div class="container">
      <div class="top">
        <SectionHead label="Stack" title="Mis herramientas" muted="de trabajo." />
        <div v-reveal="160" class="count"><span>{{ total }}+</span><span class="mono muted">tecnologías aplicadas<br>en proyectos reales</span></div>
      </div>

      <div v-reveal class="filters" role="tablist">
        <button
          v-for="f in filters"
          :key="f"
          role="tab"
          :aria-selected="current === f"
          :class="{ on: current === f }"
          @click="current = f"
        >
          {{ f }}
          <span class="mono">{{ f === 'Todo' ? total : stack.find(g => g.group === f)?.items.length }}</span>
        </button>
      </div>

      <TransitionGroup tag="ul" name="tile" class="tiles">
        <li v-for="t in tiles" :key="t.name" class="tile card">
          <span class="ini"><TechIcon :name="t.name" :size="18" /></span>
          <span class="nm">{{ t.name }}</span>
        </li>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.top { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
.count { display: flex; align-items: center; gap: 0.9rem; }
.count > span:first-child { font-size: 3rem; letter-spacing: -0.05em; line-height: 1; color: var(--accent); }
.count .mono { font-size: 0.6rem; letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.5; }

.filters { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem; }
.filters button {
  display: inline-flex; align-items: center; gap: 0.5rem;
  height: 2.4rem; padding: 0 1rem;
  border: 1px solid var(--line); border-radius: 999px;
  background: var(--card);
  font-size: 0.85rem; color: var(--ink-2);
  transition: all 0.25s;
}
.filters button .mono { font-size: 0.6rem; color: var(--muted); }
.filters button:hover { border-color: var(--ink); color: var(--ink); }
.filters button.on { background: var(--ink); border-color: var(--ink); color: var(--bg); }
.filters button.on .mono { color: inherit; opacity: 0.6; }

.tiles { position: relative; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0.6rem; }
.tile { display: flex; align-items: center; gap: 0.7rem; padding: 0.75rem 0.9rem; border-radius: 12px; box-shadow: none; transition: border-color 0.2s, transform 0.3s var(--ease); }
.tile:hover { border-color: var(--accent); transform: translateY(-2px); }
.ini { flex-shrink: 0; width: 2.1rem; height: 2.1rem; border-radius: 9px; display: grid; place-items: center; background: var(--bg-2); color: var(--ink); transition: background 0.2s, transform 0.3s var(--ease); }
.tile:hover .ini { background: var(--soft); transform: scale(1.08); }
.nm { font-size: 0.85rem; letter-spacing: -0.01em; }

.tile-enter-active, .tile-leave-active { transition: opacity 0.3s, transform 0.3s var(--ease); }
.tile-enter-from, .tile-leave-to { opacity: 0; transform: scale(0.95); }
.tile-leave-active { position: absolute; }
.tile-move { transition: transform 0.4s var(--ease); }
</style>
