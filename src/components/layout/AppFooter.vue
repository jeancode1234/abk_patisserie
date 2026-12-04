<script setup>
import { RouterLink } from 'vue-router'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-vue-next'
import { whatsappUrl } from '@/composables/useWhatsApp'
import { contact } from '@/data/contact'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-[#43281f] px-5 pb-8 pt-10 text-[#e8d6c5] sm:px-10 sm:pt-12 lg:px-16">
    <div class="mx-auto grid max-w-6xl gap-9 md:grid-cols-[1.2fr_0.75fr_1fr] md:gap-12">
      <div>
        <RouterLink to="/" class="font-serif text-xl text-[#f1c99e] transition hover:text-white">
          {{ contact.brand }}
        </RouterLink>
        <p class="mt-3 max-w-sm text-xs leading-5 text-[#e8d6c5]/75">
          Le plaisir gourmand à chaque bouchée. Créations artisanales sucrées et salées à Japoma, Douala, pour vos envies et vos événements.
        </p>
        <span class="mt-4 inline-flex rounded-full bg-[#2f1d18] px-3 py-1 text-[0.55rem] font-bold uppercase tracking-[0.08em] text-[#f1c99e]">
          Pâtisserie fine &amp; gourmandises salées
        </span>
      </div>

      <nav aria-label="Navigation de pied de page">
        <h2 class="mb-3 font-serif text-base text-[#f1c99e]">Navigation</h2>
        <ul class="space-y-2 text-xs text-[#e8d6c5]/75">
          <li><RouterLink to="/" class="transition hover:text-white">Accueil</RouterLink></li>
          <li><RouterLink to="/creations" class="transition hover:text-white">Nos créations</RouterLink></li>
          <li><RouterLink to="/services" class="transition hover:text-white">Services</RouterLink></li>
          <li><RouterLink to="/a-propos" class="transition hover:text-white">Notre savoir-faire &amp; à propos</RouterLink></li>
          <li><RouterLink to="/galerie" class="transition hover:text-white">Galerie gourmande</RouterLink></li>
          <li><RouterLink to="/contact" class="transition hover:text-white">Contact &amp; accès</RouterLink></li>
        </ul>
      </nav>

      <div>
        <h2 class="mb-3 font-serif text-base text-[#f1c99e]">Atelier &amp; commandes</h2>
        <ul class="space-y-2.5 text-xs text-[#e8d6c5]/75">
          <li class="flex items-start gap-2">
            <MapPin aria-hidden="true" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f1c99e]" />
            <span>{{ contact.address }}</span>
          </li>
          <li class="flex items-start gap-2">
            <Phone aria-hidden="true" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f1c99e]" />
            <a :href="`tel:${contact.phoneLink}`" class="transition hover:text-white">{{ contact.phoneDisplay }}</a>
          </li>
          <li class="flex items-start gap-2">
            <MessageCircle aria-hidden="true" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f1c99e]" />
            <a :href="whatsappUrl()" target="_blank" rel="noopener" class="transition hover:text-white">
              WhatsApp direct : {{ contact.phoneDisplay }}
            </a>
          </li>
          <li class="flex items-start gap-2">
            <Mail aria-hidden="true" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f1c99e]" />
            <a :href="`mailto:${contact.email}`" class="break-all transition hover:text-white">{{ contact.email }}</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto mt-9 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-[#67483b]/70 pt-5 text-[0.62rem] text-[#e8d6c5]/60">
      <span>© {{ year }} {{ contact.brand }}. Tous droits réservés. Pâtisserie artisanale à Japoma, Douala.</span>
      <span class="font-semibold uppercase tracking-[0.12em] text-[#f1c99e]">Douala · Cameroun</span>
    </div>
  </footer>
</template>
