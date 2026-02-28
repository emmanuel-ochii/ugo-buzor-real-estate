<template>
  <section
    class="relative flex min-h-screen items-center justify-center overflow-hidden"
    aria-label="Hero"
  >
    <img
      v-lazy="heroImage"
      loading="lazy"
      alt="Modern house exterior"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div class="absolute inset-0 bg-[rgba(10,30,80,0.65)]"></div>

    <Transition name="hero-fade-up">
      <div v-if="showContent" class="relative z-10 mx-auto max-w-5xl px-4 text-center text-white md:px-8">
        <p class="mx-auto mb-4 inline-flex rounded-full bg-white/15 px-5 py-2 text-xs font-semibold tracking-wide backdrop-blur">
          RC No: 3674806 | Enugu State, Nigeria
        </p>
        <h1 class="font-heading text-3xl font-bold leading-tight md:text-5xl">
          Your Trusted Real Estate Partner in Nigeria
        </h1>
        <p class="mt-5 text-sm font-semibold uppercase tracking-wider text-brand-gold md:text-base">
          Property Sales • Leasing • Development • Investment Advisory
        </p>
        <p class="mx-auto mt-4 max-w-2xl text-base text-slate-200 md:text-lg">
          Serving Enugu State and beyond with professional real estate solutions
        </p>

        <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CTAButton label="Explore Our Services" href="#services" variant="primary" />
          <CTAButton label="Contact Us Today" href="#contact" variant="outline" />
        </div>
      </div>
    </Transition>

    <a
      href="#about"
      class="focus-ring absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-white"
      aria-label="Scroll down"
    >
      <ChevronDownIcon class="h-8 w-8 animate-bounce" aria-hidden="true" />
    </a>
  </section>
</template>

<script setup>
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { onMounted, ref } from 'vue'
import CTAButton from '../ui/CTAButton.vue'

const heroImage = 'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1600'
const showContent = ref(false)

onMounted(() => {
  window.requestAnimationFrame(() => {
    showContent.value = true
  })
})
</script>
