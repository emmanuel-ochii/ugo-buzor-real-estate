<template>
  <section class="bg-white py-20">
    <div class="mx-auto max-w-7xl px-4 md:px-8">
      <SectionHeader
        title="Featured Properties"
        subtitle="Discover curated listings across Enugu's top residential and commercial locations."
      />

      <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PropertyCard v-for="item in properties" :key="item.id" :property="item" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { properties } from '../../data/properties'
import PropertyCard from '../ui/PropertyCard.vue'
import SectionHeader from '../ui/SectionHeader.vue'
</script>
