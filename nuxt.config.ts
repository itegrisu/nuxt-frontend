export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@pinia/nuxt'],
  app: {
    head: {
      link: [
        { rel: 'stylesheet', href: '/style.css' },
        { rel: 'stylesheet', href: '/fallback.css' }
      ]
    }
  }
})
