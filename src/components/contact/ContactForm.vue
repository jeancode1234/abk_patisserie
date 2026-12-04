<script setup>
import { reactive, ref } from 'vue'
import { contact } from '@/data/contact'

const form = reactive({ nom: '', telephone: '', email: '', objet: '', message: '' })
const errors = reactive({ nom: '', telephone: '', email: '', objet: '', message: '' })
// idle | sending | success | mailto | error
const status = ref('idle')

const rules = {
  nom: (v) => v.trim().length >= 2 || 'Veuillez indiquer votre nom complet.',
  telephone: (v) => /^\+?[0-9\s]{8,20}$/.test(v.trim()) || 'Numéro de téléphone invalide.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Adresse e-mail invalide.',
  objet: (v) => v.trim().length >= 2 || 'Veuillez indiquer un objet.',
  message: (v) => v.trim().length >= 10 || 'Votre message doit contenir au moins 10 caractères.',
}

const validateField = (name) => {
  const res = rules[name](form[name])
  errors[name] = res === true ? '' : res
  return res === true
}

const validateAll = () => {
  const names = Object.keys(rules)
  const results = names.map(validateField)
  const firstInvalid = names.find((_, i) => !results[i])
  if (firstInvalid) document.getElementById(`f-${firstInvalid}`)?.focus()
  return results.every(Boolean)
}

const resetForm = () => Object.keys(form).forEach((k) => (form[k] = ''))

const openMailto = () => {
  const body = [
    `Nom : ${form.nom}`,
    `Téléphone : ${form.telephone}`,
    `E-mail : ${form.email}`,
    '',
    form.message,
  ].join('\n')
  const subject = `[Site] ${form.objet}`
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const onSubmit = async () => {
  if (!validateAll()) return
  status.value = 'sending'

  // Sans clé Web3Forms, on n'affiche jamais « envoyé » : on ouvre la messagerie.
  if (!contact.web3formsKey) {
    openMailto()
    status.value = 'mailto'
    resetForm()
    return
  }

  try {
    const res = await fetch(contact.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: contact.web3formsKey,
        subject: `[Site] ${form.objet}`,
        from_name: form.nom,
        name: form.nom,
        email: form.email,
        phone: form.telephone,
        message: form.message,
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || !data.success) throw new Error(data.message || 'envoi refusé')
    resetForm()
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <form class="contact-form rounded-2xl border border-[#eee5dc] bg-white p-5 shadow-[0_12px_30px_-20px_rgba(47,29,24,0.38)] sm:p-6 lg:p-7" novalidate @submit.prevent="onSubmit">
    <div class="mb-4">
      <p class="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-caramel">Formulaire dédié</p>
      <h2 class="mt-1 font-serif text-2xl text-chocolat">Transmettez-nous votre projet</h2>
      <p class="mt-1 text-xs leading-5 text-chocolat/60">
        Remplissez ce formulaire et notre équipe à Japoma prendra contact avec vous dès que possible.
      </p>
    </div>

    <div class="space-y-3">
      <div>
        <label for="f-nom" class="mb-1 block text-[0.65rem] font-medium text-chocolat">Nom complet <span class="text-red-600">*</span></label>
        <input id="f-nom" v-model="form.nom" type="text" autocomplete="name" placeholder="Ex. : Virginie Mbarga" required :aria-invalid="!!errors.nom" aria-describedby="e-nom" class="field" @blur="validateField('nom')" />
        <p id="e-nom" class="mt-0.5 min-h-4 text-[0.65rem] text-red-700" role="alert">{{ errors.nom }}</p>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="f-telephone" class="mb-1 block text-[0.65rem] font-medium text-chocolat">Téléphone / WhatsApp <span class="text-red-600">*</span></label>
          <input id="f-telephone" v-model="form.telephone" type="tel" autocomplete="tel" placeholder="+237 6 99 XX XX XX" required :aria-invalid="!!errors.telephone" aria-describedby="e-telephone" class="field" @blur="validateField('telephone')" />
          <p id="e-telephone" class="mt-0.5 min-h-4 text-[0.65rem] text-red-700" role="alert">{{ errors.telephone }}</p>
        </div>
        <div>
          <label for="f-email" class="mb-1 block text-[0.65rem] font-medium text-chocolat">Adresse e-mail <span class="text-red-600">*</span></label>
          <input id="f-email" v-model="form.email" type="email" autocomplete="email" placeholder="votre.email@exemple.com" required :aria-invalid="!!errors.email" aria-describedby="e-email" class="field" @blur="validateField('email')" />
          <p id="e-email" class="mt-0.5 min-h-4 text-[0.65rem] text-red-700" role="alert">{{ errors.email }}</p>
        </div>
      </div>

      <div>
        <label for="f-objet" class="mb-1 block text-[0.65rem] font-medium text-chocolat">Type de demande <span class="text-red-600">*</span></label>
        <select id="f-objet" v-model="form.objet" required :aria-invalid="!!errors.objet" aria-describedby="e-objet" class="field" @blur="validateField('objet')">
          <option value="" disabled>Sélectionnez une catégorie…</option>
          <option value="Commande d’une création">Commande d’une création</option>
          <option value="Événement, mariage ou buffet">Événement, mariage ou buffet</option>
          <option value="Demande de tarif ou disponibilité">Demande de tarif ou disponibilité</option>
          <option value="Autre demande">Autre demande</option>
        </select>
        <p id="e-objet" class="mt-0.5 min-h-4 text-[0.65rem] text-red-700" role="alert">{{ errors.objet }}</p>
      </div>

      <div>
        <label for="f-message" class="mb-1 block text-[0.65rem] font-medium text-chocolat">Message détaillé <span class="text-red-600">*</span></label>
        <textarea id="f-message" v-model="form.message" rows="4" placeholder="Détaillez votre besoin : nombre d’invités, date de l’événement, parfums souhaités, lieu de livraison à Douala…" required :aria-invalid="!!errors.message" aria-describedby="e-message" class="field resize-y" @blur="validateField('message')" />
        <p id="e-message" class="mt-0.5 min-h-4 text-[0.65rem] text-red-700" role="alert">{{ errors.message }}</p>
      </div>
    </div>

    <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
      <button type="submit" class="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#8d5725] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_7px_18px_-10px_rgba(47,29,24,0.75)] transition hover:-translate-y-0.5 hover:bg-[#a56a31] disabled:cursor-wait disabled:opacity-60" :disabled="status === 'sending'">
        {{ status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande' }}
      </button>
      <p class="inline-flex items-center gap-1.5 text-[0.62rem] text-chocolat/55">
        <span aria-hidden="true" class="text-caramel">◇</span>
        Données confidentielles · Traitement artisanal
      </p>
    </div>

    <p v-if="status === 'success'" role="status" class="mt-4 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900">
      Merci ! Votre demande a bien été envoyée. Nous vous répondrons dès que possible.
    </p>
    <p v-if="status === 'mailto'" role="status" class="mt-4 rounded-xl bg-[#f7ede3] p-3 text-xs text-chocolat">
      Votre messagerie s'ouvre avec votre demande préremplie. Envoyez le message depuis votre application pour nous le transmettre.
    </p>
    <p v-if="status === 'error'" role="alert" class="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-900">
      La demande n'a pas pu être envoyée. Essayez de nous écrire sur WhatsApp ou par e-mail.
    </p>
  </form>
</template>

<style scoped>
.field {
  @apply w-full rounded-lg border border-transparent bg-[#f7f1ea] px-3 py-2.5 text-xs text-chocolat placeholder:text-chocolat/45 transition focus:border-caramel focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/20 aria-[invalid=true]:border-red-700;
}
</style>
