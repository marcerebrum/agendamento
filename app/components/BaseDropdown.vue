<template>
  <div class="relative" ref="dropdownRef">
    <!-- Trigger Slot -->
    <slot name="trigger" :toggle="toggle" :is-open="isOpen">
      <button
        class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-neutral-400 hover:bg-neutral-800 hover:text-text-light transition-all duration-200"
        @click="toggle"
      >
        <slot name="trigger-icon" />
        <span>{{ triggerLabel }}</span>
      </button>
    </slot>

    <!-- Dropdown Menu -->
    <Transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute z-50 w-full bg-neutral-800 border border-neutral-700 rounded-lg shadow-lg overflow-hidden"
        :class="positionClass"
      >
        <slot :items="items" :close="close" :handle-click="handleItemClick">
          <button
            v-for="item in items"
            :key="item.key || item.label"
            class="w-full flex items-center gap-3 px-4 py-3 text-sm text-neutral-400 hover:bg-neutral-700 hover:text-text-light transition-colors"
            @click="handleItemClick(item)"
          >
            <component v-if="item.icon" :is="item.icon" class="w-4 h-4" />
            <span>{{ item.label }}</span>
          </button>
        </slot>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface DropdownItem {
  key?: string
  label: string
  icon?: any
  action?: string
  disabled?: boolean
}

interface Props {
  items: DropdownItem[]
  triggerLabel?: string
  position?: 'top' | 'bottom'
}

const props = withDefaults(defineProps<Props>(), {
  triggerLabel: 'Menu',
  position: 'bottom'
})

const emit = defineEmits<{
  select: [item: DropdownItem]
  open: []
  close: []
}>()

const isOpen = ref(false)
const dropdownRef = ref<HTMLElement>()

const positionClass = computed(() => {
  return props.position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
})

const toggle = () => {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    emit('open')
  } else {
    emit('close')
  }
}

const close = () => {
  isOpen.value = false
  emit('close')
}

const handleItemClick = (item: DropdownItem) => {
  if (item.disabled) return
  emit('select', item)
  close()
}

// Fechar ao clicar fora
const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    close()
  }
}

// Fechar ao pressionar Escape
const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
})
</script>
