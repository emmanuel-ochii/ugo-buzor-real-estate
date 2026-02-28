<template>
  <article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft" data-aos="fade-up">
    <div class="relative h-52 overflow-hidden">
      <img
        v-lazy="property.image"
        loading="lazy"
        :alt="property.title"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span class="absolute left-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-brand-dark">
        {{ property.tag }}
      </span>
      <span class="absolute bottom-3 right-3 rounded-full bg-brand-primary/90 px-3 py-1 text-xs font-semibold text-white">
        {{ property.type }}
      </span>
    </div>

    <div class="space-y-4 p-5">
      <p class="text-xl font-bold text-brand-accent">{{ property.price }}</p>
      <h3 class="font-heading text-lg font-bold text-brand-primary">{{ property.title }}</h3>

      <div class="flex items-center gap-2 text-sm text-slate-600">
        <MapPinIcon class="h-4 w-4 text-brand-primary" aria-hidden="true" />
        <span>{{ property.location }}</span>
      </div>

      <div class="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
        <div v-if="property.beds !== null" class="flex items-center gap-1">
          <HomeIcon class="h-4 w-4 text-brand-primary" aria-hidden="true" />
          <span>{{ property.beds }} Beds</span>
        </div>
        <div v-if="property.baths !== null" class="flex items-center gap-1">
          <BeakerIcon class="h-4 w-4 text-brand-primary" aria-hidden="true" />
          <span>{{ property.baths }} Baths</span>
        </div>
        <div class="flex items-center gap-1">
          <Squares2X2Icon class="h-4 w-4 text-brand-primary" aria-hidden="true" />
          <span>{{ property.sqft }}</span>
        </div>
      </div>

      <button type="button" class="focus-ring w-full rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#102a67]">
        View Details
      </button>
    </div>
  </article>
</template>

<script setup>
import { BeakerIcon, HomeIcon, MapPinIcon, Squares2X2Icon } from '@heroicons/vue/24/outline'

defineProps({
  property: {
    type: Object,
    required: true
  }
})
</script>
