<template>
  <section class="bg-white py-20">
    <div class="mx-auto max-w-7xl px-4 md:px-8">
      <SectionHeader
        title="Client Testimonials"
        subtitle="What our clients say about working with Ugo-Buzor Real Estate."
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="testimonial in testimonials"
          :key="testimonial.name"
          class="rounded-2xl border border-slate-200 bg-slate-50 p-6"
          data-aos="fade-up"
        >
          <p class="text-sm italic leading-7 text-slate-700">"{{ testimonial.quote }}"</p>
          <p class="mt-6 font-heading text-base font-bold text-brand-primary">{{ testimonial.name }}</p>
          <p class="text-xs uppercase tracking-wide text-slate-500">{{ testimonial.role }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from '../ui/SectionHeader.vue'

const testimonials = [
  {
    name: 'Chinelo O.',
    role: 'Home Buyer, Enugu',
    quote:
      'Their team made my first property purchase smooth and transparent. Every document was verified, and I felt confident throughout the process.'
  },
  {
    name: 'Ikechukwu A.',
    role: 'Land Investor',
    quote:
      'Ugo-Buzor helped me identify a strong location for long-term growth. Their advisory support was practical and data-driven.'
  },
  {
    name: 'Adaeze N.',
    role: 'Property Owner',
    quote:
      'From tenant sourcing to maintenance support, their property management service has been excellent and reliable.'
  }
]
</script>
