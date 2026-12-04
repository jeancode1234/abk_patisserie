<script setup>
import { computed, onMounted, onUnmounted, ref, nextTick } from 'vue'
import { ArrowLeft, ArrowRight, Pause, Play, Quote } from 'lucide-vue-next'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { testimonials } from '@/data/testimonials'

const carousel = ref(null)
const currentIndex = ref(0)
const visibleCards = ref(1)
const manuallyPaused = ref(false)
const isHovered = ref(false)
const isFocused = ref(false)
const reducedMotion = ref(false)

const maxIndex = computed(() => Math.max(0, testimonials.length - visibleCards.value))
const pageCount = computed(() => maxIndex.value + 1)
const isAutoplayPaused = computed(() => manuallyPaused.value || isHovered.value || isFocused.value)

let autoplayTimer

function scrollToIndex(index, behavior = 'smooth') {
  const lastIndex = maxIndex.value
  const targetIndex = ((index % (lastIndex + 1)) + lastIndex + 1) % (lastIndex + 1)
  const card = carousel.value?.children[targetIndex]

  currentIndex.value = targetIndex
  if (card) {
    carousel.value.scrollTo({
      left: card.offsetLeft,
      behavior: reducedMotion.value ? 'auto' : behavior,
    })
  }
}

function updateCurrentIndex() {
  if (!carousel.value?.children.length) return

  const scrollPosition = carousel.value.scrollLeft
  const cards = Array.from(carousel.value.children)
  currentIndex.value = cards.reduce((closestIndex, card, index) => {
    const closestCard = cards[closestIndex]
    return Math.abs(card.offsetLeft - scrollPosition) < Math.abs(closestCard.offsetLeft - scrollPosition)
      ? index
      : closestIndex
  }, 0)
}

async function updateLayout() {
  visibleCards.value = window.innerWidth >= 1280 ? 3 : window.innerWidth >= 768 ? 2 : 1
  currentIndex.value = Math.min(currentIndex.value, maxIndex.value)
  await nextTick()
  scrollToIndex(currentIndex.value, 'auto')
}

function handleFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    isFocused.value = false
  }
}

function toggleAutoplay() {
  manuallyPaused.value = !manuallyPaused.value
}

onMounted(() => {
  reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  manuallyPaused.value = reducedMotion.value
  window.addEventListener('resize', updateLayout)
  updateLayout()

  autoplayTimer = window.setInterval(() => {
    if (!isAutoplayPaused.value && !document.hidden && testimonials.length > visibleCards.value) {
      scrollToIndex(currentIndex.value >= maxIndex.value ? 0 : currentIndex.value + 1)
    }
  }, 6500)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateLayout)
  window.clearInterval(autoplayTimer)
})
</script>

<template>
  <section class="section ">
    <div aria-hidden="true" class="pointer-events-none absolute -right-24 top-0 -z-10 h-80 w-80 rounded-full bg-caramel/10 blur-3xl" />

    <div class="relative mx-auto w-full container">
      <SectionTitle
        eyebrow="Témoignages"
        title="Ce que disent nos clients"
        align="center"
      />

      <RevealOnScroll v-if="testimonials.length" class="mt-12 md:mt-16">
        <div
          class=" p-4 sm:p-7 md:p-9 overflow-hidden"
          @mouseenter="isHovered = true"
          @mouseleave="isHovered = false"
          @focusin="isFocused = true"
          @focusout="handleFocusOut"
        >
          <div
            id="testimonials-track"
            ref="carousel"
            class="testimonials-track flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
            role="region"
            aria-label="Avis de nos clients"
            aria-roledescription="carrousel"
            @scroll.passive="updateCurrentIndex"
          >
            <article
              v-for="(testimonial, index) in testimonials"
              :key="testimonial.id"
              class="group w-full shrink-0 snap-start md:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-3rem)/3)]"
              role="group"
              aria-roledescription="diapositive"
              :aria-label="`${index + 1} sur ${testimonials.length}`"
            >
              <figure class="relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl border border-caramel/10 bg-white p-7 shadow-[0_12px_36px_-24px_rgba(72,44,37,0.34)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(72,44,37,0.38)] sm:p-8">
                <Quote
                  aria-hidden="true"
                  class="absolute right-7 top-7 h-10 w-10 rotate-180 text-caramel/20 transition duration-500 group-hover:rotate-0 group-hover:text-caramel/40"
                  :stroke-width="1.5"
                />

                <blockquote class="relative flex-1 pr-5 pt-4 font-serif text-lg leading-relaxed text-chocolat/90 sm:text-xl">
                   {{ testimonial.text }}
                </blockquote>

                <figcaption class="mt-8 flex items-center gap-4 border-t border-beige/70 pt-5">
                  <img
                    v-if="testimonial.picture"
                    :src="testimonial.picture"
                    alt=""
                    class="h-12 w-12 rounded-full object-cover ring-2 ring-caramel/15"
                  >
                  <span
                    v-else
                    aria-hidden="true"
                    class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-beige to-[#f7ede2] font-serif text-lg font-semibold text-caramel ring-2 ring-caramel/15"
                  >
                    {{ testimonial.author?.charAt(0)?.toUpperCase() || 'A' }}
                  </span>
                  <span class="text-sm font-semibold tracking-wide text-chocolat">
                    {{ testimonial.author }}
                  </span>
                </figcaption>
              </figure>
            </article>
          </div>

          <div class="mt-7 flex flex-wrap items-center justify-between gap-5 border-t border-caramel/10 pt-5">
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-2">
                <button
                  v-for="index in pageCount"
                  :key="index"
                  type="button"
                  class="group flex h-8 items-center justify-center"
                  :aria-label="`Afficher la diapositive ${index}`"
                  :aria-current="currentIndex === index - 1 ? 'true' : undefined"
                  aria-controls="testimonials-track"
                  @click="scrollToIndex(index - 1)"
                >
                  <span
                    class="h-1 rounded-full transition-all duration-300"
                    :class="currentIndex === index - 1 ? 'w-8 bg-caramel' : 'w-2 bg-caramel/25 group-hover:bg-caramel/55'"
                  />
                </button>
              </div>
              <span class="text-xs font-medium tabular-nums tracking-widest text-chocolat/55">
                <span class="text-caramel">{{ String(currentIndex + 1).padStart(2, '0') }}</span>
                <span aria-hidden="true"> / {{ String(pageCount).padStart(2, '0') }}</span>
              </span>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                class="flex h-11 w-11 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat transition hover:border-caramel hover:bg-caramel hover:text-white"
                :aria-label="manuallyPaused ? 'Reprendre le défilement automatique' : 'Mettre en pause le défilement automatique'"
                @click="toggleAutoplay"
              >
                <Play v-if="manuallyPaused" aria-hidden="true" class="h-4 w-4 fill-current" />
                <Pause v-else aria-hidden="true" class="h-4 w-4 fill-current" />
              </button>
              <button
                type="button"
                class="flex h-11 w-11 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat transition hover:border-caramel hover:bg-caramel hover:text-white"
                aria-label="Avis précédent"
                aria-controls="testimonials-track"
                @click="scrollToIndex(currentIndex - 1)"
              >
                <ArrowLeft aria-hidden="true" class="h-4 w-4" />
              </button>
              <button
                type="button"
                class="flex h-11 w-11 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat transition hover:border-caramel hover:bg-caramel hover:text-white"
                aria-label="Avis suivant"
                aria-controls="testimonials-track"
                @click="scrollToIndex(currentIndex + 1)"
              >
                <ArrowRight aria-hidden="true" class="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll
        v-else
        class="mx-auto mt-12 max-w-xl rounded-3xl border border-dashed border-caramel/40 bg-white/70 p-8 text-center"
      >
        <p class="text-chocolat/80">Les avis de nos clients seront publiés ici dès qu'ils seront recueillis.</p>
      </RevealOnScroll>
    </div>
  </section>
</template>

<style scoped>
.testimonials-track {
  scrollbar-width: none;
}

.testimonials-track::-webkit-scrollbar {
  display: none;
}
</style>
