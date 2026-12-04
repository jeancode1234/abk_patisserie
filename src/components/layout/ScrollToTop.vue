<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowUp } from 'lucide-vue-next'

const scrollProgress = ref(0)
const isVisible = ref(false)
const circleCircumference = 100.53
const progressOffset = computed(() => circleCircumference * (1 - scrollProgress.value / 100))

function updateScrollProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight

  isVisible.value = scrollTop > 280
  scrollProgress.value = scrollableHeight > 0
    ? Math.min(100, Math.round((scrollTop / scrollableHeight) * 100))
    : 0
}

function scrollToTop() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
}

onMounted(() => {
  updateScrollProgress()
  window.addEventListener('scroll', updateScrollProgress, { passive: true })
  window.addEventListener('resize', updateScrollProgress, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-3 opacity-0"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="translate-y-2 opacity-0"
  >
    <button
      v-if="isVisible"
      type="button"
      class="group fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] left-1/2 z-[45] inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full border border-[#ead9c8] bg-[#fffaf4]/95 py-1.5 pl-2 pr-4 text-[0.68rem] font-semibold text-[#482c25] shadow-[0_12px_30px_-12px_rgba(47,29,24,0.42)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[#d8b58f] hover:bg-white hover:shadow-[0_16px_34px_-12px_rgba(47,29,24,0.48)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c58b55] active:translate-y-0"
      aria-label="Retour en haut de la page"
      title="Retour en haut"
      @click="scrollToTop"
    >
      <span class="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#f5e9dc] text-[#815127] transition duration-300 group-hover:bg-[#8d5725] group-hover:text-white">
        <svg
          aria-hidden="true"
          class="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 36 36"
        >
          <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" stroke-opacity="0.14" stroke-width="1.5" />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.5"
            :stroke-dasharray="circleCircumference"
            :stroke-dashoffset="progressOffset"
            class="transition-[stroke-dashoffset] duration-200"
          />
        </svg>
        <ArrowUp aria-hidden="true" class="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
      <span>Retour en haut</span>
    </button>
  </Transition>
</template>
