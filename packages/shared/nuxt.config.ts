// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['nuxt-open-fetch'],
  openFetch: {
    clients: {
      pets: {
        schema: 'https://beeceptor.com/docs/storefront-sample.yaml'
      }
    }
  }
})
