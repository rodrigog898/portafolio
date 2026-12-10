<script setup lang="ts">
import {
  siAngular, siApachekafka, siCss, siDocker, siElasticsearch, siExpress, siFlask, siGithub, siGooglebigquery,
  siGooglecloud, siHtml5, siLooker, siJavascript, siJoomla, siMongodb, siMysql, siNodedotjs, siNuxt, siOpenjdk, siPhp,
  siPostgresql, siPostman, siPrisma, siPython, siRabbitmq, siReact, siRedis, siSpringboot, siStripe,
  siSwift, siTypescript, siVite, siVuedotjs, siWordpress,
} from 'simple-icons'

type Brand = { path: string; hex: string }

// Technology name (as written in data/portfolio.ts) → brand icon
const brands: Record<string, Brand> = {
  'React': siReact, 'Angular': siAngular, 'Nuxt': siNuxt, 'Vue': siVuedotjs, 'JavaScript': siJavascript,
  'Swift': siSwift, 'SwiftUI': siSwift, 'TypeScript': siTypescript, 'HTML5 & CSS3': siHtml5, 'HTML': siHtml5, 'CSS': siCss, 'Vite': siVite,
  'Node.js': siNodedotjs, 'Express': siExpress, 'Python': siPython, 'Flask': siFlask, 'Spring Boot': siSpringboot,
  'Java': siOpenjdk, 'PHP': siPhp, 'Prisma': siPrisma, 'Stripe': siStripe, 'PostgreSQL': siPostgresql,
  'MongoDB': siMongodb, 'MySQL': siMysql, 'Redis': siRedis, 'ElasticSearch': siElasticsearch,
  'GCP': siGooglecloud, 'Cloud Functions': siGooglecloud, 'App Engine': siGooglecloud, 'Cloud Run': siGooglecloud,
  'BigQuery': siGooglebigquery, 'Looker Studio': siLooker, 'Kafka': siApachekafka, 'RabbitMQ': siRabbitmq, 'Docker': siDocker,
  'Git & GitHub': siGithub, 'GitHub': siGithub, 'WordPress': siWordpress, 'Joomla': siJoomla, 'Postman': siPostman,
}

// Generic stroke icons (24x24) for things without a brand logo
const generic: Record<string, string> = {
  'IA': 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  'AI': 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  'Inteligencia Artificial': 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  'Prompt Engineering': 'M4 6h16v10H8l-4 4zM8 10h8M8 13h5',
  'REST APIs': 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  'Scraping': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z',
  'Apidog': 'M4 7h16M4 12h16M4 17h10',
  'SQL': 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  'Oracle': 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  'VirtueMart': 'M3 4h2l2.5 11h11L21 7H7M9 20a1 1 0 1 0 0-.01M18 20a1 1 0 1 0 0-.01',
}

const props = withDefaults(defineProps<{ name: string; size?: number; mono?: boolean }>(), { size: 18, mono: false })

const brand = computed(() => brands[props.name])
const genericPath = computed(() => generic[props.name] ?? 'M4 4h16v16H4z')

// Very dark brand colours (Express, GitHub, Prisma…) follow the text colour so they work in dark mode
const fill = computed(() => {
  if (props.mono || !brand.value) return 'currentColor'
  const hex = brand.value.hex
  const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r! + 0.587 * g! + 0.114 * b! < 60 ? 'currentColor' : `#${hex}`
})
</script>

<template>
  <svg
    v-if="brand"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    role="img"
    :aria-label="name"
    :fill="fill"
  ><path :d="brand.path" /></svg>
  <svg
    v-else
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    role="img"
    :aria-label="name"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
  ><path :d="genericPath" /></svg>
</template>
