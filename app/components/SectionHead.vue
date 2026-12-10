<script setup lang="ts">
defineProps<{ label: string; title: string; muted: string }>()
</script>

<template>
  <header class="head">
    <span v-reveal class="eyebrow">{{ label }}</span>
    <h2 v-reveal="80" class="h2">{{ title }}<span>{{ muted }}</span></h2>
    <p v-if="$slots.default" v-reveal="160" class="sub"><slot /></p>
  </header>
</template>

<style scoped>
.head { display: flex; flex-direction: column; gap: 1.5rem; }
.sub { color: var(--ink-2); font-size: 0.95rem; max-width: 36ch; }
</style>
