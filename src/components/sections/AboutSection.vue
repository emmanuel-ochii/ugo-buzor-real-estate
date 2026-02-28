<template>
  <section class="bg-white py-20" data-aos="fade-up">
    <div class="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
      <div>
        <SectionHeader
          align="left"
          title="About Ugo-Buzor"
          subtitle="A trusted Enugu-based real estate company delivering transparent, professional, and results-driven property solutions."
        />
        <p class="mt-5 text-slate-700">
          Ugo-Buzor Real Estate (RC No: 3674806) helps families, professionals, and investors secure high-value properties with confidence. We understand Enugu's neighborhoods, growth corridors, and evolving property opportunities.
        </p>
        <p class="mt-4 text-slate-700">
          Our mission is to make real estate transactions seamless from discovery and due diligence to acquisition, leasing, management, and long-term portfolio growth.
        </p>
      </div>

      <div class="relative">
        <img
          v-lazy="aboutImage"
          loading="lazy"
          alt="Team discussing real estate plans"
          class="h-[420px] w-full rounded-3xl object-cover shadow-soft"
        />
        <div class="absolute -bottom-5 left-5 rounded-xl bg-brand-primary px-4 py-3 text-sm font-semibold text-white shadow-lg">
          Enugu State Focused • Nationwide Reach
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from '../ui/SectionHeader.vue'

const aboutImage = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
</script>
