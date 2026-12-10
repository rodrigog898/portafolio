// v-reveal: fades elements in as they enter the viewport.
// Usage: v-reveal or v-reveal="120" (delay in ms)
export default defineNuxtPlugin((nuxtApp) => {
  const observer = import.meta.client
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer?.unobserve(entry.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
    : null

  if (import.meta.client) document.documentElement.classList.add('reveal-on')

  nuxtApp.vueApp.directive<HTMLElement, number | undefined>('reveal', {
    getSSRProps(binding) {
      return {
        'data-reveal': '',
        style: binding.value ? `--d:${binding.value}ms` : undefined,
      }
    },
    mounted(el, binding) {
      el.setAttribute('data-reveal', '')
      if (binding.value) el.style.setProperty('--d', `${binding.value}ms`)
      observer?.observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
