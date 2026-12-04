<script setup>
import { MessageCircle } from 'lucide-vue-next'
import { whatsappUrl } from '@/composables/useWhatsApp'
import { categories } from '@/data/categories'

defineProps({
  items: { type: Array, required: true },
})
defineEmits(['open'])

function cardLayout(index, total) {
  if (total >= 8) {
    if (index === 0) return 'xl:col-span-5'
    if (index === 1) return 'xl:col-span-7'
    if (index < 5) return 'xl:col-span-4'
    if (index < 7) return 'xl:col-span-6'
    return 'xl:col-span-12'
  }
  if (total === 1) return 'sm:col-span-2 xl:col-span-12'
  if (total === 2) return 'xl:col-span-6'
  if (total === 4) return 'xl:col-span-6'
  if (index < 2) return index === 0 ? 'xl:col-span-5' : 'xl:col-span-7'
  if (total === 5 || total === 3) return 'xl:col-span-4'
  return 'xl:col-span-6'
}

function cardHeight(index, total) {
  if (total >= 8) {
    if (index < 2) return 'xl:h-[280px]'
    if (index < 5) return 'xl:h-[330px]'
    if (index < 7) return 'xl:h-[270px]'
    return 'xl:h-[250px]'
  }
  if (total === 5 && index < 2) return 'xl:h-[280px]'
  if (total === 5 && index >= 2) return 'xl:h-[330px]'
  return 'xl:h-[280px]'
}

function categoryFor(slug) {
  return categories.find((category) => category.slug === slug)
}
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-12">
    <article
      v-for="(item, index) in items"
      :key="item.id"
      class="group relative isolate aspect-[4/3] overflow-hidden rounded-xl bg-beige text-left shadow-[0_8px_24px_-12px_rgba(47,29,24,0.42)] transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-14px_rgba(47,29,24,0.5)] sm:aspect-[5/4] xl:aspect-auto"
      :class="[cardLayout(index, items.length), cardHeight(index, items.length)]"
    >
      <img
        :src="item.src"
        :alt="item.alt"
        v-progressive-image
        loading="lazy"
        decoding="async"
        class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
      >
      <span aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#21120e]/90 via-[#21120e]/35 to-[#21120e]/5" />

      <button
        type="button"
        class="absolute inset-0 z-0 cursor-zoom-in"
        :aria-label="`Agrandir : ${item.alt}`"
        @click="$emit('open', index)"
      />

      <span class="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-[#fff5e9]/95 px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-chocolat shadow-sm sm:left-4 sm:top-4">
        {{ item.badge ?? categoryFor(item.category)?.name ?? item.category }}
      </span>

      <div class="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 text-white sm:p-5">
        <p class="mb-1 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-[#edbd83] sm:text-[0.62rem]">
          {{ item.eyebrow ?? 'Création gourmande' }}
        </p>
        <h2 class="font-serif text-lg leading-tight sm:text-xl lg:text-2xl">{{ item.alt }}</h2>
        <p class="mt-1.5 line-clamp-2 max-w-2xl text-[0.65rem] leading-relaxed text-white/85 sm:text-xs">
          {{ item.description ?? categoryFor(item.category)?.short ?? item.alt }}
        </p>

        <a
          :href="whatsappUrl(item.alt)"
          target="_blank"
          rel="noopener"
          class="pointer-events-auto mt-3 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-full bg-[#8d5725] px-4 py-2 text-[0.65rem] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.35)] transition duration-200 hover:bg-[#a56a31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1c99e] sm:text-xs"
          :aria-label="`Demander ${item.alt} sur WhatsApp`"
        >
          <MessageCircle aria-hidden="true" class="h-3.5 w-3.5 shrink-0" />
          Je veux ce modèle sur WhatsApp
        </a>
      </div>
    </article>
  </div>
</template>
