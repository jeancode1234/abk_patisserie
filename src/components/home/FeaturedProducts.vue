<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { products } from '@/data/products'
import { categories } from '@/data/categories'

const featured = products.filter((product) => product.featured)

function categoryName(slug) {
  return categories.find((category) => category.slug === slug)?.name ?? ''
}
</script>

<template>
  <section class="bg-[#fffaf4] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p class="eyebrow">Sélection artisanale</p>
          <h2 class="font-serif text-3xl text-chocolat sm:text-4xl">Les Coups de Cœur du Moment</h2>
        </div>
        <RouterLink to="/creations" class="link-underline text-xs font-semibold text-caramel">
          Découvrir toutes les créations
        </RouterLink>
      </div>

      <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <RevealOnScroll v-for="(product, index) in featured" :key="product.id" :delay="(index % 4) * 70">
          <article class="group h-full overflow-hidden rounded-2xl border border-[#eee5dc] bg-white shadow-[0_8px_24px_-18px_rgba(47,29,24,0.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(47,29,24,0.4)]">
            <RouterLink :to="`/creations/${product.id}`" :aria-label="`Voir ${product.name}`" class="relative block aspect-[4/3] overflow-hidden bg-beige">
              <img
                :src="product.image"
                :alt="product.name"
                v-progressive-image
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              >
              <span class="absolute left-3 top-3 rounded-full bg-[#fff9f3]/95 px-3 py-1 text-[0.58rem] font-semibold text-chocolat shadow-sm">
                {{ categoryName(product.categorySlug) }}
              </span>
            </RouterLink>
            <div class="p-4">
              <p class="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-caramel">
                {{ product.price || 'Prix sur demande' }}
              </p>
              <h3 class="mt-1.5 font-serif text-base leading-snug text-chocolat">
                <RouterLink :to="`/creations/${product.id}`" class="transition hover:text-caramel">
                  {{ product.name }}
                </RouterLink>
              </h3>
              <p class="mt-1.5 line-clamp-2 min-h-10 text-xs leading-5 text-chocolat/65">{{ product.description }}</p>
              <RouterLink
                :to="`/creations/${product.id}`"
                class="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f5eee7] px-3 py-2 text-[0.65rem] font-semibold text-chocolat transition hover:bg-[#ead9c5]"
              >
                Voir la création
                <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
              </RouterLink>
            </div>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>
