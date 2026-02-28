<template>
  <section class="bg-brand-light py-20">
    <div class="mx-auto max-w-7xl px-4 md:px-8">
      <SectionHeader
        title="Why Choose Us"
        subtitle="Built on trust, local expertise, and transparent service delivery."
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <article v-for="item in reasons" :key="item.title" class="rounded-2xl border border-white bg-white p-6 shadow-sm" data-aos="zoom-in-up">
          <component :is="item.icon" class="h-8 w-8 text-brand-primary" aria-hidden="true" />
          <h3 class="mt-4 font-heading text-lg font-bold text-brand-primary">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-6 text-slate-600">{{ item.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  CheckBadgeIcon,
  MapPinIcon,
  ShieldCheckIcon,
  UserGroupIcon
} from '@heroicons/vue/24/outline'
import SectionHeader from '../ui/SectionHeader.vue'

const reasons = [
  {
    title: 'Verified Documentation',
    description: 'We prioritize title verification and legal compliance for every transaction.',
    icon: ShieldCheckIcon
  },
  {
    title: 'Enugu Market Expertise',
    description: 'Our team understands local pricing trends, growth zones, and buyer needs.',
    icon: MapPinIcon
  },
  {
    title: 'Professional Guidance',
    description: 'From first consultation to close, we provide clear communication and support.',
    icon: UserGroupIcon
  },
  {
    title: 'Trusted Results',
    description: 'A reputation built on integrity, transparency, and successful client outcomes.',
    icon: CheckBadgeIcon
  }
]
</script>
