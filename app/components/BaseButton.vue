<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    @click="$emit('click')"
  >
    <SparklesIcon v-if="loading" class="w-4 h-4 mr-2 animate-spin" />
    <slot>{{ label }}</slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { SparklesIcon } from '@heroicons/vue/24/solid'

type ButtonVariant = 'primary' | 'secondary' | 'neutral' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  label?: string
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  fullWidth?: boolean
  rounded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  type: 'button',
  fullWidth: false,
  rounded: true
})

defineEmits<{ click: [] }>()

const variantClasses = computed(() => {
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-green-glow',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 shadow-navy-glow',
    neutral: 'bg-neutral-700 text-text-light hover:bg-neutral-600 active:bg-neutral-800',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800'
  }
  return variants[props.variant]
})

const sizeClasses = computed(() => {
  const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm font-medium',
    md: 'px-4 py-2 text-base font-semibold',
    lg: 'px-6 py-3 text-lg font-bold'
  }
  return sizes[props.size]
})

const buttonClasses = computed(() => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  const roundedClass = props.rounded ? 'rounded-lg' : 'rounded-md'
  const widthClass = props.fullWidth ? 'w-full' : ''
  const hoverScale = !props.disabled ? 'hover:scale-105' : ''

  return [
    baseClasses,
    variantClasses.value,
    sizeClasses.value,
    roundedClass,
    widthClass,
    hoverScale
  ].join(' ')
})
</script>
