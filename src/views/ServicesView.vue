<script setup>
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  CalendarDays,
  Check,
  Heart,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useSeo } from '@/composables/useSeo'
import { whatsappUrl } from '@/composables/useWhatsApp'
import RevealOnScroll from '@/components/ui/RevealOnScroll.vue'
import heroImage from '@/assets/images/hero_img.png'
import cakesImage from '@/assets/images/gf.png'
import crepesImage from '@/assets/images/fg.png'
import nemsImage from '@/assets/images/nems.png'
import croquettesImage from '@/assets/images/croquette.png'
import caramelImage from '@/assets/images/cara.png'
import treatsImage from '@/assets/images/gour.png'

useSeo({
  title: 'Services',
  description: 'Découvrez les prestations sucrées et salées d’Amuses Bouches de Kloé à Japoma, Douala : pâtisseries, crêpes, bouchées et accompagnement pour vos occasions.',
})

const services = [
  {
    title: 'Pâtisseries et gâteaux',
    description: 'Gâteaux et créations pâtissières pour vos célébrations gourmandes et vos envies du quotidien.',
    image: cakesImage,
    alt: 'Assortiment de pâtisseries et gâteaux',
    request: 'Pâtisseries et gâteaux',
  },
  {
    title: 'Crêpes',
    description: 'Crêpes gourmandes, préparées avec douceur et à savourer selon vos envies.',
    image: crepesImage,
    alt: 'Crêpes gourmandes aux fruits et au chocolat',
    request: 'Crêpes',
  },
  {
    title: 'Nems',
    description: 'Des bouchées dorées et croustillantes, idéales pour accompagner vos moments de partage.',
    image: nemsImage,
    alt: 'Nems dorés accompagnés de sauce',
    request: 'Nems',
  },
  {
    title: 'Croquettes',
    description: 'Croquettes dorées et croustillantes, à présenter pour vos apéritifs et réceptions.',
    image: croquettesImage,
    alt: 'Croquettes dorées à partager',
    request: 'Croquettes',
  },
  {
    title: 'Caramel et gourmandises',
    description: 'Des douceurs généreuses pour ajouter une note délicate à vos pauses gourmandes.',
    image: caramelImage,
    alt: 'Caramel onctueux préparé avec soin',
    request: 'Caramel et gourmandises',
  },
  {
    title: 'Autres gourmandises',
    description: 'Une envie particulière ? Échangeons sur les douceurs sucrées ou salées qui vous feraient plaisir.',
    image: treatsImage,
    alt: 'Assortiment de petites gourmandises',
    request: 'Autres gourmandises',
  },
]

const occasions = [
  { label: 'Anniversaires', icon: CakeSlice },
  { label: 'Réunions familiales', icon: Users },
  { label: 'Rencontres entre amis', icon: Heart },
  { label: 'Réceptions et célébrations', icon: Sparkles },
  { label: 'Moments de partage', icon: MessageCircle },
]

const values = [
  {
    title: 'Présentation soignée',
    text: 'Des créations présentées avec soin pour rendre chaque occasion encore plus belle.',
    icon: Sparkles,
  },
  {
    title: 'Attention portée aux détails',
    text: 'Une attention particulière apportée à la préparation et aux finitions.',
    icon: Check,
  },
  {
    title: 'Diversité des gourmandises',
    text: 'Une offre sucrée et salée pour répondre à différentes envies.',
    icon: CakeSlice,
  },
  {
    title: 'Le sens du partage',
    text: 'Des gourmandises pensées pour être partagées avec ceux qui vous sont chers.',
    icon: Heart,
  },
]

const steps = [
  {
    title: 'Découvrez',
    text: 'Parcourez nos prestations et repérez les créations qui vous inspirent.',
  },
  {
    title: 'Contactez-nous',
    text: 'Présentez-nous votre besoin, vos préférences et le moment que vous souhaitez célébrer.',
  },
  {
    title: 'Échangeons',
    text: 'Nous échangeons avec vous pour préciser votre demande et les détails de votre projet.',
  },
]
</script>

<template>
  <div class="overflow-hidden bg-[#fbf6ef] text-chocolat">
    <section class="bg-[#fffaf4] px-5 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-12 lg:px-16 lg:pb-16">
      <div class="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:gap-14">
        <RevealOnScroll>
          <div class="inline-flex items-center gap-2 rounded-full bg-[#f7e7dc] px-3 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-[#865b46]">
            <span class="h-1.5 w-1.5 rounded-full bg-[#bd7757]" />
            Nos services
          </div>
          <h1 class="mt-4 max-w-xl font-serif text-3xl leading-[1.08] text-[#321f1a] sm:text-4xl lg:text-[3.2rem]">
            Des créations gourmandes pour tous vos moments précieux
          </h1>
          <p class="mt-4 max-w-xl text-xs leading-6 text-chocolat/70 sm:text-sm">
            À Japoma, Douala, Amuses Bouches de Kloé imagine et prépare avec soin des créations sucrées et salées. Pâtisseries délicates, bouchées dorées et douceurs artisanales se conjuguent pour offrir le plaisir gourmand à chaque bouchée.
          </p>
          <div class="mt-5 flex flex-wrap items-center gap-2.5">
            <a
              href="#prestations"
              class="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#8d5725] px-4 py-2.5 text-[0.65rem] font-semibold text-white shadow-[0_8px_20px_-12px_rgba(47,29,24,0.7)] transition hover:-translate-y-0.5 hover:bg-[#a56a31]"
            >
              Découvrir nos prestations
              <ArrowDown aria-hidden="true" class="h-3.5 w-3.5" />
            </a>
            <RouterLink
              to="/contact"
              class="inline-flex min-h-10 items-center justify-center rounded-full border border-[#d9c7b5] bg-white/70 px-4 py-2.5 text-[0.65rem] font-semibold text-chocolat transition hover:border-caramel hover:bg-white"
            >
              Nous contacter
            </RouterLink>
          </div>
        </RevealOnScroll>

        <RevealOnScroll :delay="120">
          <div class="relative">
            <div class="absolute -inset-2 -rotate-2 rounded-[1.4rem] bg-[#eddfd0]" />
            <img
              :src="heroImage"
              alt="Plateau de pâtisseries artisanales pour un moment gourmand"
              v-progressive-image
              fetchpriority="high"
              class="relative aspect-[4/3] w-full rounded-[1.1rem] object-cover shadow-[0_18px_42px_-22px_rgba(47,29,24,0.55)]"
            />
            <div class="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/90 px-3 py-2 text-[0.62rem] font-medium text-chocolat shadow-sm backdrop-blur">
              <MapPin aria-hidden="true" class="h-3.5 w-3.5 text-caramel" />
              Japoma, Douala
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>

    <section id="prestations" class="scroll-mt-24 px-5 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16">
      <div class="mx-auto max-w-6xl">
        <RevealOnScroll>
          <p class="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-caramel">Savoir-faire sucré &amp; salé</p>
          <div class="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 class="font-serif text-2xl text-[#321f1a] sm:text-3xl">Nos prestations gourmandes</h2>
              <p class="mt-2 max-w-2xl text-[0.68rem] leading-5 text-chocolat/65 sm:text-xs">
                Chaque création est préparée pour éveiller les sens par sa texture, sa fraîcheur et sa présentation soignée.
              </p>
            </div>
            <RouterLink to="/creations" class="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-[#815127] transition hover:text-[#a56a31]">
              Voir nos créations
              <ArrowRight aria-hidden="true" class="h-3.5 w-3.5" />
            </RouterLink>
          </div>
        </RevealOnScroll>

        <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <RevealOnScroll v-for="(service, index) in services" :key="service.title" :delay="index * 55">
            <article class="group h-full overflow-hidden rounded-xl border border-[#eee4da] bg-white shadow-[0_8px_22px_-18px_rgba(47,29,24,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_-20px_rgba(47,29,24,0.5)]">
              <div class="relative overflow-hidden">
                <img
                  :src="service.image"
                  :alt="service.alt"
                  v-progressive-image
                  loading="lazy"
                  decoding="async"
                  class="aspect-[1.55/1] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <span class="absolute right-2 top-2 rounded-full border border-white/50 bg-white/85 px-2.5 py-1 text-[0.52rem] font-medium text-chocolat/75 backdrop-blur">
                  Amuses Bouches de Kloé
                </span>
              </div>
              <div class="p-3.5">
                <h3 class="font-serif text-base text-[#321f1a]">{{ service.title }}</h3>
                <p class="mt-1.5 min-h-10 text-[0.63rem] leading-[1.55] text-chocolat/65">{{ service.description }}</p>
                <a
                  :href="whatsappUrl(service.request)"
                  target="_blank"
                  rel="noopener"
                  class="mt-2 inline-flex items-center gap-1.5 text-[0.6rem] font-semibold text-[#815127] transition group-hover:gap-2.5 hover:text-[#a56a31]"
                >
                  Nous contacter
                  <ArrowRight aria-hidden="true" class="h-3 w-3" />
                </a>
              </div>
            </article>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section class="bg-[#fffaf4] px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
      <div class="mx-auto grid max-w-6xl items-center gap-7 md:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <RevealOnScroll>
          <div class="grid grid-cols-[0.9fr_1.1fr] items-center gap-2.5">
            <img v-progressive-image :src="cakesImage" alt="Pâtisseries à partager lors d'une occasion" loading="lazy" class="aspect-[4/5] w-full rounded-xl object-cover shadow-md" />
            <img v-progressive-image :src="nemsImage" alt="Bouchées salées pour une réception" loading="lazy" class="mt-8 aspect-[4/5] w-full rounded-xl object-cover shadow-md" />
          </div>
        </RevealOnScroll>
        <RevealOnScroll :delay="100">
          <p class="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-caramel">Partage &amp; convivialité</p>
          <h2 class="mt-2 font-serif text-2xl text-[#321f1a] sm:text-3xl">Des créations pour vos occasions</h2>
          <p class="mt-3 text-xs leading-6 text-chocolat/70">
            Vous préparez un moment particulier et souhaitez échanger autour de nos créations sucrées et salées ? Nous sommes à votre écoute pour discuter de vos envies et de vos demandes.
          </p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="occasion in occasions" :key="occasion.label" class="inline-flex items-center gap-1.5 rounded-full border border-[#eee4da] bg-white px-2.5 py-1.5 text-[0.56rem] font-medium text-chocolat/80">
              <component :is="occasion.icon" aria-hidden="true" class="h-3 w-3 text-caramel" />
              {{ occasion.label }}
            </li>
          </ul>
          <a
            :href="whatsappUrl('Demande pour une occasion')"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-flex items-center gap-2 rounded-full bg-[#482c25] px-4 py-2.5 text-[0.62rem] font-semibold text-white transition hover:bg-[#654032]"
          >
            Discuter de votre occasion
            <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
          </a>
        </RevealOnScroll>
      </div>
    </section>

    <section class="px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <RevealOnScroll class="text-center">
          <p class="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-caramel">Nos valeurs</p>
          <h2 class="mt-2 font-serif text-2xl text-[#321f1a] sm:text-3xl">Notre engagement qualité</h2>
          <p class="mx-auto mt-2 max-w-xl text-[0.65rem] leading-5 text-chocolat/60">
            Une attention constante portée à chaque préparation pour vous offrir une expérience gourmande soignée.
          </p>
        </RevealOnScroll>
        <div class="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <RevealOnScroll v-for="(value, index) in values" :key="value.title" :delay="index * 65">
            <article class="h-full rounded-xl border border-[#eee4da] bg-white p-3.5 shadow-[0_8px_20px_-18px_rgba(47,29,24,0.45)]">
              <span class="flex h-7 w-7 items-center justify-center rounded-full bg-[#f8e9e3] text-[#965f4a]">
                <component :is="value.icon" aria-hidden="true" class="h-3.5 w-3.5" />
              </span>
              <h3 class="mt-2 font-serif text-sm leading-snug text-[#321f1a]">{{ value.title }}</h3>
              <p class="mt-1.5 text-[0.58rem] leading-[1.55] text-chocolat/60">{{ value.text }}</p>
            </article>
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <section class="bg-[#fffaf4] px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
      <div class="mx-auto max-w-6xl">
        <RevealOnScroll class="text-center">
          <p class="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-caramel">Un tout premier contact</p>
          <h2 class="mt-2 font-serif text-2xl text-[#321f1a] sm:text-3xl">Comment nous contacter ?</h2>
          <p class="mx-auto mt-2 max-w-xl text-[0.65rem] leading-5 text-chocolat/60">
            Un parcours simple et direct pour échanger avec nous autour de vos envies gourmandes.
          </p>
        </RevealOnScroll>
        <div class="mt-5 grid gap-2.5 md:grid-cols-3">
          <RevealOnScroll v-for="(step, index) in steps" :key="step.title" :delay="index * 75">
            <article class="h-full rounded-xl border border-[#eee4da] bg-white p-3.5 shadow-[0_8px_20px_-18px_rgba(47,29,24,0.45)]">
              <span class="flex h-6 w-6 items-center justify-center rounded-full bg-[#482c25] text-[0.6rem] font-semibold text-white">{{ index + 1 }}</span>
              <h3 class="mt-2 font-serif text-sm text-[#321f1a]">{{ step.title }}</h3>
              <p class="mt-1.5 text-[0.58rem] leading-[1.55] text-chocolat/60">{{ step.text }}</p>
            </article>
          </RevealOnScroll>
        </div>
        <div class="mt-4 text-center">
          <a
            :href="whatsappUrl('Demande de renseignements sur les prestations')"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-full bg-[#8d5725] px-4 py-2.5 text-[0.62rem] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#a56a31]"
          >
            <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
            Contacter sur WhatsApp
          </a>
        </div>
      </div>
    </section>

    <section class="px-5 py-10 sm:px-10 sm:py-14 lg:px-16">
      <div class="mx-auto grid max-w-6xl overflow-hidden rounded-xl border border-[#3d251e] bg-[#482c25] shadow-[0_16px_35px_-22px_rgba(47,29,24,0.65)] md:grid-cols-[1.15fr_0.85fr]">
        <div class="flex flex-col justify-center p-5 text-[#fff8f0] sm:p-7 lg:p-9">
          <p class="text-[0.5rem] font-semibold uppercase tracking-[0.15em] text-[#edc99f]">Amuses Bouches de Kloé</p>
          <h2 class="mt-2 font-serif text-2xl leading-tight sm:text-3xl">Une envie gourmande ? Parlons-en !</h2>
          <p class="mt-2 max-w-lg text-[0.65rem] leading-5 text-[#f3e7dd]/80">
            Écrivez-nous directement pour poser vos questions, découvrir nos disponibilités ou échanger sur vos prochaines gourmandises à Japoma, Douala.
          </p>
          <a
            :href="whatsappUrl('Demande de renseignements')"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#a56a31] px-4 py-2.5 text-[0.6rem] font-semibold text-white transition hover:bg-[#bb7b3d]"
          >
            <MessageCircle aria-hidden="true" class="h-3.5 w-3.5" />
            Discuter sur WhatsApp
            <ArrowUpRight aria-hidden="true" class="h-3 w-3" />
          </a>
        </div>
        <div class="relative min-h-52 md:min-h-full">
          <img v-progressive-image :src="heroImage" alt="Assortiment de douceurs artisanales à partager" loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-r from-[#482c25]/20 via-transparent to-transparent md:bg-gradient-to-l md:from-transparent md:via-transparent md:to-[#482c25]/10" />
        </div>
      </div>
    </section>
  </div>
</template>
