<script setup>
import { ArrowRight, MapPin, MessageCircle, Sparkles } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import ScrollCount from '@/components/ui/ScrollCount.vue'
import { whatsappUrl } from '@/composables/useWhatsApp'
import { contact } from '@/data/contact'
import { products } from '@/data/products'
import HeroImg from '../../assets/images/gf.png'

const creationCount = products.length
</script>

<template>
  <section class="relative isolate overflow-hidden bg-[#fbf6ef]">
    <div aria-hidden="true" class="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-rose/20 blur-3xl" />
    <div aria-hidden="true" class="pointer-events-none absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-caramel/10 blur-3xl" />

    <div class="mx-auto grid min-h-[540px] max-w-6xl items-center gap-10 px-5 py-12 sm:px-10 sm:py-16 md:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-12">
      <RevealOnScroll class="relative z-10">
        <p class="inline-flex items-center gap-2 rounded-full border border-caramel/20 bg-white/70 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-caramel">
          <Sparkles aria-hidden="true" class="h-3.5 w-3.5" />
          Atelier artisanal · Japoma, Douala
        </p>
        <h1 class="mt-5 max-w-xl font-serif text-4xl font-semibold leading-[1.05] text-chocolat sm:text-5xl lg:text-6xl">
          Amuses Bouches
          <span class="block italic text-caramel">de Kloé</span>
        </h1>
        <p class="mt-4 font-serif text-lg italic text-chocolat/75 sm:text-xl">
          Le plaisir gourmand à chaque bouchée.
        </p>
        <p class="mt-4 max-w-lg text-sm leading-6 text-chocolat/70 sm:text-base sm:leading-7">
          Des créations sucrées et salées préparées avec passion pour accompagner vos fêtes, vos réunions et tous vos instants gourmands.
        </p>

        <div class="mt-7 flex flex-wrap gap-3">
          <RouterLink to="/creations" class="btn gap-2 px-5 py-3 text-sm">
            Découvrir nos créations
            <ArrowRight aria-hidden="true" class="h-4 w-4" />
          </RouterLink>
          <a
            :href="whatsappUrl()"
            target="_blank"
            rel="noopener"
            class="btn btn-ghost gap-2 px-5 py-3 text-sm"
          >
            <MessageCircle aria-hidden="true" class="h-4 w-4" />
            Commander
          </a>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-caramel/15 pt-5">
          <div>
            <p class="font-serif text-xl text-chocolat"><ScrollCount :value="creationCount" /></p>
            <p class="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-chocolat/55">Créations gourmandes</p>
          </div>
          <span aria-hidden="true" class="h-8 w-px bg-caramel/20" />
          <div>
            <p class="font-serif text-xl text-chocolat">Sucré <span class="text-caramel">&amp;</span> salé</p>
            <p class="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-chocolat/55">Pour toutes vos envies</p>
          </div>
          <span aria-hidden="true" class="h-8 w-px bg-caramel/20" />
          <div>
            <p class="flex items-center gap-1.5 font-serif text-xl text-chocolat">
              <MapPin aria-hidden="true" class="h-4 w-4 text-caramel" />
              Japoma
            </p>
            <p class="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-chocolat/55">{{ contact.address }}</p>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll :delay="150" class="relative mx-auto w-full max-w-xl">
        <div aria-hidden="true" class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-caramel/20 via-transparent to-rose/30 blur-xl" />
        <figure class="group relative aspect-[5/4] overflow-hidden rounded-[1.7rem] border-[6px] border-white shadow-[0_24px_70px_-28px_rgba(72,44,37,0.42)] sm:rounded-[2rem]">
          <img
            :src="HeroImg"
            alt="Gâteau gourmand aux fruits et au chocolat"
            v-progressive-image
            class="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-[#21120e]/35 via-transparent to-[#21120e]/5" />
          <figcaption class="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#fff9f3]/90 px-3 py-2 text-xs font-semibold text-chocolat shadow-lg backdrop-blur-sm sm:bottom-5 sm:left-5">
            <Sparkles aria-hidden="true" class="h-4 w-4 text-caramel" />
            Créations faites avec passion
          </figcaption>
        </figure>

        <div class="absolute -bottom-5 right-3 flex max-w-[230px] items-center gap-3 rounded-2xl border border-[#eee2d5] bg-white p-3 shadow-[0_14px_38px_-18px_rgba(47,29,24,0.4)] sm:-right-4 sm:p-4">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f8eadb] text-caramel">
            <MessageCircle aria-hidden="true" class="h-5 w-5" />
          </span>
          <span>
            <span class="block font-serif text-sm text-chocolat">Une envie particulière ?</span>
            <span class="mt-0.5 block text-[0.65rem] text-chocolat/60">Échangez avec notre atelier</span>
          </span>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
