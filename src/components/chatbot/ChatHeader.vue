<script setup>
import { CakeSlice, RotateCcw, X } from 'lucide-vue-next'
import { chatbotConfig } from '@/config/chatbotConfig'

defineEmits(['close', 'reset'])
</script>

<template>
  <header class="relative isolate flex items-center justify-between gap-3 overflow-hidden bg-[linear-gradient(120deg,#56372e_0%,#321f1a_72%)] px-4 py-4 text-[#fffaf4] sm:px-5">
    <span aria-hidden="true" class="pointer-events-none absolute -right-8 -top-12 -z-10 h-32 w-32 rounded-full border border-[#edc99f]/10 bg-[#edc99f]/5" />
    <div class="flex items-center gap-3">
      <div class="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#fffaf4] text-[#8d5725] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.5)]" aria-hidden="true">
        <CakeSlice :size="20" :stroke-width="1.7" />
        <span class="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#432b23] bg-emerald-300" />
      </div>
      <div>
        <p class="font-serif text-base font-semibold leading-tight tracking-wide">{{ chatbotConfig.name }}</p>
        <p class="mt-1 flex items-center gap-1.5 text-[0.65rem] text-[#f3e7dd]/75">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
          {{ chatbotConfig.tagline }}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-1">
      <button type="button" class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#f3e7dd]/80 transition hover:border-white/20 hover:bg-white/10 hover:text-white" aria-label="Recommencer la conversation" title="Recommencer" @click="$emit('reset')">
        <RotateCcw :size="18" />
      </button>
      <button type="button" class="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#f3e7dd]/80 transition hover:border-white/20 hover:bg-white/10 hover:text-white" aria-label="Fermer la conversation" @click="$emit('close')">
        <X :size="20" />
      </button>
    </div>
  </header>
</template>
