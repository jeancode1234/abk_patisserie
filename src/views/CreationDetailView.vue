<script setup>
import { computed } from 'vue'
import { ArrowLeft, ArrowRight, BadgeCheck, MapPin, MessageCircle, Sparkles } from 'lucide-vue-next'
import { RouterLink, useRoute } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { whatsappUrl } from '@/composables/useWhatsApp'
import CreationsGrid from '@/components/products/CreationsGrid.vue'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { categories } from '@/data/categories'
import { contact } from '@/data/contact'
import { products } from '@/data/products'

const route = useRoute()
const creation = computed(() => products.find((item) => item.id === route.params.id))

const categoryName = (slug) => categories.find((category) => category.slug === slug)?.name ?? ''
const relatedCreations = computed(() => {
  if (!creation.value) return []

  const sameCategory = products.filter(
    (item) => item.id !== creation.value.id && item.categorySlug === creation.value.categorySlug,
  )

  return sameCategory.length
    ? sameCategory
    : products.filter((item) => item.id !== creation.value.id).slice(0, 3)
})

useSeo({
  title: computed(() => creation.value?.name ?? 'Création introuvable'),
  description: computed(() => creation.value?.description ?? 'Découvrez les créations artisanales d’Amuses Bouches de Kloé.'),
})
</script>

<template>
  <div v-if="creation" class="overflow-hidden bg-[#fff9f3]">
    <section class="bg-[radial-gradient(ellipse_at_55%_0%,#f4e3d1_0%,#fbf6ef_55%,#fff9f3_100%)] px-5 pb-10 pt-8 sm:px-10 sm:pb-14 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <RouterLink
          :to="{ name: 'creations', query: { categorie: creation.categorySlug } }"
          class="inline-flex items-center gap-2 text-xs font-semibold text-chocolat/65 transition hover:text-caramel"
        >
          <ArrowLeft aria-hidden="true" class="h-4 w-4" />
          Retour aux créations
        </RouterLink>

        <div class="mt-6 grid items-center gap-8 md:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <RevealOnScroll class="relative">
            <div aria-hidden="true" class="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-caramel/20 via-transparent to-rose/25 blur-xl" />
            <figure class="group relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white bg-beige shadow-[0_20px_55px_-25px_rgba(47,29,24,0.42)] sm:rounded-[1.75rem]">
              <img
                :src="creation.image"
                :alt="creation.name"
                v-progressive-image
                class="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              >
              <span class="absolute left-4 top-4 rounded-full bg-[#fff9f3]/95 px-3 py-1.5 text-[0.62rem] font-semibold text-chocolat shadow-sm">
                {{ categoryName(creation.categorySlug) }}
              </span>
            </figure>
          </RevealOnScroll>

          <RevealOnScroll :delay="120">
            <p class="inline-flex items-center gap-2 rounded-full bg-[#f3dfc8] px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.13em] text-[#815127]">
              <Sparkles aria-hidden="true" class="h-3.5 w-3.5" />
              Création artisanale
            </p>
            <p class="eyebrow mt-5">{{ categoryName(creation.categorySlug) }}</p>
            <h1 class="font-serif text-3xl leading-tight text-chocolat sm:text-4xl lg:text-5xl">
              {{ creation.name }}
            </h1>
            <p class="mt-4 text-sm leading-6 text-chocolat/70 sm:text-base sm:leading-7">
              {{ creation.description }}
            </p>

            <div class="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#eee4da] bg-white/80 p-4">
              <div>
                <p class="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-chocolat/55">Tarif</p>
                <p class="mt-1 font-serif text-xl text-caramel">{{ creation.price || 'Sur demande' }}</p>
              </div>
              <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7ede3] text-caramel">
                <BadgeCheck aria-hidden="true" class="h-5 w-5" />
              </span>
            </div>

            <div class="mt-5 space-y-3 text-xs text-chocolat/70">
              <p class="flex items-center gap-2">
                <MapPin aria-hidden="true" class="h-4 w-4 text-caramel" />
                Atelier à {{ contact.address }}
              </p>
              <p class="flex items-center gap-2">
                <MessageCircle aria-hidden="true" class="h-4 w-4 text-caramel" />
                Prix et disponibilités communiqués sur demande
              </p>
            </div>

            <a
              :href="whatsappUrl(creation.name)"
              target="_blank"
              rel="noopener"
              class="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#8d5725] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#a56a31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel sm:w-auto"
            >
              <MessageCircle aria-hidden="true" class="h-4 w-4" />
              Commander cette création sur WhatsApp
              <ArrowRight aria-hidden="true" class="h-4 w-4" />
            </a>
            <p class="mt-3 text-xs text-chocolat/55">
              {{ contact.phoneDisplay }} · Le nom de la création sera ajouté à votre message.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section v-if="relatedCreations.length" class="px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="eyebrow">À découvrir également</p>
            <h2 class="font-serif text-2xl text-chocolat sm:text-3xl">D’autres créations gourmandes</h2>
          </div>
          <RouterLink to="/creations" class="text-xs font-semibold text-caramel hover:underline">
            Toutes les créations
          </RouterLink>
        </div>
        <CreationsGrid :products="relatedCreations" :category-name="categoryName" />
      </div>
    </section>
  </div>

  <section v-else class="min-h-[55vh] bg-[#fff9f3] px-5 py-20 sm:px-10">
    <div class="mx-auto max-w-3xl text-center">
      <p class="eyebrow">Création introuvable</p>
      <h1 class="font-serif text-3xl text-chocolat sm:text-4xl">Cette création n’est pas disponible</h1>
      <p class="mt-3 text-sm text-chocolat/65">
        Elle a peut-être été retirée. Parcourez les créations actuellement proposées par notre atelier.
      </p>
      <RouterLink to="/creations" class="btn mt-6 gap-2">
        <ArrowLeft aria-hidden="true" class="h-4 w-4" />
        Voir toutes les créations
      </RouterLink>
    </div>
  </section>
</template>
