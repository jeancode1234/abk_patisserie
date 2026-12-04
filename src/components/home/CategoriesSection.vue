<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import PhotoBox from '@/components/ui/PhotoBox.vue'
import { categories } from '@/data/categories'

const featuredCategories = categories.filter((category) => category.slug !== 'autres')
</script>

<template>
  <section class="bg-[#fffaf4] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p class="eyebrow">Le goût de l’artisanat</p>
          <h2 class="font-serif text-3xl text-chocolat sm:text-4xl">Nos Spécialités Gourmandes</h2>
          <p class="mt-2 max-w-xl text-sm leading-6 text-chocolat/65">
            Découvrez nos créations sucrées et salées, préparées avec soin pour toutes vos envies.
          </p>
        </div>
        <RouterLink to="/creations" class="link-underline text-xs font-semibold text-caramel">
          Toutes nos créations
        </RouterLink>
      </div>

      <div class="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <RevealOnScroll
          v-for="(category, index) in featuredCategories"
          :key="category.slug"
          :delay="(index % 3) * 70"
        >
          <RouterLink
            :to="{ path: '/creations', query: { categorie: category.slug } }"
            class="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee5dc] bg-white shadow-[0_8px_24px_-18px_rgba(47,29,24,0.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-20px_rgba(47,29,24,0.4)]"
          >
            <div class="relative">
              <PhotoBox :src="category.image" :alt="category.name" ratio="aspect-[16/8]" class="!rounded-none" />
              <span class="absolute bottom-3 left-3 rounded-full bg-[#fff9f3]/95 px-3 py-1 text-[0.58rem] font-semibold text-chocolat shadow-sm">
                {{ category.name }}
              </span>
            </div>
            <div class="flex flex-1 items-end justify-between gap-3 p-4">
              <div>
                <h3 class="font-serif text-lg leading-tight text-chocolat">{{ category.name }}</h3>
                <p class="mt-1.5 line-clamp-2 text-xs leading-5 text-chocolat/65">{{ category.short }}</p>
              </div>
              <span class="mb-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7ede3] text-caramel transition group-hover:bg-caramel group-hover:text-white">
                <ArrowRight aria-hidden="true" class="h-4 w-4" />
              </span>
            </div>
          </RouterLink>
        </RevealOnScroll>
      </div>
    </div>
  </section>
</template>
