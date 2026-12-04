<script setup>
import { onBeforeUnmount, watch, nextTick, ref } from 'vue'
import ChatHeader from '@/components/chatbot/ChatHeader.vue'
import ChatMessages from '@/components/chatbot/ChatMessages.vue'
import QuickReplies from '@/components/chatbot/QuickReplies.vue'
import ChatInput from '@/components/chatbot/ChatInput.vue'

const props = defineProps({
  chat: { type: Object, required: true },
})
const emit = defineEmits(['close'])

const windowEl = ref(null)

const onKey = (e) => {
  if (e.key === 'Escape') emit('close')
}

watch(
  () => props.chat.isOpen.value,
  async (open) => {
    if (open) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      windowEl.value?.querySelector('input')?.focus()
    } else {
      window.removeEventListener('keydown', onKey)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="translate-y-4 opacity-0"
  >
    <div
      v-if="chat.isOpen.value"
      ref="windowEl"
      id="chatbot-window"
      role="dialog"
      aria-modal="false"
      aria-label="Conversation avec Kloé Assistant"
      class="fixed inset-x-3 bottom-[calc(88px+env(safe-area-inset-bottom,0px))] z-50 flex h-[min(590px,calc(100dvh-190px))] min-h-[300px] flex-col overflow-hidden rounded-[1.6rem] border border-[#eadfd3] bg-[#fffaf4] shadow-[0_28px_80px_-28px_rgba(47,29,24,0.55)] ring-1 ring-white/80 sm:inset-x-auto sm:right-5 sm:w-[390px]"
    >
      <ChatHeader @close="emit('close')" @reset="chat.reset()" />
      <ChatMessages :messages="chat.messages" :is-typing="chat.isTyping.value" />
      <QuickReplies :suggestions="chat.suggestions.value" @select="chat.send" />
      <ChatInput @send="chat.send" />
    </div>
  </Transition>
</template>
