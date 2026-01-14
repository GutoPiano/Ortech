<script setup lang="ts">
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
    <div class="p-10 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/30 text-center max-w-md w-full transform transition-all hover:scale-105 duration-300">
      <div class="mb-6 bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-inner">
        <span class="text-4xl">✨</span>
      </div>
      <h1 class="text-5xl font-extrabold mb-4 drop-shadow-md tracking-tight">
        Sucesso!
      </h1>
      <p class="text-xl font-medium mb-8 text-white/90 leading-relaxed">
        Tailwind CSS está configurado e funcionando perfeitamente no seu projeto Nuxt.
      </p>
      <div class="flex gap-4 justify-center">
        <button class="px-8 py-3 bg-white text-purple-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all active:scale-95">
          Botão
        </button>
        <button class="px-8 py-3 bg-purple-600/50 text-white font-bold rounded-xl shadow-lg hover:bg-purple-600/70 transition-all border border-white/20 backdrop-blur-md active:scale-95">
          Outro
        </button>
      </div>
    </div>
  </div>
</template>
