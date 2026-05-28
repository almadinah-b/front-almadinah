// nuxt.config.ts
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  ssr: false,

  devtools: { enabled: false },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],

  imports: {
    autoImport: true,
    dirs: ['utils'],
  },

  runtimeConfig: {
    public: {
      apiBase: 'https://backend-almadina.onrender.com',   //'http://localhost:3001',
      googleClientId: '732569928686-lfm1fj1kbio5pgu4vk1980s0grf1vdub.apps.googleusercontent.com',
      facebookAppId: '1194756695367866',
      microsoftClientId: '9ae1078f-966e-478d-b911-e1a90b1ea31f'
    }
  },

  app: {
    baseURL: '/',
    buildAssetsDir: '/_nuxt/',
    head: {
      title: 'Al Madina Boutique',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Al Madina Boutique - Votre boutique en ligne' },
        { property: 'fb:app_id', content: '1194756695367866' }
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/logo.jpeg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://connect.facebook.net' }
      ],
      script: [
        {
          src: 'https://connect.facebook.net/fr_FR/sdk.js',
          async: true,
          crossorigin: 'anonymous'
        }
      ]
    }
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      concurrency: 5 // Limiter la concurrence pour éviter les surcharges
    },
    minify: true,
    compressPublicAssets: true
  },

  vite: {
    build: {
      cssCodeSplit: true,
      sourcemap: false,
      chunkSizeWarningLimit: 1500,
      // Laisser Nuxt/Vite gérer le code splitting automatiquement
    },
    optimizeDeps: {
      include: ['vue', 'pinia']
    }
  }
})
