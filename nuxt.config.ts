const SITE = 'https://rodrigoaravena.cl'
const TITLE = 'Rodrigo Aravena · Desarrollador Full Stack en Chile'
const DESCRIPTION =
  'Rodrigo Aravena (Rodrigo Aravena Cornejo), Ingeniero en Informática y desarrollador Full Stack en Santiago de Chile. '
  + 'Construye aplicaciones web, APIs, soluciones con IA y datos en Google Cloud con Python, Node.js, Angular, React y Nuxt.'

// Structured data (schema.org) so Google and AI assistants know who this page is about
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      'name': 'Rodrigo Aravena Cornejo',
      'alternateName': ['Rodrigo Aravena', 'rodrigog898'],
      'givenName': 'Rodrigo',
      'familyName': 'Aravena Cornejo',
      'jobTitle': 'Desarrollador Full Stack',
      'description': DESCRIPTION,
      'url': SITE,
      'image': `${SITE}/img/avatar.png`,
      'email': 'mailto:ro.aravenac@gmail.com',
      'telephone': '+56983765244',
      'nationality': { '@type': 'Country', 'name': 'Chile' },
      'address': { '@type': 'PostalAddress', 'addressLocality': 'Santiago', 'addressCountry': 'CL' },
      'worksFor': { '@type': 'Organization', 'name': 'Falabella' },
      'alumniOf': { '@type': 'CollegeOrUniversity', 'name': 'Duoc UC' },
      'hasCredential': { '@type': 'EducationalOccupationalCredential', 'name': 'Ingeniería en Informática', 'credentialCategory': 'degree' },
      'knowsLanguage': ['es', 'en'],
      'knowsAbout': [
        'Desarrollo Full Stack', 'Inteligencia Artificial', 'Agentes de IA', 'Entrenamiento de modelos', 'Google Cloud Platform', 'BigQuery', 'Looker Studio',
        'Python', 'Node.js', 'TypeScript', 'Angular', 'React', 'Nuxt', 'Spring Boot', 'MongoDB', 'Kafka', 'Docker',
      ],
      'sameAs': [
        'https://github.com/rodrigog898',
        'https://www.linkedin.com/in/rodrigo-alonso-aravena-cornejo-7b1219249/',
      ],
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}/#profile`,
      'url': SITE,
      'name': TITLE,
      'inLanguage': 'es-CL',
      'mainEntity': { '@id': `${SITE}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      'url': SITE,
      'name': 'Rodrigo Aravena',
      'inLanguage': 'es-CL',
      'publisher': { '@id': `${SITE}/#person` },
    },
  ],
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // Server-only settings for the contact form. Filled from env vars:
  // NUXT_RESEND_API_KEY, NUXT_CONTACT_TO, NUXT_CONTACT_FROM (see .env.example)
  runtimeConfig: {
    resendApiKey: '',
    contactTo: '',
    contactFrom: '',
  },
  app: {
    head: {
      htmlAttrs: { 'lang': 'es', 'data-theme': 'dark' },
      title: TITLE,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: DESCRIPTION },
        { name: 'author', content: 'Rodrigo Aravena Cornejo' },
        { name: 'robots', content: 'index, follow, max-image-preview:large' },
        { name: 'theme-color', content: '#0d0d0f' },
        // Open Graph / social previews
        { property: 'og:type', content: 'profile' },
        { property: 'og:locale', content: 'es_CL' },
        { property: 'og:site_name', content: 'Rodrigo Aravena' },
        { property: 'og:url', content: `${SITE}/` },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESCRIPTION },
        { property: 'og:image', content: `${SITE}/og.png?v=2` },
        { property: 'og:image:secure_url', content: `${SITE}/og.png?v=2` },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Rodrigo Aravena — Desarrollador Full Stack' },
        { property: 'profile:first_name', content: 'Rodrigo' },
        { property: 'profile:last_name', content: 'Aravena Cornejo' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: TITLE },
        { name: 'twitter:description', content: DESCRIPTION },
        { name: 'twitter:image', content: `${SITE}/og.png?v=2` },
        { name: 'twitter:image:alt', content: 'Rodrigo Aravena — Desarrollador Full Stack' },
      ],
      script: [
        // Dark by default; only switch to light if the visitor chose it before
        { innerHTML: "try{if(localStorage.getItem('theme')==='light')delete document.documentElement.dataset.theme}catch(e){}" },
        { type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) },
      ],
      link: [
        { rel: 'canonical', href: `${SITE}/` },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=3' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png?v=3' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
        },
      ],
    },
  },
})
