<script setup>
import { reassurance } from '@/data/reassurance'
</script>

<template>
  <section aria-label="Nos engagements" class="bg-[#43281f] text-[#f5e8dc]">
    <ul class="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/10 px-5 sm:px-10 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-12">
      <li
        v-for="item in reassurance"
        :key="item.title"
        class="flex items-center gap-2.5 py-3.5 even:pl-3 sm:gap-3 sm:py-4 md:justify-center md:px-4 md:py-3"
      >
        <component :is="item.icon" :size="17" class="shrink-0 text-[#e7b77e]" aria-hidden="true" />
        <div class="min-w-0">
          <p class="text-[0.65rem] font-semibold leading-tight text-white sm:text-xs">{{ item.title }}</p>
          <p class="mt-0.5 text-[0.58rem] leading-tight text-[#f5e8dc]/65 sm:text-[0.65rem]">{{ item.text }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
