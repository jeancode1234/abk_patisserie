<script setup>
import { MapPin, MessageCircle, Tag } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { whatsappUrl } from '@/composables/useWhatsApp'

defineProps({
  products: { type: Array, required: true },
  categoryName: { type: Function, required: true },
})
</script>

<template>
  <div v-if="products.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <article
      v-for="product in products"
      :key="product.id"
      class="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#eee5dc] bg-white shadow-[0_8px_24px_-16px_rgba(47,29,24,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-20px_rgba(47,29,24,0.38)]"
    >
      <RouterLink
        :to="`/creations/${product.id}`"
        class="relative block aspect-[4/3] overflow-hidden bg-beige"
        :aria-label="`Voir la création : ${product.name}`"
      >
        <img
          :src="product.image"
          :alt="product.name"
          v-progressive-image
          loading="lazy"
          decoding="async"
          class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        >
        <span aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#21120e]/35 via-transparent to-[#21120e]/5" />
        <span class="absolute left-3 top-3 rounded-full bg-[#fff4e7]/95 px-3 py-1 text-[0.6rem] font-semibold text-chocolat shadow-sm">
          {{ categoryName(product.categorySlug) }}
        </span>
        <span class="absolute bottom-3 right-3 rounded-full bg-[#2f1d18]/85 px-3 py-1 text-[0.6rem] font-semibold text-white shadow-sm backdrop-blur-sm">
          {{ product.price || 'Sur commande' }}
        </span>
      </RouterLink>

      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <p class="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-caramel">
          {{ categoryName(product.categorySlug) }}
        </p>
        <h2 class="mt-2 font-serif text-xl leading-snug text-chocolat">
          <RouterLink :to="`/creations/${product.id}`" class="transition hover:text-caramel">
            {{ product.name }}
          </RouterLink>
        </h2>
        <p class="mt-2 flex-1 text-sm leading-relaxed text-chocolat/70">
          {{ product.description }}
        </p>

        <div class="mt-4 flex items-center justify-between gap-2 border-t border-[#f0e8df] pt-3 text-[0.65rem] text-chocolat/60">
          <span class="inline-flex items-center gap-1.5">
            <Tag aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
            {{ product.price || 'Prix sur demande' }}
          </span>
          <span class="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
            Japoma, Douala
          </span>
        </div>

        <a
          :href="whatsappUrl(product.name)"
          target="_blank"
          rel="noopener"
          class="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#8d5725] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#a56a31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
        >
          <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
          Commander sur WhatsApp
        </a>
      </div>
    </article>
  </div>

  <p v-else class="rounded-2xl border border-dashed border-caramel/40 bg-white/70 p-10 text-center text-sm text-chocolat/75">
    Aucune création dans cette catégorie pour le moment.
  </p>
</template>
