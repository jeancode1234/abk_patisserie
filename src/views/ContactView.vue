<script setup>
import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-vue-next'
import { useSeo } from '@/composables/useSeo'
import ContactInfo from '@/components/contact/ContactInfo.vue'
import ContactForm from '@/components/contact/ContactForm.vue'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import { whatsappUrl } from '@/composables/useWhatsApp'
import { contact } from '@/data/contact'

useSeo({
  title: 'Contact',
  description: 'Contactez Amuses Bouches de Kloé à Japoma, Douala : téléphone, WhatsApp, e-mail et formulaire.',
})

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
</script>

<template>
  <div class="overflow-hidden bg-[#fbf6ef]">
    <section class="px-5 pb-10 pt-9 sm:px-10 sm:pb-12 sm:pt-12 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <div class="flex flex-wrap items-start justify-between gap-6">
          <div class="max-w-2xl">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#815127]">
              <span class="inline-flex items-center gap-2">
                <span aria-hidden="true" class="h-px w-5 bg-caramel" />
                Atelier artisanal gourmand
              </span>
              <span class="inline-flex items-center gap-1.5 rounded-full bg-[#f3dfc8] px-2.5 py-1 normal-case tracking-normal">
                <MapPin aria-hidden="true" class="h-3 w-3" />
                Japoma, Douala
              </span>
            </div>
            <h1 class="mt-4 font-serif text-3xl leading-tight text-chocolat sm:text-4xl">
              Contactez Amuses Bouches de Kloé
            </h1>
            <p class="mt-3 max-w-xl text-sm leading-6 text-chocolat/70">
              Une commande à passer, une question ou un événement à organiser ? Nous sommes à votre écoute à Japoma, Douala.
            </p>
          </div>

          <a
            :href="whatsappUrl()"
            target="_blank"
            rel="noopener"
            class="inline-flex min-w-48 items-center gap-3 rounded-xl border border-[#eee4da] bg-white px-4 py-3 shadow-[0_8px_24px_-18px_rgba(47,29,24,0.42)] transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f8eadb] text-caramel">
              <Clock3 aria-hidden="true" class="h-5 w-5" />
            </span>
            <span>
              <span class="block text-[0.58rem] font-bold uppercase tracking-[0.12em] text-caramel">Contact direct</span>
              <span class="mt-0.5 block font-serif text-sm text-chocolat">Échange sur WhatsApp</span>
              <span class="block text-[0.62rem] text-chocolat/55">Selon vos disponibilités</span>
            </span>
            <ArrowUpRight aria-hidden="true" class="ml-auto h-4 w-4 shrink-0 text-caramel" />
          </a>
        </div>

        <div class="mt-8 grid items-start gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6">
          <RevealOnScroll>
            <ContactInfo />
          </RevealOnScroll>
          <RevealOnScroll :delay="100">
            <ContactForm />
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section class="px-5 pb-10 sm:px-10 sm:pb-12 lg:px-16" aria-labelledby="contact-map-title">
      <RevealOnScroll class="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#eee5dc] bg-white shadow-[0_12px_30px_-20px_rgba(47,29,24,0.38)]">
        <div class="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5 sm:py-4">
          <div>
            <h2 id="contact-map-title" class="flex items-center gap-2 font-serif text-lg text-chocolat sm:text-xl">
              <MapPin aria-hidden="true" class="h-4 w-4 text-caramel" />
              Nous trouver à Japoma, Douala
            </h2>
            <p class="mt-1 text-xs text-chocolat/60">
              Retrouvez l’atelier à {{ contact.address }}.
            </p>
          </div>
          <a
            :href="mapLink"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-full bg-[#f1e9e1] px-3.5 py-2 text-[0.65rem] font-semibold text-chocolat transition hover:bg-[#e8d8c8]"
          >
            <ArrowUpRight aria-hidden="true" class="h-3.5 w-3.5" />
            Ouvrir dans Google Maps
          </a>
        </div>
        <iframe
          :src="mapSrc"
          title="Carte : Japoma, Douala, Cameroun"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="h-64 w-full border-t border-[#eee5dc] sm:h-72 lg:h-[320px]"
        />
      </RevealOnScroll>
    </section>

    <section class="px-5 pb-12 sm:px-10 sm:pb-14 lg:px-16">
      <RevealOnScroll class="mx-auto flex max-w-6xl flex-col gap-4 rounded-2xl bg-[#f2ebe3] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
        <div>
          <p class="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-caramel">Un événement à organiser ?</p>
          <h2 class="mt-1 font-serif text-xl text-chocolat sm:text-2xl">Mariages, réceptions &amp; buffets</h2>
          <p class="mt-1 max-w-2xl text-xs leading-5 text-chocolat/65">
            Échangeons sur vos besoins en pâtisseries et gourmandises salées pour votre événement.
          </p>
        </div>
        <div class="flex shrink-0 flex-wrap gap-2">
          <a
            :href="`tel:${contact.phoneLink}`"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-[0.65rem] font-semibold text-chocolat transition hover:bg-[#fffaf4]"
          >
            <Phone aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
            {{ contact.phoneDisplay }}
          </a>
          <a
            :href="whatsappUrl('Demande événementielle')"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-[#8d5725] px-4 py-2.5 text-[0.65rem] font-semibold text-white transition hover:bg-[#a56a31]"
          >
            <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
            Demander un devis
            <Sparkles aria-hidden="true" class="h-3 w-3" />
          </a>
        </div>
      </RevealOnScroll>
    </section>
  </div>
</template>
