<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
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
  <section class="bg-[#f5eee6] px-5 py-14 sm:px-10 sm:py-16 lg:px-16">
    <div class="mx-auto max-w-6xl">
      <SectionTitle
        eyebrow="Vos mots nous touchent"
        title="La Parole à Nos Gourmets"
        text="Découvrez les retours de celles et ceux qui ont partagé nos créations."
        align="center"
      />

      <RevealOnScroll v-if="testimonials.length" class="mt-7 md:mt-9">
        <div
          @mouseenter="isHovered = true"
          @mouseleave="isHovered = false"
          @focusin="isFocused = true"
          @focusout="handleFocusOut"
        >
          <div
            id="testimonials-track"
            ref="carousel"
            class="testimonials-track flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth"
            role="region"
            aria-label="Avis de nos clients"
            aria-roledescription="carrousel"
            @scroll.passive="updateCurrentIndex"
          >
            <article
              v-for="(testimonial, index) in testimonials"
              :key="testimonial.id"
              class="group w-full shrink-0 snap-start md:w-[calc((100%-1rem)/2)] xl:w-[calc((100%-2rem)/3)]"
              role="group"
              aria-roledescription="diapositive"
              :aria-label="`${index + 1} sur ${testimonials.length}`"
            >
              <figure class="relative flex h-full min-h-44 flex-col rounded-2xl border border-[#eee5dc] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(47,29,24,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
                <Quote aria-hidden="true" class="h-5 w-5 fill-[#edc99f]/30 text-caramel/75" :stroke-width="1.5" />
                <blockquote class="mt-2 flex-1 text-xs leading-5 text-chocolat/70 sm:text-[0.8rem]">
                  {{ testimonial.text }}
                </blockquote>
                <figcaption class="mt-4 flex items-center gap-2.5">
                  <img
                    v-if="testimonial.picture"
                    :src="testimonial.picture"
                    alt=""
                    v-progressive-image
                    class="h-8 w-8 rounded-full object-cover"
                  >
                  <span
                    v-else
                    aria-hidden="true"
                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7ede3] font-serif text-sm font-semibold text-caramel"
                  >
                    {{ testimonial.author?.charAt(0)?.toUpperCase() || 'A' }}
                  </span>
                  <span class="text-xs font-semibold text-chocolat">{{ testimonial.author }}</span>
                </figcaption>
              </figure>
            </article>
          </div>

          <div class="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat transition hover:bg-caramel hover:text-white"
              :aria-label="manuallyPaused ? 'Reprendre le défilement automatique' : 'Mettre en pause le défilement automatique'"
              @click="toggleAutoplay"
            >
              <Play v-if="manuallyPaused" aria-hidden="true" class="h-3 w-3 fill-current" />
              <Pause v-else aria-hidden="true" class="h-3 w-3 fill-current" />
            </button>
            <div class="flex items-center gap-1.5">
              <button
                v-for="index in pageCount"
                :key="index"
                type="button"
                class="flex h-7 items-center justify-center px-0.5"
                :aria-label="`Afficher les avis à partir de la diapositive ${index}`"
                :aria-current="currentIndex === index - 1 ? 'true' : undefined"
                aria-controls="testimonials-track"
                @click="scrollToIndex(index - 1)"
              >
                <span
                  class="h-1 rounded-full transition-all duration-300"
                  :class="currentIndex === index - 1 ? 'w-5 bg-caramel' : 'w-1.5 bg-caramel/30'"
                />
              </button>
            </div>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat transition hover:bg-caramel hover:text-white"
              aria-label="Avis suivants"
              aria-controls="testimonials-track"
              @click="scrollToIndex(currentIndex + 1)"
            >
              <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              class="sr-only"
              aria-label="Avis précédents"
              aria-controls="testimonials-track"
              @click="scrollToIndex(currentIndex - 1)"
            >
              <ArrowLeft aria-hidden="true" class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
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
