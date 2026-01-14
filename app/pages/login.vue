<script setup lang="ts">
definePageMeta({
  layout: false
})

const { login, loading, error: authError } = useAuth()
const email = ref('')
const password = ref('')
const errorMessage = ref('')

// Watch for auth errors
watch(authError, (newError) => {
  if (newError) {
    errorMessage.value = newError
  }
})

const handleLogin = async () => {
  errorMessage.value = ''
  
  // Basic empty check
  if (!email.value || !password.value) {
    errorMessage.value = 'Por favor, preencha todos os campos.'
    return
  }

  // Password Complexity Validation
  const hasUpperCase = /[A-Z]/.test(password.value)
  const hasLowerCase = /[a-z]/.test(password.value)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password.value)

  if (!hasUpperCase || !hasLowerCase || !hasSpecialChar) {
    errorMessage.value = 'A senha deve conter pelo menos uma letra maiúscula, uma minúscula e um caractere especial.'
    return
  }

  const success = await login(email.value, password.value)
  if (success) {
    alert('Logado com sucesso!')
    // navigateTo('/') // Uncomment when ready
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-[#051511] p-4 relative overflow-hidden font-sans">
    <!-- Subtle Background Texture -->
    <div class="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div class="absolute top-0 left-0 w-full h-1/2 bg-white/5 transform -skew-y-3 origin-top-left -translate-y-20"></div>
    </div>

    <div class="w-full max-w-md bg-white rounded-3xl shadow-2xl relative z-10 overflow-hidden border-2 border-secondary">
      <!-- Header -->
      <div class="px-8 pt-12 pb-8 text-center">
        <div class="inline-flex items-center justify-center w-48 mb-6">
           <!-- Transparent logo -->
           <img src="/logo-transparent.png" alt="Ortech Logo" class="w-full h-auto object-contain drop-shadow-xl" />
        </div>
        <h1 class="text-2xl font-black text-secondary mb-2 font-display uppercase tracking-wide">Ortech Contabilidade</h1>
        <p class="text-primary font-bold text-sm">Acesse sua área exclusiva</p>
      </div>

      <!-- Form -->
      <div class="px-8 pb-10">
        <form class="space-y-5" @submit.prevent="handleLogin">
          <!-- Error Message -->
          <div v-if="errorMessage" class="p-3 text-sm font-bold text-red-600 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 animate-pulse">
            <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ errorMessage }}
          </div>

          <div class="space-y-1">
            <label for="email" class="block text-xs font-black text-primary uppercase tracking-wider">Email</label>
            <input 
              id="email" 
              v-model="email"
              type="email" 
              class="block w-full px-4 py-3 bg-gray-50 border-2 border-secondary rounded-lg focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all outline-none text-primary font-bold placeholder-gray-400"
              placeholder="seu@email.com"
            />
          </div>

          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <label for="password" class="block text-xs font-black text-primary uppercase tracking-wider">Senha</label>
              <a href="#" class="text-xs text-secondary hover:text-secondary/80 transition-colors font-bold">Esqueceu a senha?</a>
            </div>
            <input 
              id="password" 
              v-model="password"
              type="password" 
              class="block w-full px-4 py-3 bg-gray-50 border-2 border-secondary rounded-lg focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all outline-none text-primary font-bold placeholder-gray-400"
              placeholder="••••••••"
            />
          </div>

          <div class="pt-2 gap-3 flex flex-col">
            <BaseButton :block="true" type="submit" :loading="loading">
              Entrar no sistema
            </BaseButton>
            
            <BaseButton :block="true" variant="outline" @click.prevent="navigateTo('/register')">
              Criar nova conta
            </BaseButton>
          </div>
        </form>
      </div>
      
      <!-- Footer -->
      <div class="px-8 py-4 bg-gray-50 border-t border-gray-100/50 text-center">
        <p class="text-xs text-gray-400">
          &copy; 2026 Ortech Contabilidade. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </div>
</template>
