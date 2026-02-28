<template>
  <section class="bg-slate-50 py-20">
    <div class="mx-auto max-w-7xl px-4 md:px-8">
      <SectionHeader
        title="Our Services"
        subtitle="Comprehensive real estate services tailored to individuals, businesses, and investors in Enugu and across Nigeria."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard v-for="service in services" :key="service.id" :service="service" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { services } from '../../data/services'
import ServiceCard from '../ui/ServiceCard.vue'
import SectionHeader from '../ui/SectionHeader.vue'
</script>
