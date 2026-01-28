<template>
  <div :class="{ 'w-full': fullWidth }">
    <label v-if="label" :for="id" class="block text-sm font-medium text-text-light mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    <div class="relative">
      <component
        :is="multiline ? 'textarea' : 'input'"
        :id="id"
        :value="modelValue"
        :type="computedType"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :readonly="readonly"
        :rows="rows"
        :class="inputClasses"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement | HTMLTextAreaElement).value)"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />
      <div class="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2 pointer-events-none">
        <button v-if="type === 'password'" type="button" @click="showPassword = !showPassword" class="text-neutral-500 hover:text-text-light transition pointer-events-auto">
          <EyeIcon v-if="showPassword" class="w-5 h-5" />
          <EyeSlashIcon v-else class="w-5 h-5" />
        </button>
        <button v-if="clearable && modelValue" type="button" @click="$emit('update:modelValue', '')" class="text-neutral-500 hover:text-text-light transition pointer-events-auto">
          <XMarkIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
    <p v-if="error" class="text-red-500 text-xs mt-1">{{ error }}</p>
    <p v-else-if="hint" class="text-neutral-400 text-xs mt-1">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { XMarkIcon, EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/solid'

type InputType = 'text' | 'email' | 'password' | 'number' | 'date' | 'tel' | 'url'

interface Props {
  id: string
  modelValue: string | number
  label?: string
  placeholder?: string
  type?: InputType
  disabled?: boolean
  required?: boolean
  readonly?: boolean
  error?: string
  hint?: string
  multiline?: boolean
  rows?: number
  clearable?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  label: '',
  placeholder: '',
  type: 'text',
  disabled: false,
  required: false,
  readonly: false,
  error: '',
  hint: '',
  multiline: false,
  rows: 4,
  clearable: false,
  fullWidth: true
})

defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const isFocused = ref(false)
const showPassword = ref(false)

const inputClasses = computed(() => {
  const baseClasses =
    'w-full px-4 py-2 bg-dark-bg border rounded-lg text-text-light placeholder-neutral-500 transition-all duration-200'
  const borderClass = isFocused.value
    ? 'border-primary-500 ring-2 ring-primary-500/30'
    : props.error
      ? 'border-red-600'
      : 'border-neutral-700 hover:border-neutral-600'
  const disabledClass = props.disabled ? 'opacity-50 cursor-not-allowed' : ''
  const multilineClass = props.multiline ? 'resize-vertical' : ''

  return [baseClasses, borderClass, disabledClass, multilineClass].join(' ')
})

const computedType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type
})
</script>
