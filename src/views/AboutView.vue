<script setup>
import {
  ArrowRight,
  BadgeCheck,
  CakeSlice,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { whatsappUrl } from '@/composables/useWhatsApp'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import heroImage from '@/assets/images/tr.png'
import treatsImage from '@/assets/images/hero_img.png'

useSeo({
  title: 'À propos',
  description: 'Découvrez Amuses Bouches de Kloé, atelier de gourmandises sucrées et salées à Japoma, Douala. Des créations préparées avec soin pour vos envies et vos occasions.',
})

const values = [
  {
    title: 'Le goût avant tout',
    text: 'Des gourmandises imaginées pour offrir un vrai moment de plaisir, du premier regard à la dégustation.',
    icon: Heart,
  },
  {
    title: 'Le soin du détail',
    text: 'Une attention portée à la préparation et à la présentation de chaque création.',
    icon: BadgeCheck,
  },
  {
    title: 'Des envies variées',
    text: 'Des propositions sucrées comme salées, pour accompagner différents moments de partage.',
    icon: CakeSlice,
  },
  {
    title: 'Un atelier à Japoma',
    text: 'Une adresse locale à Douala, au plus près de vos envies gourmandes et de vos occasions.',
    icon: MapPin,
  },
]

const approach = [
  {
    number: '01',
    title: 'À l’écoute de vos envies',
    text: 'Nous échangeons avec vous pour comprendre la création ou le type de gourmandise que vous recherchez.',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Une préparation attentive',
    text: 'Chaque commande est préparée avec soin, en accordant de l’importance aux saveurs et aux finitions.',
    icon: UtensilsCrossed,
  },
  {
    number: '03',
    title: 'Le plaisir de partager',
    text: 'Nos créations accompagnent vos petites envies comme les moments que vous souhaitez célébrer.',
    icon: Sparkles,
  },
]
</script>

<template>
  <div class="overflow-hidden bg-[#fbf6ef] text-chocolat">
    <section class="bg-[#fffaf4] px-5 pb-11 pt-9 sm:px-10 sm:pb-14 sm:pt-12 lg:px-16 lg:pb-[4.5rem]">
      <div class="mx-auto grid max-w-6xl items-center gap-9 md:grid-cols-[0.94fr_1.06fr] lg:gap-14">
        <RevealOnScroll>
          <div class="inline-flex items-center gap-2 rounded-full border border-[#ead9c8] bg-white/80 px-3 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.13em] text-[#815127]">
            <Sparkles aria-hidden="true" class="h-3 w-3" />
            Notre maison gourmande
          </div>
          <h1 class="mt-4 max-w-xl font-serif text-3xl leading-[1.08] text-[#321f1a] sm:text-4xl lg:text-[3.35rem]">
            Le plaisir gourmand, pensé avec soin
          </h1>
          <p class="mt-4 max-w-xl text-xs leading-6 text-chocolat/70 sm:text-sm sm:leading-7">
            Amuses Bouches de Kloé vous propose des créations sucrées et salées à Japoma, Douala. Des pâtisseries aux bouchées à partager, chaque gourmandise invite à savourer l’instant.
          </p>
          <div class="mt-5 flex flex-wrap gap-2.5">
            <RouterLink
              to="/creations"
              class="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#8d5725] px-4 py-2.5 text-[0.65rem] font-semibold text-white shadow-[0_8px_20px_-12px_rgba(47,29,24,0.7)] transition hover:-translate-y-0.5 hover:bg-[#a56a31]"
            >
              Découvrir nos créations
              <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
            </RouterLink>
            <RouterLink
              to="/contact"
              class="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d9c7b5] bg-white/70 px-4 py-2.5 text-[0.65rem] font-semibold text-chocolat transition hover:border-caramel hover:bg-white"
            >
              Nous contacter
            </RouterLink>
          </div>
          <div class="mt-6 flex items-center gap-2 text-[0.65rem] font-medium text-chocolat/60">
            <MapPin aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
            Japoma, Douala · Cameroun
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="120">
          <div class="relative mx-auto w-full max-w-xl md:ml-auto">
            <div aria-hidden="true" class="absolute -bottom-3 -left-3 h-2/3 w-2/3 rounded-2xl bg-[#ead7c2]" />
            <figure class="relative overflow-hidden rounded-2xl border-[5px] border-white shadow-[0_20px_48px_-24px_rgba(47,29,24,0.55)]">
              <img
                :src="heroImage"
                alt="Bouchées sucrées préparées pour un moment gourmand"
                v-progressive-image
                fetchpriority="high"
                class="aspect-[4/3] w-full object-cover"
              />
              <figcaption class="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-xl border border-white/50 bg-[#fffaf4]/95 p-3 shadow-lg backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:p-3.5">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1e2d2] text-caramel">
                  <CakeSlice aria-hidden="true" class="h-4 w-4" />
                </span>
                <span>
                  <span class="block font-serif text-sm text-[#321f1a]">Sucré &amp; salé</span>
                  <span class="mt-0.5 block text-[0.6rem] text-chocolat/60">Des envies du quotidien aux occasions à célébrer</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    <section class="px-5 py-11 sm:px-10 sm:py-16 lg:px-16">
      <div class="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <RevealOnScroll class="order-2 md:order-1">
          <p class="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-caramel">À propos de nous</p>
          <h2 class="mt-2 font-serif text-2xl leading-tight text-[#321f1a] sm:text-3xl">
            Une attention sincère aux plaisirs gourmands
          </h2>
          <p class="mt-3 text-xs leading-6 text-chocolat/70 sm:text-sm">
            Notre univers réunit pâtisseries, douceurs et bouchées salées, avec l’envie de proposer des créations qui trouvent leur place dans les petits plaisirs comme dans les grands rendez-vous.
          </p>
          <p class="mt-3 text-xs leading-6 text-chocolat/70 sm:text-sm">
            À Japoma, nous accueillons vos demandes et prenons le temps d’échanger sur vos envies. Chaque commande est abordée avec attention, de la préparation jusqu’à la présentation.
          </p>
          <RouterLink to="/services" class="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#815127] transition hover:gap-3 hover:text-[#a56a31]">
            Explorer nos services
            <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
          </RouterLink>
        </RevealOnScroll>
        <RevealOnScroll class="order-1 md:order-2" :delay="100">
          <figure class="relative overflow-hidden rounded-2xl border border-white bg-[#eadfd3] p-2 shadow-[0_16px_38px_-24px_rgba(47,29,24,0.45)]">
            <img
              :src="treatsImage"
              alt="Assortiment de pâtisseries et douceurs"
              v-progressive-image
              loading="lazy"
              decoding="async"
              class="aspect-[1.45/1] w-full rounded-xl object-cover"
            />
            <figcaption class="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
              <span class="font-serif text-sm text-[#321f1a]">Des douceurs à partager</span>
              <span class="inline-flex items-center gap-1.5 text-[0.58rem] font-medium text-chocolat/55">
                <MapPin aria-hidden="true" class="h-3 w-3 text-caramel" />
                Japoma, Douala
              </span>
            </figcaption>
          </figure>
        </RevealOnScroll>
      </div>
    </section>

    <section class="bg-[#f3ebe2] px-5 py-11 sm:px-10 sm:py-16 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <RevealOnScroll class="mx-auto max-w-2xl text-center">
          <p class="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-caramel">Ce qui nous tient à cœur</p>
          <h2 class="mt-2 font-serif text-2xl text-[#321f1a] sm:text-3xl">Des valeurs au cœur de chaque création</h2>
          <p class="mx-auto mt-2 max-w-xl text-xs leading-5 text-chocolat/60">
            Une même attention guide notre façon de préparer, présenter et partager nos gourmandises.
          </p>
        </RevealOnScroll>

        <div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <RevealOnScroll v-for="(value, index) in values" :key="value.title" :delay="index * 65">
            <article class="group h-full rounded-2xl border border-[#e9ded2] bg-[#fffdfa] p-4 shadow-[0_10px_26px_-22px_rgba(47,29,24,0.55)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-22px_rgba(47,29,24,0.52)] sm:p-5">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7e9dc] text-[#95602e] transition group-hover:bg-[#8d5725] group-hover:text-white">
                <component :is="value.icon" aria-hidden="true" class="h-[18px] w-[18px]" />
              </span>
              <h3 class="mt-4 font-serif text-lg leading-snug text-[#321f1a]">{{ value.title }}</h3>
              <p class="mt-2 text-xs leading-5 text-chocolat/65">{{ value.text }}</p>
            </article>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section class="px-5 py-11 sm:px-10 sm:py-16 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <RevealOnScroll class="mb-6 max-w-2xl">
          <p class="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-caramel">Notre manière de faire</p>
          <h2 class="mt-2 font-serif text-2xl text-[#321f1a] sm:text-3xl">De l’envie au plaisir de partager</h2>
          <p class="mt-2 text-xs leading-5 text-chocolat/65">
            Une approche simple et attentive pour vous accompagner dans votre demande.
          </p>
        </RevealOnScroll>
        <div class="grid gap-3 md:grid-cols-3">
          <RevealOnScroll v-for="(item, index) in approach" :key="item.number" :delay="index * 75">
            <article class="relative h-full overflow-hidden rounded-2xl border border-[#eee4da] bg-white p-5 shadow-[0_10px_26px_-22px_rgba(47,29,24,0.5)]">
              <span aria-hidden="true" class="absolute right-4 top-2 font-serif text-4xl text-[#f3e8dc]">{{ item.number }}</span>
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7e9dc] text-[#95602e]">
                <component :is="item.icon" aria-hidden="true" class="h-[18px] w-[18px]" />
              </span>
              <h3 class="mt-4 font-serif text-lg text-[#321f1a]">{{ item.title }}</h3>
              <p class="mt-2 text-xs leading-5 text-chocolat/65">{{ item.text }}</p>
            </article>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section class="px-5 pb-12 sm:px-10 sm:pb-16 lg:px-16">
      <RevealOnScroll class="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#3d251e] bg-[#482c25] shadow-[0_18px_40px_-24px_rgba(47,29,24,0.65)] md:grid-cols-[1.05fr_0.95fr]">
        <div class="flex flex-col items-start justify-center p-5 text-[#fff8f0] sm:p-7 lg:p-10">
          <p class="text-[0.56rem] font-semibold uppercase tracking-[0.15em] text-[#edc99f]">Faisons connaissance</p>
          <h2 class="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Une envie, une occasion, une question ?</h2>
          <p class="mt-3 max-w-lg text-xs leading-5 text-[#f3e7dd]/75">
            Nous serons ravis d’échanger avec vous autour de nos créations gourmandes à Japoma, Douala.
          </p>
          <div class="mt-5 flex flex-wrap gap-2.5">
            <a
              :href="whatsappUrl('Bonjour, je souhaite en savoir plus sur Amuses Bouches de Kloé.')"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 rounded-full bg-[#a56a31] px-4 py-2.5 text-[0.65rem] font-semibold text-white transition hover:bg-[#bb7b3d]"
            >
              <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
              Échanger sur WhatsApp
            </a>
            <RouterLink
              to="/contact"
              class="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-[0.65rem] font-semibold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              Toutes nos coordonnées
              <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
            </RouterLink>
          </div>
        </div>
        <div class="relative min-h-52 md:min-h-full">
          <img
            :src="heroImage"
            alt="Pâtisseries artisanales à partager"
            v-progressive-image
            loading="lazy"
            decoding="async"
            class="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#321f1a]/35 to-transparent md:bg-gradient-to-l md:from-transparent md:to-[#482c25]/20" />
        </div>
      </RevealOnScroll>
    </section>
  </div>
</template>
