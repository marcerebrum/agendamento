<template>
  <section class="mb-16">
    <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
      <span class="text-primary-500">⭐</span> Heroicons Showcase
    </h2>

    <div class="p-6 bg-dark-card rounded-xl border border-neutral-700">
      <p class="text-neutral-300 mb-8">Exemplos de ícones do Heroicons (24px solid):</p>
      
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        <div v-for="icon in icons" :key="icon.name" class="flex flex-col items-center gap-2">
          <div class="p-3 bg-dark rounded-lg border border-neutral-700 hover:border-primary-500 transition">
            <component :is="icon.component" class="w-6 h-6 text-primary-500" />
          </div>
          <p class="text-xs text-neutral-400 text-center truncate">{{ icon.name }}</p>
        </div>
      </div>

      <div class="mt-8 p-4 bg-dark rounded-lg border border-neutral-700">
        <p class="text-sm text-neutral-300 mb-3">
          <strong>Importação:</strong>
        </p>
        <code class="text-xs text-cyan-400">
          import { CheckIcon, XMarkIcon, StarIcon } from '@heroicons/vue/24/solid'
        </code>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  CheckIcon,
  XMarkIcon,
  StarIcon,
  HeartIcon,
  FireIcon,
  BoltIcon,
  SparklesIcon,
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  MagnifyingGlassIcon,
  BellIcon,
  CogIcon
} from '@heroicons/vue/24/solid'

const icons = [
  { name: 'CheckIcon', component: CheckIcon },
  { name: 'XMarkIcon', component: XMarkIcon },
  { name: 'StarIcon', component: StarIcon },
  { name: 'HeartIcon', component: HeartIcon },
  { name: 'FireIcon', component: FireIcon },
  { name: 'BoltIcon', component: BoltIcon },
  { name: 'SparklesIcon', component: SparklesIcon },
  { name: 'UserIcon', component: UserIcon },
  { name: 'EnvelopeIcon', component: EnvelopeIcon },
  { name: 'PhoneIcon', component: PhoneIcon },
  { name: 'CalendarIcon', component: CalendarIcon },
  { name: 'ClockIcon', component: ClockIcon },
  { name: 'MapPinIcon', component: MapPinIcon },
  { name: 'MagnifyingGlassIcon', component: MagnifyingGlassIcon },
  { name: 'BellIcon', component: BellIcon },
  { name: 'CogIcon', component: CogIcon }
]
</script>
