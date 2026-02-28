<template>
  <section class="bg-brand-light py-20">
    <div class="mx-auto max-w-7xl px-4 md:px-8">
      <SectionHeader
        title="Contact Us"
        subtitle="Let us know your property goals, and our team will get in touch with tailored support."
      />

      <div class="mt-10 grid gap-8 lg:grid-cols-2">
        <form class="rounded-2xl bg-white p-6 shadow-sm" @submit.prevent="submitForm">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="md:col-span-2">
              <label for="fullName" class="mb-2 block text-sm font-semibold text-brand-primary">Full Name</label>
              <input
                id="fullName"
                v-model="form.fullName"
                type="text"
                required
                class="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label for="phone" class="mb-2 block text-sm font-semibold text-brand-primary">Phone Number</label>
              <input
                id="phone"
                v-model="form.phone"
                type="tel"
                required
                class="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label for="email" class="mb-2 block text-sm font-semibold text-brand-primary">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                class="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"
              />
            </div>

            <div class="md:col-span-2">
              <label for="service" class="mb-2 block text-sm font-semibold text-brand-primary">Service Interested In</label>
              <select
                id="service"
                v-model="form.service"
                required
                class="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"
              >
                <option value="" disabled>Select a service</option>
                <option v-for="service in services" :key="service.id" :value="service.title">
                  {{ service.title }}
                </option>
              </select>
            </div>

            <div class="md:col-span-2">
              <label for="message" class="mb-2 block text-sm font-semibold text-brand-primary">Message</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                required
                class="focus-ring w-full rounded-lg border border-slate-300 px-4 py-3"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            class="focus-ring mt-5 inline-flex rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1172d3]"
          >
            Submit
          </button>
        </form>

        <div class="space-y-5">
          <div class="rounded-2xl bg-white p-6 shadow-sm">
            <h3 class="font-heading text-xl font-bold text-brand-primary">Reach Us</h3>
            <ul class="mt-4 space-y-3 text-sm text-slate-700">
              <li class="flex items-center gap-2"><PhoneIcon class="h-5 w-5 text-brand-primary" /> 08131239122</li>
              <li class="flex items-center gap-2"><EnvelopeIcon class="h-5 w-5 text-brand-primary" /> Okolochris20@gmail.com</li>
              <li class="flex items-center gap-2"><CameraIcon class="h-5 w-5 text-brand-primary" /> @ugobuzor_</li>
              <li class="flex items-center gap-2"><MapPinIcon class="h-5 w-5 text-brand-primary" /> Enugu State, Nigeria</li>
            </ul>
          </div>

          <div class="overflow-hidden rounded-2xl bg-white p-2 shadow-sm">
            <iframe
              title="Map of Enugu State, Nigeria"
              src="https://maps.google.com/maps?q=Enugu+State,+Nigeria&output=embed"
              loading="lazy"
              class="h-72 w-full rounded-xl border-0"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>

    <ToastNotification :show="showToast" :message="toastMessage" />
  </section>
</template>

<script setup>
import { CameraIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import { reactive, ref } from 'vue'
import { services } from '../../data/services'
import SectionHeader from '../ui/SectionHeader.vue'
import ToastNotification from '../ui/ToastNotification.vue'

const showToast = ref(false)
const toastMessage = "Thank you! We'll be in touch shortly."

const initialFormState = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  message: ''
}

const form = reactive({ ...initialFormState })

const submitForm = () => {
  Object.assign(form, initialFormState)
  showToast.value = true

  window.setTimeout(() => {
    showToast.value = false
  }, 2600)
}
</script>
