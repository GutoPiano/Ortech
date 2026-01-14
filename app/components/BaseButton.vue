<script setup lang="ts">
defineProps({
  variant: {
    type: String as PropType<'primary' | 'secondary' | 'outline' | 'ghost'>,
    default: 'primary'
  },
  type: {
    type: String as PropType<'button' | 'submit' | 'reset'>,
    default: 'button'
  },
  loading: {
    type: Boolean,
    default: false
  },
  block: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="loading"
    class="relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
    :class="[
      block ? 'w-full' : '',
      variant === 'primary' 
        ? 'bg-secondary text-primary font-bold hover:bg-[#F4E5B0] focus:ring-secondary shadow-lg shadow-secondary/40' 
        : '',
      variant === 'secondary' 
        ? 'bg-secondary text-primary hover:bg-[#F4E5B0] focus:ring-secondary shadow-lg shadow-secondary/40' 
        : '',
      variant === 'outline' 
        ? 'bg-transparent border-2 border-secondary text-secondary hover:bg-secondary/10 focus:ring-secondary' 
        : '',
      variant === 'ghost' 
        ? 'bg-transparent text-secondary hover:bg-secondary/10' 
        : ''
    ]"
  >
    <span :class="{ 'opacity-0': loading }">
      <slot />
    </span>
    
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center">
      <svg class="w-5 h-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </div>
  </button>
</template>
