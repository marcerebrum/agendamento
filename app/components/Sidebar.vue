<template>
  <aside 
    class="h-screen bg-dark-bg border-r border-neutral-700 flex flex-col fixed left-0 top-0 bottom-0 transition-all duration-300"
    :class="isCollapsed ? 'w-16' : 'w-64'"
  >
    <!-- Cabeçalho -->
    <div class="p-4 border-b border-neutral-700">
      <div class="flex items-center" :class="isCollapsed ? 'justify-center' : 'justify-between gap-3'">
        <div class="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <CalendarIcon class="w-6 h-6 text-white" />
        </div>
        <div v-show="!isCollapsed">
          <h1 class="text-lg font-bold text-text-light">Agendamento</h1>
          <p class="text-xs text-neutral-400">Sistema de Gestão</p>
        </div>
        <button
          v-show="!isCollapsed"
          class="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-700 hover:text-text-light transition-colors"
          @click="toggleCollapse"
          title="Recolher menu"
        >
          <ChevronLeftIcon class="w-5 h-5" />
        </button>
      </div>
      <button
        v-show="isCollapsed"
        class="absolute -right-3 top-5 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-primary-600 transition-colors"
        @click="toggleCollapse"
        title="Expandir menu"
      >
        <ChevronRightIcon class="w-4 h-4" />
      </button>
    </div>

    <!-- Menu de Navegação -->
    <nav class="flex-1 p-4 overflow-y-auto">
      <div class="space-y-1">
        <button
          v-for="item in menuItems"
          :key="item.label"
          class="flex items-center rounded-lg text-sm font-medium transition-all duration-200"
          :class="[
            isCollapsed ? 'w-8 h-8 justify-center px-0' : 'w-full gap-3 px-3 py-2.5',
            item.active
              ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
              : 'text-neutral-400 hover:bg-neutral-800 hover:text-text-light'
          ]"
          @click="handleMenuClick(item)"
          :title="isCollapsed ? item.label : ''"
        >
          <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
          <span v-show="!isCollapsed">{{ item.label }}</span>
        </button>
      </div>

      <!-- Botões de Teste -->
      <div v-show="!isCollapsed" class="mt-8 pt-6 border-t border-neutral-700">
        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Testes</p>
        <div class="space-y-2">
          <BaseButton
            v-for="btn in testButtons"
            :key="btn.label"
            :variant="btn.variant"
            :label="btn.label"
            size="sm"
            full-width
            @click="handleTestClick(btn)"
          />
        </div>
      </div>
    </nav>

    <!-- Rodapé -->
    <div class="p-4 border-t border-neutral-700 bg-neutral-900/50 space-y-2">
      <!-- Menu Configurações -->
      <BaseDropdown
        v-show="!isCollapsed"
        :items="settingsItems"
        trigger-label="Configurações"
        position="top"
        @select="handleSettingsSelect"
      >
        <template #trigger-icon>
          <Cog6ToothIcon class="w-5 h-5" />
        </template>
      </BaseDropdown>

      <!-- Botão Configurações quando colapsado -->
      <button
        v-show="isCollapsed"
        class="w-8 h-8 flex items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-text-light transition-all duration-200"
        @click="toggleCollapse"
        title="Expandir para ver configurações"
      >
        <Cog6ToothIcon class="w-5 h-5" />
      </button>

      <div class="flex items-center" :class="isCollapsed ? 'justify-center' : 'gap-3 pt-2 border-t border-neutral-700'">
        <div class="w-8 h-8 bg-neutral-700 rounded-full flex items-center justify-center flex-shrink-0" :class="isCollapsed ? '' : 'w-10 h-10'">
          <UserIcon class="w-5 h-5 text-neutral-400" />
        </div>
        <div v-show="!isCollapsed" class="flex-1 min-w-0">
          <p class="text-sm font-medium text-text-light truncate">Usuário Teste</p>
          <p class="text-xs text-neutral-500 truncate">admin@exemplo.com</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import {
  CalendarIcon,
  HomeIcon,
  UsersIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
  UserCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/vue/24/outline'
import BaseButton from './BaseButton.vue'

// Log para debug
console.log('Sidebar component mounted')

interface MenuItem {
  label: string
  icon: any
  active?: boolean
  route?: string
}

interface TestButton {
  label: string
  variant: 'primary' | 'secondary' | 'neutral' | 'danger'
  action: string
}

const menuItems = ref<MenuItem[]>([
  { label: 'Dashboard', icon: HomeIcon, active: true, route: '/' },
  { label: 'Especialidades', icon: CalendarIcon, route: '/especialidades' },
  { label: 'Agendamentos', icon: CalendarIcon, route: '/agendamentos' },
  { label: 'Clientes', icon: UsersIcon, route: '/clientes' },
  { label: 'Profissionais', icon: ChartBarIcon, route: '/profissionais' }
])

const testButtons = ref<TestButton[]>([
  { label: 'Toast Success', variant: 'primary', action: 'toast-success' },
  { label: 'Toast Error', variant: 'danger', action: 'toast-error' },
  { label: 'Toast Info', variant: 'secondary', action: 'toast-info' },
  { label: 'Teste Neutral', variant: 'neutral', action: 'test-neutral' }
])

const settingsItems = ref([
  { label: 'Perfil', icon: UserCircleIcon, action: 'profile' },
  { label: 'Sair', icon: ArrowRightOnRectangleIcon, action: 'logout' }
])

const { isCollapsed, toggle: toggleCollapse } = useSidebar()

const toast = useToast()

const handleMenuClick = (item: MenuItem) => {
  menuItems.value.forEach(i => i.active = false)
  item.active = true
  if (item.route) {
    navigateTo(item.route)
  }
}

const handleTestClick = (btn: TestButton) => {
  switch (btn.action) {
    case 'toast-success':
      toast.success('Operação realizada com sucesso!')
      break
    case 'toast-error':
      toast.error('Ocorreu um erro na operação.')
      break
    case 'toast-info':
      toast.info('Esta é uma mensagem informativa.')
      break
    case 'test-neutral':
      toast.info('Botão neutral clicado!')
      break
  }
}

const handleLogout = () => {
  toast.info('Logout realizado!')
  navigateTo('/login')
}

const handleSettingsSelect = (item: { label: string; icon?: any; action?: string }) => {
  if (item.action === 'logout') {
    handleLogout()
  }
}
</script>