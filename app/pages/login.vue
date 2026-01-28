<template>
  <div class="min-h-screen flex">
    <!-- Coluna Esquerda - Formulário -->
    <div class="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 py-12 bg-neutral-900">
      <LoginForm />
    </div>

    <!-- Coluna Direita - Imagem -->
    <div class="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-600 to-secondary-600 items-center justify-center relative overflow-hidden">
      <!-- Decoração de fundo -->
      <div class="absolute inset-0 opacity-20">
        <div class="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
      </div>

      <!-- Imagem fictícia -->
      <div class="relative z-10 flex flex-col items-center justify-center text-center px-8">
        <div class="w-64 h-64 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-lg border border-white/20 mb-8">
          <div class="text-6xl">🎨</div>
        </div>
        <h2 class="text-3xl font-bold text-white mb-4">Agendamento Inteligente</h2>
        <p class="text-white/80 text-lg max-w-sm">
          Organize seus compromissos com facilidade e nunca mais perca um agendamento
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false
})
</script>
