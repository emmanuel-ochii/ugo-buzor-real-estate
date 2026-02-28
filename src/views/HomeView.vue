<template>
  <div>
    <AppNavbar />
    <HeroSection id="home" />
    <AboutSection id="about" />
    <ServicesSection id="services" />
    <PropertiesSection id="properties" />
    <WhyUsSection />
    <TestimonialsSection />
    <ContactSection id="contact" />
    <AppFooter />
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import AppFooter from '../components/layout/AppFooter.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import HeroSection from '../components/sections/HeroSection.vue'
import PropertiesSection from '../components/sections/PropertiesSection.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import TestimonialsSection from '../components/sections/TestimonialsSection.vue'
import WhyUsSection from '../components/sections/WhyUsSection.vue'

const route = useRoute()

watch(
  () => route.hash,
  (hash) => {
    if (!hash) {
      return
    }

    window.setTimeout(() => {
      const target = document.querySelector(hash)
      if (!target) {
        return
      }

      target.classList.remove('hash-highlight')
      void target.offsetWidth
      target.classList.add('hash-highlight')

      window.setTimeout(() => {
        target.classList.remove('hash-highlight')
      }, 1200)
    }, 220)
  },
  { immediate: true }
)
</script>
