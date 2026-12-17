<script setup lang="ts">
import { siTiktok, siInstagram, siWhatsapp, siGithub } from 'simple-icons'
import { profile } from '~/data/portfolio'

const SITE = 'https://rodrigoaravena.cl'

// simple-icons no incluye LinkedIn (por marca), así que va su path a mano
const LINKEDIN = 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'

const main = {
  label: 'Cotiza tu proyecto',
  note: 'rodrigoaravena.cl · webs, apps, IA y datos',
  href: `${SITE}/#contacto`,
}

const links = [
  { label: 'WhatsApp', note: 'Escríbeme directo', href: profile.whatsapp, path: siWhatsapp.path, color: '#25d366' },
  { label: 'TikTok', note: '@gridor.dev', href: profile.tiktok, path: siTiktok.path, color: 'var(--ink)' },
  { label: 'Instagram', note: '@rodrlscot', href: profile.instagram, path: siInstagram.path, color: '#e4405f' },
  { label: 'LinkedIn', note: 'Rodrigo Aravena Cornejo', href: profile.linkedin, path: LINKEDIN, color: '#0a66c2' },
  { label: 'GitHub', note: 'rodrigog898', href: profile.github, path: siGithub.path, color: 'var(--ink)' },
]

const title = 'Rodrigo Aravena · Links'
const description = 'Todas las redes de Rodrigo Aravena (gridor.dev): TikTok, Instagram, WhatsApp y su web para cotizar desarrollo web, apps e IA.'
useHead({ title, link: [{ rel: 'canonical', href: `${SITE}/links` }] })
useSeoMeta({
  description,
  ogType: 'website',
  ogTitle: title,
  ogDescription: description,
  ogUrl: `${SITE}/links`,
  twitterTitle: title,
  twitterDescription: description,
})
</script>

<template>
  <main class="links grid-paper">
    <div class="glow" aria-hidden="true" />
    <div class="wrap">
      <header class="head">
        <img src="/img/avatar.png" alt="Rodrigo Aravena" class="avatar" width="104" height="104">
        <h1>Rodrigo Aravena</h1>
        <p class="mono handle">@gridor.dev</p>
        <p class="bio">Desarrollador Full Stack en Chile. Creo webs, apps y soluciones con IA para tu negocio.</p>
      </header>

      <a :href="main.href" class="item main">
        <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg></span>
        <span class="txt"><strong>{{ main.label }}</strong><small>{{ main.note }}</small></span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>

      <ul class="list">
        <li v-for="l in links" :key="l.label">
          <a :href="l.href" target="_blank" rel="noopener" class="item" :style="{ '--brand': l.color }">
            <span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" :d="l.path" /></svg></span>
            <span class="txt"><strong>{{ l.label }}</strong><small class="mono">{{ l.note }}</small></span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>

      <footer class="foot mono">
        <a href="/">rodrigoaravena.cl</a>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.links {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  padding: clamp(2.5rem, 8vh, 5rem) 1.25rem 2.5rem;
  overflow: hidden;
}
.glow {
  position: absolute;
  top: -180px;
  left: 50%;
  width: 520px;
  height: 520px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%);
  pointer-events: none;
}
.wrap { position: relative; width: 100%; max-width: 440px; display: flex; flex-direction: column; gap: 0.75rem; }

.head { display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 1.25rem; }
.avatar {
  width: 104px; height: 104px; border-radius: 50%; object-fit: cover;
  border: 2px solid var(--accent);
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 12%, transparent);
  margin-bottom: 1rem;
}
h1 {
  font-size: 1.75rem; font-weight: 600; letter-spacing: -0.03em; line-height: 1.1;
  background: linear-gradient(120deg, var(--ink) 30%, var(--accent));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.handle { font-size: 0.8rem; color: var(--accent); margin-top: 0.3rem; }
.bio { font-size: 0.92rem; color: var(--ink-2); margin-top: 0.75rem; max-width: 22rem; }

.list { display: flex; flex-direction: column; gap: 0.75rem; }

.item {
  display: flex; align-items: center; gap: 0.9rem;
  padding: 0.85rem 1rem;
  border-radius: 16px;
  background: var(--card);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  transition: transform 0.25s var(--ease), border-color 0.25s, background 0.25s;
}
.item:hover { transform: translateY(-2px); border-color: var(--brand, var(--accent)); }
.item:active { transform: scale(0.98); }

.ic {
  flex: none; width: 2.6rem; height: 2.6rem; border-radius: 12px;
  display: grid; place-items: center;
  background: var(--bg-2); color: var(--brand, var(--accent));
}
.ic svg { width: 1.3rem; height: 1.3rem; }

.txt { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.3; }
.txt strong { font-size: 0.98rem; font-weight: 600; }
.txt small { font-size: 0.74rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.arrow { color: var(--muted); font-size: 1.05rem; transition: transform 0.25s var(--ease), color 0.25s; }
.item:hover .arrow { color: var(--brand, var(--accent)); transform: translateX(3px); }

/* Botón principal: cotizar */
.main { background: var(--accent); border-color: var(--accent); color: var(--on-accent); padding: 1rem; }
.main .ic { background: color-mix(in srgb, var(--on-accent) 14%, transparent); color: var(--on-accent); }
.main .txt small { color: color-mix(in srgb, var(--on-accent) 75%, transparent); }
.main .arrow { color: var(--on-accent); }
.main:hover { border-color: var(--ink); }
.main:hover .arrow { color: var(--on-accent); }

.foot { text-align: center; margin-top: 1.5rem; font-size: 0.75rem; color: var(--muted); }
.foot a:hover { color: var(--accent); }

@media (prefers-reduced-motion: reduce) {
  .item, .arrow { transition: none; }
}
</style>
