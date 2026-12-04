<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  value: { type: Number, required: true },
  padLength: { type: Number, default: 0 },
  duration: { type: Number, default: 900 },
})

const element = ref(null)
const displayedValue = ref(0)
const formattedValue = computed(() => String(displayedValue.value).padStart(props.padLength, '0'))

let observer
let animationFrame = 0
let hasStarted = false

function startCount() {
  if (hasStarted) return
  hasStarted = true

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || props.duration <= 0) {
    displayedValue.value = props.value
    return
  }

  const startTime = performance.now()
  const tick = (now) => {
    const progress = Math.min((now - startTime) / props.duration, 1)
    const eased = 1 - (1 - progress) ** 3
    displayedValue.value = Math.round(props.value * eased)

    if (progress < 1) {
      animationFrame = window.requestAnimationFrame(tick)
    } else {
      displayedValue.value = props.value
    }
  }

  animationFrame = window.requestAnimationFrame(tick)
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) {
    startCount()
    return
  }

  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      startCount()
      observer?.disconnect()
    }
  }, { threshold: 0.6 })
  observer.observe(element.value)
})

watch(() => props.value, (value) => {
  if (hasStarted) displayedValue.value = value
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.cancelAnimationFrame(animationFrame)
})
</script>

<template>
  <span ref="element" aria-hidden="true">{{ formattedValue }}</span>
  <span class="sr-only">{{ value }}</span>
</template>
