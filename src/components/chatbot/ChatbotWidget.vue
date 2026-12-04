<script setup>
import { CakeSlice, MessageCircle, Sparkles, X } from 'lucide-vue-next'
import { useChatbot } from '@/composables/useChatbot'
import ChatbotWindow from '@/components/chatbot/ChatbotWindow.vue'

const chat = useChatbot()
</script>

<template>
  <div>
    <button
      type="button"
      class="group fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] right-5 z-50 inline-flex min-h-14 items-center gap-2.5 rounded-full border border-white/15 bg-[linear-gradient(135deg,#59382e_0%,#321f1a_100%)] py-1.5 pl-4 pr-1.5 text-white shadow-[0_14px_32px_-12px_rgba(47,29,24,0.65)] ring-4 ring-[#c58b55]/15 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-12px_rgba(47,29,24,0.7)] active:translate-y-0"
      :aria-label="chat.isOpen.value ? 'Fermer Kloé Assistant' : 'Ouvrir Kloé Assistant'"
      :aria-expanded="chat.isOpen.value"
      aria-controls="chatbot-window"
      aria-haspopup="dialog"
      @click="chat.toggle()"
    >
      <span class="flex flex-col items-start leading-tight">
        <span class="flex items-center gap-1 text-[0.62rem] font-semibold tracking-wide text-[#edc99f]">
          <Sparkles aria-hidden="true" class="h-3 w-3" />
          Kloé Assistant
        </span>
        <span class="mt-0.5 text-xs font-medium">
          {{ chat.isOpen.value ? 'Fermer la conversation' : 'Parlons gourmandise' }}
        </span>
      </span>
      <span class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#a56a31] text-white shadow-inner transition duration-300 group-hover:bg-[#bd7d3e]">
        <span
          v-if="!chat.isOpen.value"
          aria-hidden="true"
          class="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#a56a31] bg-emerald-300"
        />
        <X v-if="chat.isOpen.value" :size="21" />
        <CakeSlice v-else :size="21" :stroke-width="1.8" />
      </span>
    </button>

    <ChatbotWindow :chat="chat" @close="chat.close()" />
  </div>
</template>
