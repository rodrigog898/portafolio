<script setup lang="ts">
import { education, experience } from '~/data/portfolio'

// Selected job, shared with the hero company strip
const active = useState('exp-active', () => 0)

const MONTHS: Record<string, number> = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 }
function toMonth(part: string) {
  const m = part.trim().toLowerCase().match(/([a-zá]{3})\w*\s+(\d{4})/)
  if (!m) { const d = new Date(); return d.getFullYear() * 12 + d.getMonth() } // "Actualidad"
  return Number(m[2]) * 12 + (MONTHS[m[1]!] ?? 0)
}
function duration(date: string) {
  const [a = '', b = ''] = date.split('—')
  // Closed periods count both ends (Oct—Dic = 3 meses); an ongoing job counts elapsed months
  const months = Math.max(1, toMonth(b) - toMonth(a) + (/actualidad/i.test(b) ? 0 : 1))
  const y = Math.floor(months / 12)
  const m = months % 12
  return [y ? `${y} ${y === 1 ? 'año' : 'años'}` : '', m ? `${m} ${m === 1 ? 'mes' : 'meses'}` : ''].filter(Boolean).join(' y ')
}
const year = (date: string) => date.match(/\d{4}/)?.[0] ?? ''

// Keyboard navigation between tabs (↑ ↓)
const tabs = ref<HTMLButtonElement[]>([])
function onKey(e: KeyboardEvent) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
  e.preventDefault()
  const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1
  active.value = (active.value + dir + experience.length) % experience.length
  tabs.value[active.value]?.focus()
}
</script>

<template>
  <section id="experiencia" class="section">
    <div class="container">
      <div class="top">
        <SectionHead label="Experiencia" title="Mi" muted="experiencia." />
        <p v-reveal="160" class="lead aside">
          Desde 2020 desarrollando software para e-commerce, seguros, reclutamiento con IA y plataformas en la nube.
        </p>
      </div>

      <div v-reveal class="wrap">
        <div class="tabs" role="tablist" aria-label="Empresas" aria-orientation="vertical" @keydown="onKey">
          <span class="indicator" :style="{ transform: `translateY(${active * 100}%)` }" aria-hidden="true" />
          <button
            v-for="(e, i) in experience"
            :id="`tab-${i}`"
            :key="e.company + e.date"
            ref="tabs"
            role="tab"
            class="tab"
            :class="{ on: active === i }"
            :aria-selected="active === i"
            aria-controls="exp-panel"
            :tabindex="active === i ? 0 : -1"
            @click="active = i"
          >
            <img :src="e.logo" alt="">
            <span class="tab-text">
              <span class="tab-co">{{ e.company }}</span>
              <span v-if="e.type !== 'Desarrollo'" class="tab-sub">{{ e.type }}</span>
            </span>
            <span class="mono tab-yr">{{ year(e.date) }}</span>
          </button>
        </div>

        <div id="exp-panel" class="panel" role="tabpanel" :aria-labelledby="`tab-${active}`">
          <!-- Every job is rendered in the same grid cell, so the box always keeps the height of the longest one -->
          <div
            v-for="(e, i) in experience"
            :key="e.company + e.date"
            class="pane"
            :class="{ on: active === i }"
            :aria-hidden="active !== i"
          >
            <div class="p-head">
              <div>
                <h3>{{ e.role }} <span class="accent">@ {{ e.company }}</span></h3>
                <p class="mono meta">{{ e.date }} · {{ duration(e.date) }}</p>
              </div>
              <span v-if="i === 0" class="pill pill-accent now"><i class="dot-live" />Actual</span>
            </div>

            <ul class="points">
              <li v-for="p in e.points" :key="p">{{ p }}</li>
            </ul>

            <ul v-if="e.tags.length" class="techs">
              <li v-for="t in e.tags" :key="t">
                <TechIcon :name="t" :size="15" />
                {{ t }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p v-reveal class="edu">
        <span class="edu-ic" aria-hidden="true">🎓</span>
        <span><strong>{{ education.title }}</strong> · {{ education.school }} <span class="muted">— {{ education.date }}</span></span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.top { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 3rem; margin-bottom: 3rem; }
.aside { max-width: 44ch; justify-self: end; }

.wrap {
  display: grid;
  grid-template-columns: 280px 1fr;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 22px;
  overflow: hidden;
}

/* ---- Tabs ---- */
.tabs { position: relative; display: flex; flex-direction: column; padding: 0.75rem; border-right: 1px solid var(--line); background: var(--bg-2); }
.indicator {
  position: absolute; left: 0.75rem; right: 0.75rem; top: 0.75rem;
  height: calc((100% - 1.5rem) / 7);
  border-radius: 12px;
  background: var(--card);
  box-shadow: var(--shadow);
  transition: transform 0.45s var(--ease);
  pointer-events: none;
}
.indicator::before { content: ''; position: absolute; left: 0; top: 22%; bottom: 22%; width: 3px; border-radius: 0 3px 3px 0; background: var(--accent); }
.tab {
  position: relative;
  flex: 1;
  display: flex; align-items: center; gap: 0.75rem;
  min-height: 3.6rem;
  padding: 0.6rem 0.9rem;
  border-radius: 12px;
  text-align: left;
  color: var(--ink-2);
  transition: color 0.2s;
}
.tab:hover { color: var(--ink); }
.tab.on { color: var(--ink); }
.tab:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.tab img { width: 30px; height: 30px; border-radius: 8px; object-fit: contain; background: #fff; border: 1px solid var(--line); flex-shrink: 0; filter: grayscale(1); opacity: 0.7; transition: filter 0.3s, opacity 0.3s; }
.tab.on img, .tab:hover img { filter: none; opacity: 1; }
.tab-text { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.tab-co { font-size: 0.92rem; font-weight: 500; letter-spacing: -0.02em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tab-sub { font-size: 0.68rem; color: var(--muted); }
.tab-yr { font-size: 0.65rem; color: var(--muted); }
.tab.on .tab-yr { color: var(--accent); }

/* ---- Panel ---- */
.panel { padding: clamp(1.75rem, 3.5vw, 2.75rem); min-height: 100%; }
.p-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }
.p-head h3 { font-size: clamp(1.5rem, 2.6vw, 2.1rem); font-weight: 400; letter-spacing: -0.04em; line-height: 1.1; }
.meta { margin-top: 0.6rem; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.now { gap: 0.4rem; text-transform: uppercase; letter-spacing: 0.08em; flex-shrink: 0; }

.points { margin-top: 1.75rem; display: flex; flex-direction: column; gap: 0.9rem; }
.points li { position: relative; padding-left: 1.5rem; color: var(--ink-2); line-height: 1.6; max-width: 68ch; }
.points li::before { content: ''; position: absolute; left: 0; top: 0.62em; width: 8px; height: 8px; border-radius: 2px; background: var(--accent); transform: rotate(45deg); }

.techs { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
.techs li {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.4rem 0.75rem 0.4rem 0.6rem;
  border: 1px solid var(--line); border-radius: 999px;
  font-size: 0.8rem; color: var(--ink-2);
  background: var(--bg);
}

.panel { display: grid; }
.pane { grid-area: 1 / 1; opacity: 0; visibility: hidden; transform: translateX(10px); transition: opacity 0.3s var(--ease), transform 0.3s var(--ease), visibility 0s 0.3s; }
.pane.on { opacity: 1; visibility: visible; transform: none; transition: opacity 0.3s var(--ease) 0.05s, transform 0.3s var(--ease) 0.05s, visibility 0s; }

.edu { display: flex; align-items: center; gap: 0.75rem; margin-top: 1.25rem; padding: 1rem 1.25rem; border: 1px dashed var(--line-2); border-radius: 14px; font-size: 0.9rem; color: var(--ink-2); }
.edu-ic { font-size: 1.1rem; }

@media (max-width: 860px) {
  .top { grid-template-columns: 1fr; }
  .aside { justify-self: start; }
  .wrap { grid-template-columns: 1fr; }
  .tabs { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--line); gap: 0.25rem; scrollbar-width: none; }
  .indicator { display: none; }
  .tab { flex: 0 0 auto; min-height: auto; }
  .tab.on { background: var(--card); box-shadow: var(--shadow); }
  .tab-sub, .tab-yr { display: none; }
}
</style>
