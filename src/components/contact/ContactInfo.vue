<script setup>
import { Clock3, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-vue-next'
import { contact } from '@/data/contact'
import { whatsappUrl } from '@/composables/useWhatsApp'
</script>

<template>
  <aside class="space-y-3 rounded-2xl border border-[#eee5dc] bg-white p-4 shadow-[0_12px_30px_-20px_rgba(47,29,24,0.38)] sm:p-5">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h2 class="font-serif text-lg text-chocolat">Coordonnées officielles</h2>
        <p class="mt-0.5 text-[0.65rem] text-chocolat/55">L’atelier de Douala à votre service</p>
      </div>
      <span class="rounded-full border border-[#e5d6c6] bg-[#fff9f3] px-2.5 py-1 text-[0.55rem] font-semibold text-[#815127]">
        Vérifié
      </span>
    </div>

    <ul class="space-y-2.5">
      <li class="flex items-center gap-3 rounded-xl bg-[#f7f1ea] p-3">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#eee4da] bg-white text-caramel">
          <Phone aria-hidden="true" class="h-4 w-4" />
        </span>
        <div class="min-w-0">
          <p class="text-[0.55rem] font-bold uppercase tracking-[0.1em] text-caramel">Téléphone officiel</p>
          <a :href="`tel:${contact.phoneLink}`" class="mt-0.5 block font-serif text-sm text-chocolat hover:text-caramel">
            {{ contact.phoneDisplay }}
          </a>
          <p class="text-[0.58rem] text-chocolat/55">Appels et assistance commandes</p>
        </div>
      </li>

      <li class="flex items-center gap-3 rounded-xl bg-[#fff2e5] p-3">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8d5725] text-white">
          <MessageCircle aria-hidden="true" class="h-4 w-4" />
        </span>
        <div class="min-w-0">
          <p class="text-[0.55rem] font-bold uppercase tracking-[0.1em] text-caramel">WhatsApp privilégié</p>
          <a :href="whatsappUrl()" target="_blank" rel="noopener" class="mt-0.5 block font-serif text-sm text-chocolat hover:text-caramel">
            Messagerie instantanée
          </a>
          <p class="text-[0.58rem] text-chocolat/55">Pour échanger sur vos demandes</p>
        </div>
      </li>

      <li class="flex items-center gap-3 rounded-xl bg-[#f7f1ea] p-3">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#eee4da] bg-white text-caramel">
          <Mail aria-hidden="true" class="h-4 w-4" />
        </span>
        <div class="min-w-0">
          <p class="text-[0.55rem] font-bold uppercase tracking-[0.1em] text-caramel">Courriel officiel</p>
          <a :href="`mailto:${contact.email}`" class="mt-0.5 block break-all font-serif text-sm text-chocolat hover:text-caramel">
            {{ contact.email }}
          </a>
          <p class="text-[0.58rem] text-chocolat/55">Devis et demandes professionnelles</p>
        </div>
      </li>

      <li class="flex items-center gap-3 rounded-xl bg-[#f7f1ea] p-3">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#eee4da] bg-white text-caramel">
          <MapPin aria-hidden="true" class="h-4 w-4" />
        </span>
        <div class="min-w-0">
          <p class="text-[0.55rem] font-bold uppercase tracking-[0.1em] text-caramel">Atelier principal</p>
          <p class="mt-0.5 font-serif text-sm text-chocolat">{{ contact.address }}</p>
          <p class="text-[0.58rem] text-chocolat/55">Cameroun · Contactez-nous pour votre demande</p>
        </div>
      </li>
    </ul>

    <div class="rounded-xl border border-[#684235] bg-[#321e18] p-3.5 text-[#fff8f0]">
      <p class="flex items-center gap-1.5 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-[#edc99f]">
        <MessageCircle aria-hidden="true" class="h-3 w-3" />
        Accès rapide
      </p>
      <h3 class="mt-1.5 font-serif text-base">Envoyez votre message prérempli</h3>
      <p class="mt-1.5 rounded-lg bg-white/10 p-2 text-[0.6rem] italic leading-4 text-white/70">
        « Bonjour Amuses Bouches de Kloé, je souhaite échanger au sujet de vos créations et de ma demande. Merci ! »
      </p>
      <a
        :href="whatsappUrl()"
        target="_blank"
        rel="noopener"
        class="mt-2.5 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-full bg-[#8d5725] px-3 py-2 text-[0.62rem] font-semibold text-white transition hover:bg-[#a56a31]"
      >
        <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
        Lancer la discussion WhatsApp
      </a>
    </div>

    <div class="rounded-xl bg-[#f7f1ea] p-3.5">
      <h3 class="flex items-center gap-2 font-serif text-base text-chocolat">
        <Clock3 aria-hidden="true" class="h-4 w-4 text-caramel" />
        Horaires &amp; prise de commande
      </h3>
      <p class="mt-2 text-[0.62rem] leading-5 text-chocolat/65">
        Les horaires et disponibilités sont à confirmer auprès de l’atelier. Contactez-nous par téléphone ou WhatsApp pour préparer votre demande.
      </p>
      <div class="mt-2 flex items-center gap-2 rounded-lg bg-[#f9e8d7] p-2 text-[0.6rem] leading-4 text-chocolat/75">
        <ShieldCheck aria-hidden="true" class="h-4 w-4 shrink-0 text-caramel" />
        Les délais et modalités sont confirmés directement avec vous.
      </div>
    </div>
  </aside>
</template>
