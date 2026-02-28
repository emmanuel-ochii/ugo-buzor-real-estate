<template>
  <article
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft hover:border-b-brand-accent hover:border-b-4"
    data-aos="fade-up"
  >
    <div class="relative h-48 overflow-hidden">
      <img
        v-lazy="service.image"
        loading="lazy"
        :alt="service.title"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-brand-primary/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
    </div>

    <div class="flex flex-1 flex-col gap-4 p-6">
      <div class="flex items-start gap-3">
        <component :is="iconComponent" class="h-7 w-7 text-brand-primary" aria-hidden="true" />
        <h3 class="font-heading text-lg font-bold text-brand-primary">{{ service.title }}</h3>
      </div>

      <p class="text-sm leading-6 text-slate-600">{{ service.description }}</p>

      <a href="#contact" class="mt-auto inline-flex w-fit items-center text-sm font-semibold text-brand-accent hover:text-brand-primary">
        Learn More
        <span class="ml-2">&rarr;</span>
      </a>
    </div>
  </article>
</template>

<script setup>
import {
  BuildingOffice2Icon,
  ChartBarIcon,
  HomeIcon,
  KeyIcon,
  MapIcon,
  MegaphoneIcon,
  PencilSquareIcon,
  ScaleIcon,
  SparklesIcon,
  WrenchScrewdriverIcon
} from '@heroicons/vue/24/outline'
import { computed } from 'vue'

const props = defineProps({
  service: {
    type: Object,
    required: true
  }
})

const iconMap = {
  HomeIcon,
  KeyIcon,
  BuildingOfficeIcon: BuildingOffice2Icon,
  MapIcon,
  ChartBarIcon,
  ScaleIcon,
  PencilSquareIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
  MegaphoneIcon
}

const iconComponent = computed(() => iconMap[props.service.icon] || HomeIcon)
</script>
