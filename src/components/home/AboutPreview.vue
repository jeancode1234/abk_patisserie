<script setup>
import { ArrowRight, BadgeCheck, Heart, MapPin, Sparkles } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import artisanalTreats from '../../assets/images/tr.png'
</script>

<template>
  <section class="bg-[#f5eee6] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[0.85fr_1.15fr] lg:gap-12">
      <RevealOnScroll class="relative">
        <div aria-hidden="true" class="absolute -bottom-3 -right-3 h-2/3 w-2/3 rounded-2xl bg-[#e6d3bf]" />
        <figure class="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-[0_16px_40px_-20px_rgba(47,29,24,0.42)] md:aspect-[4/5]">
          <img
            :src="artisanalTreats"
            alt="Bouchées sucrées préparées par Amuses Bouches de Kloé"
            v-progressive-image
            loading="lazy"
            class="h-full w-full object-cover"
          >
          <figcaption class="absolute bottom-3 left-3 right-3 rounded-xl bg-[#2f1d18]/90 p-3 text-white shadow-lg backdrop-blur-sm">
            <p class="font-serif text-sm">Le goût du fait-maison</p>
            <p class="mt-1 text-[0.62rem] text-white/70">Des douceurs préparées avec attention</p>
          </figcaption>
        </figure>
      </RevealOnScroll>

      <RevealOnScroll :delay="120">
        <p class="eyebrow">Notre savoir-faire</p>
        <h2 class="max-w-xl font-serif text-3xl leading-tight text-chocolat sm:text-4xl">
          La Passion du Fait-Maison, de Japoma à Vos Papilles.
        </h2>
        <p class="mt-4 text-sm leading-6 text-chocolat/70 sm:text-base sm:leading-7">
          Chez Amuses Bouches de Kloé, nous préparons des créations gourmandes sucrées et salées pour vos moments du quotidien comme pour vos grandes occasions.
        </p>
        <p class="mt-3 text-sm leading-6 text-chocolat/70">
          Chaque commande est préparée avec soin et pensée pour vous offrir un moment de plaisir à partager.
        </p>

        <div class="mt-6 grid gap-3 sm:grid-cols-3">
          <div class="rounded-xl border border-white bg-white/80 p-3">
            <Sparkles aria-hidden="true" class="h-4 w-4 text-caramel" />
            <p class="mt-2 text-xs font-semibold text-chocolat">Créations variées</p>
            <p class="mt-1 text-[0.62rem] leading-4 text-chocolat/60">Sucrées et salées</p>
          </div>
          <div class="rounded-xl border border-white bg-white/80 p-3">
            <Heart aria-hidden="true" class="h-4 w-4 text-caramel" />
            <p class="mt-2 text-xs font-semibold text-chocolat">Préparées avec soin</p>
            <p class="mt-1 text-[0.62rem] leading-4 text-chocolat/60">Chaque commande compte</p>
          </div>
          <div class="rounded-xl border border-white bg-white/80 p-3">
            <MapPin aria-hidden="true" class="h-4 w-4 text-caramel" />
            <p class="mt-2 text-xs font-semibold text-chocolat">Ancrées à Douala</p>
            <p class="mt-1 text-[0.62rem] leading-4 text-chocolat/60">Japoma, Cameroun</p>
          </div>
        </div>

        <RouterLink to="/a-propos" class="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-caramel transition hover:gap-3">
          En savoir plus sur notre atelier
          <ArrowRight aria-hidden="true" class="h-4 w-4" />
        </RouterLink>
        <span class="sr-only"><BadgeCheck aria-hidden="true" /></span>
      </RevealOnScroll>
    </div>
  </section>
</template>
