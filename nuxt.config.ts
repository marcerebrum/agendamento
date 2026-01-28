// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/supabase'],

  // Configuração de layouts
  pages: true,

  runtimeConfig: {
    public: {
      supabase: {
        url: process.env.SUPABASE_URL,
        key: process.env.SUPABASE_KEY
      }
    }
  },

  supabase: {
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      include: undefined,
      exclude: ['/', '/login', '/components'],
      cookieRedirect: false
    }
  },

  imports: {
    autoImport: true
  },

  build: {
    transpile: ['vue-sonner']
  },

  // Configuração para corrigir erro de path no Windows
  vite: {
    resolve: {
      preserveSymlinks: true
    },
    server: {
      fs: {
        strict: false
      },
      watch: {
        usePolling: true
      }
    },
    optimizeDeps: {
      include: ['vue', '@vue/runtime-core']
    }
  },

  // Ignorar arquivos que causam problemas no Windows
  ignore: [
    '**/node_modules/**',
    '**/.git/**',
    '**/.nuxt/**'
  ]
})
