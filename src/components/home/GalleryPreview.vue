<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { gallery } from '@/data/gallery'
</script>

<template>
  <section class="bg-[#fffaf4] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p class="eyebrow">Un aperçu de notre univers</p>
          <h2 class="font-serif text-3xl text-chocolat sm:text-4xl">Galerie Gourmande &amp; Ambiance Atelier</h2>
        </div>
        <RouterLink to="/galerie" class="link-underline inline-flex items-center gap-1.5 text-xs font-semibold text-caramel">
          Voir la galerie complète
          <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
        </RouterLink>
      </div>

      <div class="mt-7 grid grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[145px] md:grid-cols-6">
        <RevealOnScroll
          v-for="(item, index) in gallery.slice(0, 6)"
          :key="item.id"
          :delay="(index % 3) * 70"
          class="h-full"
          :class="index === 0 ? 'col-span-2 aspect-[16/9] md:col-span-4 md:row-span-2 md:aspect-auto' : 'aspect-[4/3] md:col-span-2 md:aspect-auto'"
        >
          <RouterLink
            to="/galerie"
            class="group relative block h-full overflow-hidden rounded-2xl bg-beige shadow-[0_8px_24px_-16px_rgba(47,29,24,0.42)]"
            :aria-label="`Découvrir la galerie : ${item.alt}`"
          >
            <img
              :src="item.src"
              :alt="item.alt"
              v-progressive-image
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            >
            <span aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#21120e]/60 via-transparent to-transparent" />
            <span class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white sm:bottom-4 sm:left-4">
              <span class="font-serif text-sm leading-tight sm:text-base">{{ item.alt }}</span>
              <ArrowRight aria-hidden="true" class="h-4 w-4 shrink-0 text-[#f1c99e] transition group-hover:translate-x-1" />
            </span>
          </RouterLink>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>
