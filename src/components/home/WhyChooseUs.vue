<script setup>
import { Gem, Heart, Layers, Sparkles } from 'lucide-vue-next'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'

const reasons = [
  { icon: Sparkles, title: 'Créations gourmandes', text: 'Des saveurs sucrées et salées pour tous vos moments.' },
  { icon: Gem, title: 'Soin du détail', text: 'Une préparation attentive jusque dans les finitions.' },
  { icon: Layers, title: 'Diversité', text: 'Des spécialités à découvrir et à partager.' },
  { icon: Heart, title: 'Accueil chaleureux', text: 'Une équipe à votre écoute pour vos commandes.' },
]
</script>

<template>
  <section class="bg-[#f5eee6] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto max-w-2xl text-center">
        <p class="eyebrow">Une attention à chaque étape</p>
        <h2 class="font-serif text-3xl text-chocolat sm:text-4xl">Pourquoi Choisir Amuses Bouches de Kloé ?</h2>
        <p class="mt-2 text-sm leading-6 text-chocolat/65">
          Notre atelier met son savoir-faire et son attention au service de vos envies gourmandes.
        </p>
      </div>

      <div class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <RevealOnScroll v-for="(reason, index) in reasons" :key="reason.title" :delay="index * 60">
          <article class="h-full rounded-2xl border border-white bg-white p-4 shadow-[0_8px_24px_-20px_rgba(47,29,24,0.38)] transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f7ede3] text-caramel">
              <component :is="reason.icon" aria-hidden="true" class="h-4 w-4" />
            </span>
            <h3 class="mt-3 font-serif text-base text-chocolat">{{ reason.title }}</h3>
            <p class="mt-1.5 text-xs leading-5 text-chocolat/65">{{ reason.text }}</p>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>
