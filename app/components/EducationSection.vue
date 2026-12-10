<script setup lang="ts">
import { certifications, courses } from '~/data/portfolio'

// Issuer → logo in public/img/certs
const LOGOS: Record<string, string> = {
  'Google': 'google.png', 'Google Digital Academy': 'google.png', 'Atlassian': 'atlassian.svg', 'Coursera': 'coursera.png',
  'Desafío Latam': 'desafiolatam.png', 'IBM': 'ibm.png', 'Meta': 'meta.png', 'Santander Open Academy': 'santander.png',
  'UC Davis': 'ucdavis.png', 'Universidad Austral': 'austral.png', 'University of Michigan': 'michigan.png',
  'Vanderbilt University': 'vanderbilt.svg', 'Whizlabs': 'whizlabs.jpg',
}
const logo = (issuer: string) => (LOGOS[issuer] ? '/img/certs/' + LOGOS[issuer] : '')

const VISIBLE = 8
const showAll = ref(false)
const list = computed(() => (showAll.value ? courses : courses.slice(0, VISIBLE)))
</script>

<template>
  <section id="formacion" class="section">
    <div class="container layout">
      <div class="side">
        <SectionHead label="Formación" title="Aprendizaje" muted="continuo.">
          {{ certifications.length + courses.length }} credenciales en desarrollo, datos e inteligencia artificial.
        </SectionHead>

        <div class="certs">
          <component
            :is="c.url ? 'a' : 'div'"
            v-for="c in certifications"
            :key="c.title"
            v-reveal
            :href="c.url"
            target="_blank"
            rel="noopener"
            class="cert card"
          >
            <span class="cert-top"><span class="ic"><img v-if="logo(c.issuer)" :src="logo(c.issuer)" :alt="c.issuer" loading="lazy"></span><span class="pill pill-accent">Certificación</span></span>
            <span class="cert-title">{{ c.title }}</span>
            <span class="mono meta">{{ c.issuer }}<template v-if="c.date"> · {{ c.date }}</template></span>
          </component>
        </div>
      </div>

      <div v-reveal="100">
        <ul class="list">
          <li v-for="c in list" :key="c.url">
            <a :href="c.url" target="_blank" rel="noopener" class="row">
              <span class="ic"><img v-if="logo(c.issuer)" :src="logo(c.issuer)" :alt="c.issuer" loading="lazy"></span>
              <span class="t">{{ c.title }}</span>
              <span class="mono meta">{{ c.issuer }}<template v-if="c.date"> · {{ c.date }}</template></span>
              <i aria-hidden="true">↗</i>
            </a>
          </li>
        </ul>
        <button v-if="courses.length > VISIBLE" class="btn btn-line toggle" @click="showAll = !showAll">
          {{ showAll ? 'Mostrar menos' : `Ver los ${courses.length} cursos` }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: 1fr 1.6fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.certs { display: flex; flex-direction: column; gap: 0.75rem; margin-top: 2.5rem; }
.cert { display: flex; flex-direction: column; align-items: flex-start; gap: 0.5rem; padding: 1.1rem 1.25rem; box-shadow: none; transition: border-color 0.2s; }
a.cert:hover { border-color: var(--accent); }
.cert-title { font-size: 0.95rem; font-weight: 500; letter-spacing: -0.01em; }
.meta { font-size: 0.65rem; color: var(--muted); }

.list { border-top: 1px solid var(--line); }
.row { display: grid; grid-template-columns: 2.25rem 1fr auto 1rem; gap: 1rem; align-items: center; padding: 1rem 0; border-bottom: 1px solid var(--line); transition: padding 0.3s var(--ease); }
.row:hover { padding-left: 0.5rem; }
.row:hover .t { color: var(--accent); }
.t { font-size: 0.95rem; transition: color 0.2s; }
.row .meta { text-align: right; }
.row i { font-style: normal; color: var(--line-2); }
.row:hover i { color: var(--accent); }
.toggle { margin-top: 2rem; }
.ic { width: 2.25rem; height: 2.25rem; border-radius: 9px; background: #fff; border: 1px solid var(--line); display: grid; place-items: center; overflow: hidden; flex-shrink: 0; }
.ic img { width: 72%; height: 72%; object-fit: contain; }
.cert-top { display: flex; align-items: center; gap: 0.75rem; }

@media (max-width: 900px) {
  .layout { grid-template-columns: 1fr; }
  .row { grid-template-columns: 2.25rem 1fr 1rem; row-gap: 0.2rem; }
  .row .ic { grid-row: 1 / 3; }
  .row .meta { grid-column: 2; grid-row: 2; text-align: left; }
  .row i { grid-column: 3; grid-row: 1; }
}
</style>
