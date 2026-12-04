<script setup>
import { computed, ref } from 'vue'
import { ArrowUpRight, Camera, MessageCircle, Sparkles } from 'lucide-vue-next'
import { useSeo } from '@/composables/useSeo'
import GalleryGrid from '@/components/gallery/GalleryGrid.vue'
import ImageLightbox from '@/components/gallery/ImageLightbox.vue'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import ScrollCount from '@/components/ui/ScrollCount.vue'
import { whatsappUrl } from '@/composables/useWhatsApp'
import { contact } from '@/data/contact'
import { categories as allCategories } from '@/data/categories'
import { gallery } from '@/data/gallery'

useSeo({ title: 'Galerie gourmande' })

const filter = ref('all')
const lightboxIndex = ref(null)

const categories = computed(() => {
  const usedCategories = new Set(gallery.map((item) => item.category))
  return allCategories.filter((category) => usedCategories.has(category.slug))
})

const visible = computed(() =>
  filter.value === 'all' ? gallery : gallery.filter((item) => item.category === filter.value),
)

const categoryCount = new Set(gallery.map((item) => item.category)).size
</script>

<template>
  <div class="overflow-hidden bg-[#fff9f3]">
    <section class="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#f4dfc9_0%,#fbf2e8_42%,#fff9f3_78%)] px-5 pb-12 pt-14 sm:px-10 sm:pb-16 sm:pt-20 lg:px-16">
      <div aria-hidden="true" class="pointer-events-none absolute -left-32 top-12 -z-10 h-80 w-80 rounded-full bg-rose/20 blur-3xl" />
      <div aria-hidden="true" class="pointer-events-none absolute -right-36 top-0 -z-10 h-96 w-96 rounded-full bg-caramel/10 blur-3xl" />

      <div class="mx-auto max-w-4xl text-center">
        <p class="inline-flex items-center gap-2 rounded-full border border-caramel/15 bg-white/70 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-chocolat/75 shadow-sm">
          <Sparkles aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
          Portfolio culinaire &amp; gourmand
        </p>

        <h1 class="mx-auto mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.12] text-chocolat sm:text-5xl md:text-6xl">
          Notre galerie
          <span class="text-caramel">gourmande</span>
          en images
        </h1>
        <p class="mx-auto mt-5 max-w-2xl text-sm leading-7 text-chocolat/70 sm:text-base">
          Découvrez nos créations sucrées et salées, imaginées avec soin pour vos moments de fête et vos envies gourmandes à Japoma, Douala.
        </p>

        <div class="mx-auto mt-9 grid max-w-2xl grid-cols-3 divide-x divide-caramel/20">
          <div class="px-2 py-1 sm:px-5">
            <p class="font-serif text-2xl text-caramel sm:text-3xl"><ScrollCount :value="gallery.length" :pad-length="2" /></p>
            <p class="mt-1 text-[0.6rem] font-semibold uppercase leading-tight tracking-[0.12em] text-chocolat/60 sm:text-xs">
              Photos en galerie
            </p>
          </div>
          <div class="px-2 py-1 sm:px-5">
            <p class="font-serif text-2xl text-caramel sm:text-3xl"><ScrollCount :value="categoryCount" :pad-length="2" /></p>
            <p class="mt-1 text-[0.6rem] font-semibold uppercase leading-tight tracking-[0.12em] text-chocolat/60 sm:text-xs">
              Familles gourmandes
            </p>
          </div>
          <div class="px-2 py-1 sm:px-5">
            <p class="font-serif text-base leading-tight text-caramel sm:text-xl">Japoma</p>
            <p class="mt-1 text-[0.6rem] font-semibold uppercase leading-tight tracking-[0.12em] text-chocolat/60 sm:text-xs">
              Douala, Cameroun
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="px-5 pb-16 sm:px-10 md:pb-24 lg:px-16" aria-label="Galerie photos">
      <div class="mx-auto max-w-6xl">
        <div class="flex justify-center">
          <div class="flex max-w-full flex-wrap justify-center gap-2">
            <button
              type="button"
              :aria-pressed="filter === 'all'"
              class="rounded-full px-4 py-2 text-xs font-semibold transition duration-200 sm:px-5"
              :class="filter === 'all' ? 'bg-[#2f1d18] text-white shadow-sm' : 'bg-[#eee8e0] text-chocolat/75 hover:bg-[#e6d9ca] hover:text-chocolat'"
              @click="filter = 'all'"
            >
              Toutes les photos
            </button>
            <button
              v-for="category in categories"
              :key="category.slug"
              type="button"
              :aria-pressed="filter === category.slug"
              class="rounded-full px-4 py-2 text-xs font-semibold transition duration-200 sm:px-5"
              :class="filter === category.slug ? 'bg-[#2f1d18] text-white shadow-sm' : 'bg-[#eee8e0] text-chocolat/75 hover:bg-[#e6d9ca] hover:text-chocolat'"
              @click="filter = category.slug"
            >
              {{ category.name }}
            </button>
          </div>
        </div>

        <div class="mt-8 sm:mt-10">
          <GalleryGrid :items="visible" @open="(index) => (lightboxIndex = index)" />
          <p
            v-if="!visible.length"
            class="rounded-3xl border border-dashed border-caramel/40 bg-white/60 p-10 text-center text-chocolat/75"
          >
            Aucune photo dans cette catégorie pour le moment.
          </p>
        </div>
      </div>
    </section>

    <section class="px-5 pb-16 sm:px-10 md:pb-24 lg:px-16">
      <RevealOnScroll class="mx-auto max-w-6xl">
        <div class="grid overflow-hidden rounded-[2rem] border border-[#65463a] bg-[#3b241d] shadow-[0_24px_70px_-35px_rgba(47,29,24,0.65)] md:grid-cols-[1.35fr_0.85fr]">
          <div class="p-7 text-creme sm:p-10 lg:p-14">
            <p class="inline-flex items-center gap-2 rounded-full bg-caramel/20 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.13em] text-[#edc99f]">
              <Sparkles aria-hidden="true" class="h-3.5 w-3.5" />
              Création personnalisée
            </p>
            <h2 class="mt-5 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              Une idée à célébrer ?
              <span class="text-[#e7b77e]">Imaginons-la ensemble.</span>
            </h2>
            <p class="mt-4 max-w-xl text-sm leading-7 text-creme/70 sm:text-base">
              Anniversaire, réception ou simple envie gourmande : partagez votre projet avec nous et parlons de la création qui vous ressemble.
            </p>
            <p class="mt-6 text-xs font-medium tracking-wide text-creme/55">
              {{ contact.address }}
            </p>
          </div>

          <div class="flex items-center p-6 pt-0 sm:p-8 md:py-10 md:pl-0">
            <div class="w-full rounded-2xl bg-[#fffaf4] p-6 text-center shadow-xl sm:p-8">
              <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f7e4d1] text-caramel">
                <Camera aria-hidden="true" class="h-5 w-5" />
              </span>
              <h3 class="mt-4 font-serif text-xl text-chocolat">Parlons de votre projet</h3>
              <p class="mx-auto mt-2 max-w-xs text-xs leading-5 text-chocolat/65">
                Décrivez-nous vos envies et échangeons sur les possibilités.
              </p>
              <a
                :href="whatsappUrl()"
                target="_blank"
                rel="noopener"
                class="btn mt-5 w-full gap-2 px-4 py-3 text-sm"
              >
                <MessageCircle aria-hidden="true" class="h-4 w-4" />
                Nous écrire sur WhatsApp
                <ArrowUpRight aria-hidden="true" class="h-4 w-4" />
              </a>
              <p class="mt-3 text-[0.65rem] text-chocolat/55">{{ contact.phoneDisplay }}</p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>

    <ImageLightbox v-model:index="lightboxIndex" :items="visible" />
  </div>
</template>
