<script setup lang="ts">
definePageMeta({
  layout: false
})

const { register, loading, error: authError } = useAuth()
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const errorMessage = ref('')

// Watch for auth errors
watch(authError, (newError) => {
  if (newError) {
    errorMessage.value = newError
  }
})

const handleRegister = async () => {
  errorMessage.value = ''
  
  // Basic empty check (Validation also happens in composable, but good for UI feedback)
  if (!firstName.value || !lastName.value || !email.value || !password.value) {
    errorMessage.value = 'Por favor, preencha todos os campos.'
    return
  }

  // Password Complexity Validation (Client-side)
  const hasUpperCase = /[A-Z]/.test(password.value)
  const hasLowerCase = /[a-z]/.test(password.value)
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password.value)

  if (!hasUpperCase || !hasLowerCase || !hasSpecialChar) {
    errorMessage.value = 'A senha deve conter pelo menos uma letra maiúscula, uma minúscula e um caractere especial.'
    return
  }

  const success = await register(firstName.value, lastName.value, email.value, password.value)
  if (success) {
    alert('Conta criada com sucesso!')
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
      <div class="px-8 pt-10 pb-6 text-center">
        <div class="inline-flex items-center justify-center w-36 mb-4">
           <!-- Transparent logo -->
           <img src="/logo-transparent.png" alt="Ortech Logo" class="w-full h-auto object-contain drop-shadow-xl" />
        </div>
        <h1 class="text-2xl font-black text-secondary mb-2 font-display uppercase tracking-wide">Crie sua conta</h1>
        <p class="text-primary font-bold text-sm">Ortech Contabilidade</p>
      </div>

      <!-- Form -->
      <div class="px-8 pb-10">
        <form class="space-y-4" @submit.prevent="handleRegister">
          <!-- Error Message -->
          <div v-if="errorMessage" class="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg flex items-center gap-2 animate-pulse">
            <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            {{ errorMessage }}
          </div>

          <div class="grid grid-cols-2 gap-3">
             <div class="space-y-1">
                <label for="firstName" class="block text-xs font-black text-primary uppercase tracking-wider">Nome</label>
                <input 
                  id="firstName" 
                  v-model="firstName"
                  type="text" 
                  class="block w-full px-4 py-3 bg-gray-50 border-2 border-secondary rounded-lg focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all outline-none text-primary font-bold placeholder-gray-400"
                  placeholder="João"
                />
              </div>
              <div class="space-y-1">
                <label for="lastName" class="block text-xs font-black text-primary uppercase tracking-wider">Sobrenome</label>
                <input 
                  id="lastName" 
                  v-model="lastName"
                  type="text" 
                  class="block w-full px-4 py-3 bg-gray-50 border-2 border-secondary rounded-lg focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all outline-none text-primary font-bold placeholder-gray-400"
                  placeholder="Silva"
                />
              </div>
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
            <label for="password" class="block text-xs font-black text-primary uppercase tracking-wider">Senha</label>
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
              Criar conta
            </BaseButton>
            
            <BaseButton :block="true" variant="outline" @click.prevent="navigateTo('/login')">
              Voltar para login
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
