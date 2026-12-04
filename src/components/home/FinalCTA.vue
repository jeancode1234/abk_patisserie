<script setup>
import { ArrowRight, Heart, MapPin, MessageCircle, Sparkles } from 'lucide-vue-next'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { whatsappUrl } from '@/composables/useWhatsApp'
</script>

<template>
  <section class="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#59392d_0%,#3b241d_55%,#321e18_100%)] px-5 py-12 text-center text-creme sm:px-10 sm:py-14">
    <div aria-hidden="true" class="pointer-events-none absolute -left-24 top-0 -z-10 h-64 w-64 rounded-full bg-caramel/15 blur-3xl" />
    <div aria-hidden="true" class="pointer-events-none absolute -right-24 bottom-0 -z-10 h-64 w-64 rounded-full bg-rose/10 blur-3xl" />
    <RevealOnScroll class="mx-auto max-w-2xl">
      <p class="inline-flex items-center gap-2 rounded-full border border-[#e7b77e]/25 bg-[#e7b77e]/10 px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-[#edc99f]">
        <Sparkles aria-hidden="true" class="h-3 w-3" />
        Un moment gourmand
      </p>
      <h2 class="mt-4 font-serif text-3xl leading-tight text-[#fff8f0] sm:text-4xl">
        Une envie de gourmandise ?
      </h2>
      <p class="mx-auto mt-3 max-w-xl text-xs leading-5 text-creme/70 sm:text-sm sm:leading-6">
        Découvrez les créations d’Amuses Bouches de Kloé et échangeons sur vos envies gourmandes à Japoma, Douala.
      </p>
      <a
        :href="whatsappUrl()"
        target="_blank"
        rel="noopener"
        class="mt-5 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#8d5725] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a56a31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edc99f]"
      >
        <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
        Commander sur WhatsApp
        <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
      </a>
      <ul class="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[0.58rem] text-creme/60 sm:gap-x-7 sm:text-[0.62rem]">
        <li class="inline-flex items-center gap-1.5">
          <Heart aria-hidden="true" class="h-3 w-3 text-[#e7b77e]" />
          Créations sucrées &amp; salées
        </li>
        <li class="inline-flex items-center gap-1.5">
          <MapPin aria-hidden="true" class="h-3 w-3 text-[#e7b77e]" />
          Japoma, Douala
        </li>
        <li class="inline-flex items-center gap-1.5">
          <MessageCircle aria-hidden="true" class="h-3 w-3 text-[#e7b77e]" />
          Échange direct sur WhatsApp
        </li>
      </ul>
    </RevealOnScroll>
  </section>
</template>
