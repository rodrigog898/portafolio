<script setup lang="ts">
// Code-style wordmark: <rodrigo aravena />
// The letters "type" themselves in with pure CSS (each char grows from 0 width after its own
// delay), so it works with SSR, needs no JS timers and the caret follows the last typed letter.
const props = withDefaults(defineProps<{ size?: 'sm' | 'md'; typing?: boolean }>(), { size: 'md', typing: true })

const STEP = 75 // ms per character
const parts = [
  { cls: 'tag open', text: '<' },
  { cls: 'first', text: 'rodrigo' },
  { cls: 'last', text: 'aravena' },
  { cls: 'tag close', text: '/>' },
]
let n = 0
const groups = parts.map(p => ({ cls: p.cls, chars: [...p.text].map(c => ({ c: c === ' ' ? ' ' : c, i: n++ })) }))
const total = n
</script>

<template>
  <span class="logo" :class="[size, { typing: props.typing }]" :style="{ '--step': STEP + 'ms', '--total': total }" aria-label="Rodrigo Aravena">
    <span v-for="g in groups" :key="g.cls" :class="g.cls" aria-hidden="true"><span
      v-for="ch in g.chars" :key="ch.i" class="ch" :style="{ '--i': ch.i }">{{ ch.c }}</span></span>
    <span class="caret" aria-hidden="true" />
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: baseline;
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1;
  white-space: nowrap;
}
.md { font-size: 1.15rem; }
.sm { font-size: 1rem; }

.tag {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 500;
  font-size: 0.85em;
  letter-spacing: -0.04em;
  color: var(--accent);
}
.open { margin-right: 0.1em; }
.close { margin-left: 0.28em; }
.first { color: var(--ink); }
.last { margin-left: 0.22em; color: var(--muted); font-weight: 500; transition: color 0.3s; }

.ch { display: inline-block; }

.caret {
  display: inline-block;
  width: 2px;
  height: 0.95em;
  margin-left: 0.14em;
  align-self: center;
  border-radius: 1px;
  background: var(--accent);
  animation: blink 1.05s steps(1) infinite;
}

/* Typing: every char starts collapsed and pops in after its own delay.
   The caret stays solid while typing and starts blinking at the end. */
.typing .ch {
  overflow: hidden;
  animation: type 0s both;
  animation-delay: calc(250ms + var(--i) * var(--step));
}
.typing .caret { animation-delay: calc(250ms + var(--total) * var(--step)); }
@keyframes type {
  from { max-width: 0; margin-left: 0; margin-right: 0; opacity: 0; }
  to { max-width: 1em; opacity: 1; }
}
@keyframes blink { 50% { opacity: 0; } }

/* hover: the surname lights up */
a:hover > .logo a:hover > .logo .last { color: var(--ink); }

@media (prefers-reduced-motion: reduce) {
  .typing .ch, .caret { animation: none; }
}
</style>
