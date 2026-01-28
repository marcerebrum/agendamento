<template>
  <div class="flex min-h-screen bg-dark">
    <!-- Sidebar à esquerda -->
    <Sidebar />

    <!-- Conteúdo Principal -->
    <main 
      class="flex-1 flex flex-col min-h-screen overflow-hidden transition-all duration-300"
      :class="isCollapsed ? 'ml-16' : 'ml-64'"
    >
      <!-- Header opcional do main -->
      <header class="h-16 bg-dark-bg border-b border-neutral-700 flex items-center justify-between px-6">
        <h2 class="text-xl font-semibold text-text-light">{{ pageTitle }}</h2>
        <div class="flex items-center gap-4">
          <button class="p-2 rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-text-light transition-colors relative">
            <BellIcon class="w-5 h-5" />
            <span class="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
          </button>
        </div>
      </header>

      <!-- Área de conteúdo scrollável -->
      <div class="flex-1 overflow-y-auto p-6">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { BellIcon } from '@heroicons/vue/24/outline'
import Sidebar from '~/components/Sidebar.vue'

// Log para debug
console.log('Default layout mounted')

const { isCollapsed } = useSidebar()
const route = useRoute()

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/': 'Dashboard',
    '/login': 'Login',
    '/components': 'Componentes',
    '/especialidades': 'Especialidades',
    '/agendamentos': 'Agendamentos',
    '/clientes': 'Clientes',
    '/profissionais': 'Profissionais'
  }
  return titles[route.path] || 'Página'
})
</script>