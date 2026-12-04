<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowUpRight, CakeSlice, Menu, MessageCircle, X } from 'lucide-vue-next'
import { whatsappUrl } from '@/composables/useWhatsApp'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/creations', label: 'Nos créations' },
  { to: '/services', label: 'Services' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/contact', label: 'Contact' },
]

const open = ref(false)
const compact = ref(false)
const scrollProgress = ref(0)
const route = useRoute()

function isActive(link) {
  return link.to === '/'
    ? route.path === '/'
    : route.path === link.to || route.path.startsWith(`${link.to}/`)
}

function updateScrollState() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
  compact.value = scrollTop > 24
  scrollProgress.value = scrollableHeight > 0
    ? Math.min(100, Math.round((scrollTop / scrollableHeight) * 100))
    : 0
}

watch(() => route.fullPath, () => {
  open.value = false
  window.requestAnimationFrame(updateScrollState)
})

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', updateScrollState, { passive: true })
  window.addEventListener('resize', updateScrollState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrollState)
  window.removeEventListener('resize', updateScrollState)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-[#e9ded2]/80 bg-[#fffaf4]/90 pt-[env(safe-area-inset-top,0px)] backdrop-blur-xl transition-shadow duration-300"
    :class="compact ? 'shadow-[0_8px_28px_-18px_rgba(47,29,24,0.55)]' : 'shadow-[0_6px_28px_-20px_rgba(47,29,24,0.42)]'"
  >
    <nav
      class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-300 ease-out sm:px-8 lg:px-10"
      :class="compact ? 'h-[64px]' : 'h-[76px]'"
      aria-label="Navigation principale"
    >
      <RouterLink to="/" class="group inline-flex shrink-0 items-center gap-2.5" aria-label="Amuses Bouches de Kloé, accueil">
        <span
          class="flex items-center justify-center rounded-full border border-caramel/20 bg-white text-caramel shadow-sm transition-[height,width,transform,box-shadow] duration-300 group-hover:rotate-[-6deg] group-hover:shadow-md"
          :class="compact ? 'h-9 w-9' : 'h-10 w-10'"
        >
          <CakeSlice aria-hidden="true" class="h-[19px] w-[19px]" :stroke-width="1.7" />
        </span>
        <span class="leading-tight">
          <span class="block font-serif text-[0.95rem] font-semibold tracking-tight text-chocolat sm:text-base">
            Amuses Bouches
          </span>
          <span class="mt-0.5 block text-[0.53rem] font-semibold uppercase tracking-[0.2em] text-caramel">
            de Kloé · Japoma, Douala
          </span>
        </span>
      </RouterLink>

      <div class="hidden items-center gap-2 lg:flex">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :aria-current="isActive(link) ? 'page' : undefined"
          class="relative rounded-full px-4 py-2.5 text-[0.78rem] font-medium transition duration-200"
          :class="isActive(link)
            ? 'bg-[#482c25] text-white shadow-[0_5px_14px_-8px_rgba(72,44,37,0.8)]'
            : 'text-chocolat/70 hover:bg-[#f1e7dc] hover:text-chocolat'"
        >
          {{ link.label }}
          <span
            v-if="isActive(link)"
            aria-hidden="true"
            class="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-caramel"
          />
        </RouterLink>
      </div>

      <a
        :href="whatsappUrl()"
        target="_blank"
        rel="noopener"
        class="hidden shrink-0 items-center gap-2 rounded-full bg-[#8d5725] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_7px_18px_-10px_rgba(72,44,37,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a56a31] sm:inline-flex"
      >
        <MessageCircle aria-hidden="true" class="h-4 w-4" />
        Commander
        <ArrowUpRight aria-hidden="true" class="h-3.5 w-3.5 opacity-75" />
      </a>

      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-caramel/20 bg-white text-chocolat shadow-sm transition hover:border-caramel/50 hover:bg-[#f8eee3] lg:hidden"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
        @click="open = !open"
      >
        <X v-if="open" :size="20" />
        <Menu v-else :size="20" />
      </button>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-if="open"
        id="menu-mobile"
        class="border-t border-[#e9ded2] bg-[#fffaf4]/95 px-5 pb-5 pt-3 backdrop-blur-xl lg:hidden"
      >
        <div class="mx-auto max-w-xl rounded-2xl border border-[#eee4da] bg-white/80 p-2 shadow-[0_14px_36px_-24px_rgba(47,29,24,0.45)]">
          <RouterLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            :aria-current="isActive(link) ? 'page' : undefined"
            class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition"
            :class="isActive(link)
              ? 'bg-[#482c25] text-white shadow-sm'
              : 'text-chocolat/75 hover:bg-[#f5eee7] hover:text-chocolat'"
          >
            {{ link.label }}
            <span v-if="isActive(link)" aria-hidden="true" class="h-1.5 w-1.5 rounded-full bg-[#edc99f]" />
          </RouterLink>
        </div>
        <a
          :href="whatsappUrl()"
          target="_blank"
          rel="noopener"
          class="mx-auto mt-3 flex max-w-xl items-center justify-center gap-2 rounded-full bg-[#8d5725] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#a56a31]"
        >
          <MessageCircle aria-hidden="true" class="h-4 w-4" />
          Commander sur WhatsApp
          <ArrowUpRight aria-hidden="true" class="h-4 w-4" />
        </a>
      </div>
    </Transition>

    <div
      class="absolute inset-x-0 bottom-0 h-[2px] bg-[#8d5725]/10"
      role="progressbar"
      aria-label="Progression de lecture de la page"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="scrollProgress"
    >
      <span
        class="block h-full bg-gradient-to-r from-[#8d5725] via-[#c58b55] to-[#e6bd91] transition-[width] duration-150 ease-out"
        :style="{ width: `${scrollProgress}%` }"
      />
    </div>
  </header>
</template>
