<script setup>
import { computed } from 'vue'
import { ArrowUpRight, BadgeCheck, MessageCircle, Sparkles } from 'lucide-vue-next'
import { useRoute, useRouter } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { whatsappUrl } from '@/composables/useWhatsApp'
import CreationsGrid from '@/components/products/CreationsGrid.vue'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { categories as allCategories } from '@/data/categories'
import { contact } from '@/data/contact'
import { products } from '@/data/products'

useSeo({ title: 'Nos créations' })

const route = useRoute()
const router = useRouter()

const categories = computed(() => {
  const productCategories = new Set(products.map((product) => product.categorySlug))
  return allCategories.filter((category) => productCategories.has(category.slug))
})

const activeCategory = computed(() =>
  categories.value.some((category) => category.slug === route.query.categorie)
    ? route.query.categorie
    : 'all',
)

const visibleProducts = computed(() =>
  activeCategory.value === 'all'
    ? products
    : products.filter((product) => product.categorySlug === activeCategory.value),
)

function setCategory(slug) {
  router.replace({ query: slug === 'all' ? {} : { categorie: slug } })
}

function categoryName(slug) {
  return categories.value.find((category) => category.slug === slug)?.name ?? ''
}
</script>

<template>
  <div class="overflow-hidden bg-[#fff9f3]">
    <section class="bg-[radial-gradient(ellipse_at_55%_0%,#f4e3d1_0%,#f8f1e8_48%,#f8f1e8_100%)] px-5 pb-9 pt-8 sm:px-10 sm:pb-11 lg:px-16">
      <div class="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <p class="inline-flex items-center gap-2 rounded-full bg-[#f3dfc8] px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-[#815127]">
            <Sparkles aria-hidden="true" class="h-3.5 w-3.5" />
            Atelier artisanal · Japoma, Douala
          </p>
          <h1 class="mt-4 font-serif text-3xl leading-tight text-chocolat sm:text-4xl">
            Nos Créations &amp; Délices Gourmands
          </h1>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-chocolat/70">
            Du sucré fondant au salé croustillant, parcourez notre sélection de créations pour vos envies et vos événements. Chaque produit se commande directement auprès de notre atelier.
          </p>
        </div>

        <div class="inline-flex items-center gap-3 justify-self-start rounded-2xl border border-[#eee4da] bg-white px-4 py-3 shadow-sm lg:justify-self-end">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#f8eadb] text-caramel">
            <MessageCircle aria-hidden="true" class="h-5 w-5" />
          </span>
          <span>
            <span class="block font-serif text-base text-chocolat">Commande directe</span>
            <span class="mt-0.5 block text-xs text-chocolat/60">Échange personnalisé sur WhatsApp</span>
          </span>
        </div>
      </div>
    </section>

    <section class="px-5 pb-8 pt-2 sm:px-10 lg:px-16" aria-label="Catalogue des créations">
      <div class="mx-auto max-w-6xl">
        <div class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            :aria-pressed="activeCategory === 'all'"
            class="shrink-0 rounded-full px-4 py-2 text-[0.68rem] font-semibold transition"
            :class="activeCategory === 'all' ? 'bg-[#2f1d18] text-white' : 'bg-[#eee8e0] text-chocolat/75 hover:bg-[#e6d9ca]'"
            @click="setCategory('all')"
          >
            Toutes les créations
          </button>
          <button
            v-for="category in categories"
            :key="category.slug"
            type="button"
            :aria-pressed="activeCategory === category.slug"
            class="shrink-0 rounded-full px-4 py-2 text-[0.68rem] font-semibold transition"
            :class="activeCategory === category.slug ? 'bg-[#2f1d18] text-white' : 'bg-[#eee8e0] text-chocolat/75 hover:bg-[#e6d9ca]'"
            @click="setCategory(category.slug)"
          >
            {{ category.name }}
          </button>
        </div>

        <div class="mt-5">
          <CreationsGrid :products="visibleProducts" :category-name="categoryName" />
        </div>
      </div>
    </section>

    <section class="px-5 pb-10 pt-5 sm:px-10 md:pb-14 lg:px-16">
      <RevealOnScroll class="mx-auto max-w-6xl">
        <div class="grid overflow-hidden rounded-2xl border border-[#65463a] bg-[#432a22] shadow-[0_16px_40px_-24px_rgba(47,29,24,0.65)] md:grid-cols-[1fr_0.48fr]">
          <div class="p-6 text-creme sm:p-8 lg:p-10">
            <p class="inline-flex items-center gap-2 rounded-full bg-caramel/20 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-[#edc99f]">
              <Sparkles aria-hidden="true" class="h-3 w-3" />
              Moments uniques &amp; réceptions
            </p>
            <h2 class="mt-4 max-w-xl font-serif text-2xl leading-tight text-[#f1c99e] sm:text-3xl">
              Commandes sur mesure &amp; grands événements
            </h2>
            <p class="mt-3 max-w-2xl text-sm leading-6 text-creme/70">
              Vous préparez une fête ou une réception ? Contactez-nous pour échanger sur vos envies et les créations adaptées à votre événement.
            </p>
            <div class="mt-5 flex flex-wrap gap-2">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[0.65rem] text-creme/85">
                <BadgeCheck aria-hidden="true" class="h-3.5 w-3.5 text-[#e7b77e]" />
                Échange personnalisé
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[0.65rem] text-creme/85">
                <BadgeCheck aria-hidden="true" class="h-3.5 w-3.5 text-[#e7b77e]" />
                Japoma, Douala
              </span>
            </div>
          </div>

          <div class="flex items-center p-5 pt-0 sm:p-7 md:pl-0">
            <div class="w-full rounded-xl bg-[#5b3e33] p-5 text-creme sm:p-6">
              <h3 class="font-serif text-lg">Discutons de votre projet</h3>
              <p class="mt-2 text-xs leading-5 text-creme/65">
                Faites-nous part de vos idées et obtenez des informations sur les possibilités de commande.
              </p>
              <a
                :href="whatsappUrl()"
                target="_blank"
                rel="noopener"
                class="mt-4 inline-flex w-full items-center justify-between gap-2 rounded-full bg-[#8d5725] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#a56a31]"
              >
                <span class="inline-flex items-center gap-2">
                  <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
                  Nous écrire sur WhatsApp
                </span>
                <ArrowUpRight aria-hidden="true" class="h-4 w-4" />
              </a>
              <p class="mt-2 text-center text-[0.62rem] text-creme/65">{{ contact.phoneDisplay }}</p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>

    <section class="px-5 pb-8 sm:px-10 lg:px-16">
      <div class="mx-auto flex max-w-6xl flex-col gap-3 rounded-xl bg-[#f2ebe3] p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8d8c6] text-caramel">
          <BadgeCheck aria-hidden="true" class="h-5 w-5" />
        </span>
        <div class="flex-1">
          <h2 class="font-serif text-base text-chocolat">Prix &amp; disponibilités sur demande</h2>
          <p class="mt-1 text-xs leading-5 text-chocolat/65">
            Écrivez-nous pour connaître les tarifs, les disponibilités et les modalités de commande de nos créations.
          </p>
        </div>
        <a
          :href="whatsappUrl()"
          target="_blank"
          rel="noopener"
          class="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.65rem] font-semibold text-chocolat transition hover:bg-[#f8e6d4]"
        >
          <MessageCircle aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
          {{ contact.phoneDisplay }}
        </a>
      </div>
    </section>
  </div>
</template>
