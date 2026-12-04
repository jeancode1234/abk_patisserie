<script setup>
import { CakeSlice } from 'lucide-vue-next'
</script>

<template>
  <div
    class="fixed inset-0 z-[100] flex items-center justify-center bg-[#fffaf4]"
    role="status"
    aria-live="polite"
    aria-label="Chargement du site"
  >
    <div class="flex flex-col items-center text-center">
      <span class="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#ead9c8] bg-white shadow-[0_12px_34px_-18px_rgba(47,29,24,0.42)]">
        <span aria-hidden="true" class="absolute inset-1 rounded-full border-2 border-transparent border-t-[#8d5725] motion-safe:animate-spin" />
        <CakeSlice aria-hidden="true" class="h-6 w-6 text-[#8d5725]" :stroke-width="1.6" />
      </span>
      <p class="mt-4 font-serif text-lg text-[#321f1a]">Amuses Bouches de Kloé</p>
      <p class="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#815127]">
        Préparation de votre visite
      </p>
      <span aria-hidden="true" class="mt-4 flex gap-1">
        <span class="h-1 w-1 animate-pulse rounded-full bg-[#8d5725]" />
        <span class="h-1 w-1 animate-pulse rounded-full bg-[#8d5725]/70 [animation-delay:150ms]" />
        <span class="h-1 w-1 animate-pulse rounded-full bg-[#8d5725]/40 [animation-delay:300ms]" />
      </span>
    </div>
  </div>
</template>
