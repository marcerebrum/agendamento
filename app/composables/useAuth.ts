import { ref } from 'vue'
import { createClient } from '@supabase/supabase-js'

export const useAuth = () => {
  const router = useRouter()
  const config = useRuntimeConfig()
  const loading = ref(false)
  const error = ref<string | null>(null)

  const getSupabaseClient = () => {
    const supabaseUrl = config.public.supabase.url
    const supabaseKey = config.public.supabase.key

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase credentials not configured')
    }

    return createClient(supabaseUrl, supabaseKey)
  }

  const login = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    try {
      console.log('[useAuth] Iniciando login para:', email)

      const supabase = getSupabaseClient()
      console.log('[useAuth] Cliente Supabase criado')

      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      console.log('[useAuth] Resposta do Supabase:', { data, signInError })

      if (signInError) {
        error.value = signInError.message
        console.error('[useAuth] Erro de autenticação:', signInError.message)
        return false
      }

      if (data.user) {
        console.log('[useAuth] Login bem-sucedido para:', data.user.email)
        await router.push('/')
        return true
      }

      error.value = 'Erro desconhecido ao fazer login'
      return false
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao fazer login'
      error.value = errorMessage
      console.error('[useAuth] Exceção:', errorMessage, err)
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    loading.value = true
    error.value = null

    try {
      const supabase = getSupabaseClient()
      const { error: signOutError } = await supabase.auth.signOut()

      if (signOutError) {
        error.value = signOutError.message
        return false
      }

      await router.push('/login')
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao fazer logout'
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    login,
    logout,
    loading,
    error
  }
}
