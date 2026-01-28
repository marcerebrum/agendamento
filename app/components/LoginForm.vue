<template>
  <ClientOnly>
    <div class="w-full max-w-md">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-text-light mb-2">Bem-vindo</h1>
        <p class="text-neutral-400">Entre na sua conta para continuar</p>
      </div>

      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div v-if="error" class="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-400 text-sm">
          {{ error }}
        </div>

        <BaseInput
          id="email"
          v-model="form.email"
          label="Email"
          placeholder="seu.email@exemplo.com"
          type="email"
          required
          full-width
          :disabled="loading"
        />

        <BaseInput
          id="password"
          v-model="form.password"
          label="Senha"
          placeholder="Sua senha"
          type="password"
          required
          full-width
          :disabled="loading"
        />

        <BaseButton
          label="Entrar"
          variant="primary"
          size="lg"
          type="submit"
          full-width
          :disabled="loading"
        />
      </form>

      <div class="mt-6 text-center">
        <p class="text-neutral-400 text-sm">
          Não tem uma conta?
          <NuxtLink to="/signup" class="text-primary-500 hover:text-primary-600 font-medium transition">
            Crie uma agora
          </NuxtLink>
        </p>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  email: '',
  password: ''
})

const { login, loading, error } = useAuth()

const handleSubmit = async () => {
  if (!form.email || !form.password) {
    return
  }

  console.log('Tentando fazer login com:', form.email)
  const success = await login(form.email, form.password)
  console.log('Resultado do login:', success, 'Erro:', error.value)
}
</script>
