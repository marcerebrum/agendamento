<template>
  <div class="min-h-screen bg-dark text-text-light">
    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-neutral-700 bg-dark-bg/80 backdrop-blur">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-primary">
          Component Testing
        </h1>
        <a href="/" class="text-sm text-neutral-400 hover:text-primary-500 transition">
          ← Voltar para Home
        </a>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- BaseButton Section -->
      <section class="mb-16">
        <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
          <span class="text-primary-500">🔘</span> BaseButton
        </h2>

        <!-- Primary Variant -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Primary Variant</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <BaseButton label="Small" variant="primary" size="sm" />
            <BaseButton label="Medium" variant="primary" size="md" />
            <BaseButton label="Large" variant="primary" size="lg" />
            <BaseButton label="Loading..." variant="primary" size="md" loading />
            <BaseButton label="Disabled" variant="primary" size="md" disabled />
            <BaseButton label="Full Width" variant="primary" fullWidth />
          </div>
        </div>

        <!-- Secondary Variant -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Secondary Variant</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <BaseButton label="Small" variant="secondary" size="sm" />
            <BaseButton label="Medium" variant="secondary" size="md" />
            <BaseButton label="Large" variant="secondary" size="lg" />
            <BaseButton label="Disabled" variant="secondary" disabled />
          </div>
        </div>

        <!-- Neutral Variant -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Neutral Variant</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <BaseButton label="Small" variant="neutral" size="sm" />
            <BaseButton label="Medium" variant="neutral" size="md" />
            <BaseButton label="Large" variant="neutral" size="lg" />
          </div>
        </div>

        <!-- Danger Variant -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Danger Variant</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <BaseButton label="Small" variant="danger" size="sm" />
            <BaseButton label="Medium" variant="danger" size="md" />
            <BaseButton label="Large" variant="danger" size="lg" />
          </div>
        </div>

        <!-- Custom Slot -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Com Slot Customizado</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <BaseButton variant="primary">
              <span class="mr-2">✓</span> Sucesso
            </BaseButton>
            <BaseButton variant="secondary">
              <span class="mr-2">ℹ</span> Info
            </BaseButton>
            <BaseButton variant="danger">
              <span class="mr-2">⚠</span> Cuidado
            </BaseButton>
          </div>
        </div>
      </section>

      <hr class="border-neutral-700 my-16" />

      <!-- BaseInput Section -->
      <section class="mb-16">
        <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
          <span class="text-primary-500">📝</span> BaseInput
        </h2>

        <!-- Text Input -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Text Input</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput
              v-model="form.name"
              id="input-name"
              label="Nome Completo"
              placeholder="João Silva"
              hint="Digite seu nome completo"
            />
            <BaseInput
              v-model="form.fullWidth"
              label="Campo Full Width"
              placeholder="Ocupará toda a largura"
            />
          </div>
        </div>

        <!-- Email & Password -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Email & Password</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput
              v-model="form.email"
              type="email"
              label="Email"
              placeholder="seu@email.com"
              required
            />
            <BaseInput
              v-model="form.password"
              type="password"
              label="Senha"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        <!-- Clearable Input -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Clearable Input</h3>
          <BaseInput
            v-model="form.clearable"
            label="Campo com Limpeza"
            placeholder="Digite algo e veja o botão ✕"
            clearable
            hint="Clique em ✕ para limpar o campo"
          />
        </div>

        <!-- Textarea -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Textarea (Multiline)</h3>
          <BaseInput
            v-model="form.message"
            label="Mensagem"
            placeholder="Digite sua mensagem aqui..."
            multiline
            :rows="5"
            hint="Você pode redimensionar verticalmente"
          />
        </div>

        <!-- With Errors -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Com Erros</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput
              v-model="form.errorField"
              label="Campo com Erro"
              placeholder="Digite um valor válido"
              error="Este campo é obrigatório"
            />
            <BaseInput
              v-model="form.emailError"
              type="email"
              label="Email Inválido"
              placeholder="email@invalido"
              error="Formato de email inválido"
            />
          </div>
        </div>

        <!-- Disabled & Readonly -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Disabled & Readonly</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput
              v-model="form.disabled"
              label="Campo Desabilitado"
              placeholder="Não pode ser editado"
              disabled
            />
            <BaseInput
              v-model="form.readonly"
              label="Campo Readonly"
              placeholder="Somente leitura"
              readonly
            />
          </div>
        </div>

        <!-- Other Input Types -->
        <div class="mb-12 p-6 bg-dark-card rounded-xl border border-neutral-700">
          <h3 class="text-lg font-semibold mb-6 text-secondary-500">Outros Tipos</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <BaseInput
              v-model="form.number"
              type="number"
              label="Número"
              placeholder="123"
            />
            <BaseInput
              v-model="form.date"
              type="date"
              label="Data"
            />
            <BaseInput
              v-model="form.tel"
              type="tel"
              label="Telefone"
              placeholder="(11) 99999-9999"
            />
          </div>
        </div>
      </section>

      <!-- Form Example -->
      <section class="mb-16">
        <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
          <span class="text-primary-500">📋</span> Exemplo de Formulário
        </h2>

        <div class="p-8 bg-dark-card rounded-xl border border-neutral-700">
          <form @submit.prevent="submitForm" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BaseInput
                v-model="formData.fullName"
                label="Nome Completo"
                placeholder="João Silva"
                required
              />
              <BaseInput
                v-model="formData.email"
                type="email"
                label="Email"
                placeholder="joao@email.com"
                required
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BaseInput
                v-model="formData.phone"
                type="tel"
                label="Telefone"
                placeholder="(11) 99999-9999"
              />
              <BaseInput
                v-model="formData.date"
                type="date"
                label="Data Desejada"
                required
              />
            </div>

            <BaseInput
              v-model="formData.service"
              label="Tipo de Serviço"
              placeholder="Ex: Corte, Barba, Completo..."
              required
            />

            <BaseInput
              v-model="formData.notes"
              label="Observações"
              placeholder="Deixe alguma observação importante..."
              multiline
              :rows="4"
              hint="Opcional"
            />

            <div class="flex gap-4 pt-4">
              <BaseButton type="submit" variant="primary" size="lg" label="Agendar" />
              <BaseButton type="reset" variant="neutral" size="lg" label="Limpar" />
            </div>
          </form>

          <div v-if="submitted" class="mt-6 p-4 bg-green-900/30 border border-green-700 rounded-lg text-green-300">
            ✓ Formulário enviado com sucesso!
          </div>
        </div>
      </section>

      <!-- Data Display -->
      <section class="mb-16">
        <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
          <span class="text-primary-500">📊</span> Estado do Formulário Simples
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 bg-dark-card rounded-xl border border-neutral-700">
            <h3 class="text-lg font-semibold mb-4 text-secondary-500">Form Data</h3>
            <pre class="text-xs text-neutral-400 overflow-auto bg-dark p-4 rounded">{{ JSON.stringify(form, null, 2) }}</pre>
          </div>
          <div class="p-6 bg-dark-card rounded-xl border border-neutral-700">
            <h3 class="text-lg font-semibold mb-4 text-secondary-500">Agendamento Data</h3>
            <pre class="text-xs text-neutral-400 overflow-auto bg-dark p-4 rounded">{{ JSON.stringify(formData, null, 2) }}</pre>
          </div>
        </div>
      </section>

      <!-- Toast/Notifications Section -->
      <section class="mb-16">
        <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
          <span class="text-primary-500">🔔</span> Toast Notifications
        </h2>

        <div class="p-6 bg-dark-card rounded-xl border border-neutral-700">
          <p class="text-neutral-300 mb-6">Clique nos botões abaixo para testar notificações via Sonner:</p>
          <div class="flex flex-wrap gap-4">
            <button
              @click="showSuccessToast"
              class="px-4 py-2 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-600 transition"
            >
              Success Toast
            </button>
            <button
              @click="showInfoToast"
              class="px-4 py-2 bg-secondary-500 text-white font-semibold rounded-lg hover:bg-secondary-600 transition"
            >
              Info Toast
            </button>
            <button
              @click="showWarningToast"
              class="px-4 py-2 bg-neutral-700 text-white font-semibold rounded-lg hover:bg-neutral-600 transition"
            >
              Warning Toast
            </button>
            <button
              @click="showErrorToast"
              class="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
            >
              Error Toast
            </button>
          </div>
        </div>
      </section>

      <hr class="border-neutral-700 my-16" />

      <!-- Heroicons Showcase -->
      <HeroiconsShowcase />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'

definePageMeta({
  layout: false
})

const form = ref({
  name: '',
  email: '',
  password: '',
  message: '',
  errorField: '',
  emailError: '',
  clearable: '',
  disabled: '',
  readonly: '',
  number: '',
  date: '',
  tel: '',
  fullWidth: ''
})

const formData = ref({
  fullName: '',
  email: '',
  phone: '',
  date: '',
  service: '',
  notes: ''
})

const submitted = ref(false)

const submitForm = () => {
  submitted.value = true
  toast.success('Agendamento realizado com sucesso!')
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}

const showSuccessToast = () => {
  console.log('Showing success toast')
  toast.success('Sucesso! Operação realizada com êxito.')
}

const showInfoToast = () => {
  console.log('Showing info toast')
  toast.info('Informação: Esta é uma mensagem informativa.')
}

const showWarningToast = () => {
  console.log('Showing warning toast')
  toast.warning('Aviso: Verifique antes de continuar.')
}

const showErrorToast = () => {
  console.log('Showing error toast')
  toast.error('Erro: Algo deu errado!')
}
</script>
