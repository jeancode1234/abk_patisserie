<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppLoader from '@/components/layout/AppLoader.vue'
import ScrollToTop from '@/components/layout/ScrollToTop.vue'
import WhatsAppButton from '@/components/layout/WhatsAppButton.vue'
import ChatbotWidget from '@/components/chatbot/ChatbotWidget.vue'

const route = useRoute()
const router = useRouter()
const isLoading = ref(true)
let loaderTimeout

onMounted(async () => {
  const startedAt = performance.now()
  try {
    await router.isReady()
  } catch (error) {
    console.error('Unable to resolve the initial page route.', error)
  }

  const minimumDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420
  const remaining = Math.max(0, minimumDuration - (performance.now() - startedAt))
  loaderTimeout = window.setTimeout(() => {
    isLoading.value = false
  }, remaining)
})

onBeforeUnmount(() => window.clearTimeout(loaderTimeout))
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">
    Aller au contenu
  </a>
  <AppHeader />
  <main id="main" class="relative isolate pt-[88px]" :aria-busy="isLoading">
    <div aria-hidden="true" class="app-ambient" />
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
  </main>
  <AppFooter />
  <WhatsAppButton />
  <ScrollToTop />
  <ChatbotWidget />
  <Transition name="app-loading">
    <AppLoader v-if="isLoading" />
  </Transition>
</template>
