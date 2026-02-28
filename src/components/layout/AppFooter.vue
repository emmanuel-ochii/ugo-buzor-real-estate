<template>
  <footer class="bg-brand-footer text-slate-200">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-4">
      <div>
        <UbLogo variant="light" />
        <p class="mt-4 text-sm leading-6 text-slate-300">
          Professional real estate solutions in Enugu State and beyond.
        </p>
        <p class="mt-2 text-sm font-semibold text-brand-gold">RC No: 3674806</p>
      </div>

      <div>
        <h3 class="font-heading text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="link in quickLinks" :key="link.label">
            <RouterLink
              :to="{ path: '/', hash: link.hash }"
              class="inline-flex transition hover:text-brand-accent"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-heading text-sm font-bold uppercase tracking-wider text-white">Services</h3>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="service in topServices" :key="service.id" class="flex items-start gap-2">
            <ChevronRightIcon class="mt-0.5 h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>{{ service.title }}</span>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-heading text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
        <ul class="mt-4 space-y-3 text-sm">
          <li class="flex items-center gap-2"><PhoneIcon class="h-4 w-4 text-brand-accent" />08131239122</li>
          <li class="flex items-center gap-2"><EnvelopeIcon class="h-4 w-4 text-brand-accent" />Okolochris20@gmail.com</li>
          <li class="flex items-center gap-2"><MapPinIcon class="h-4 w-4 text-brand-accent" />Enugu State, Nigeria</li>
          <li>
            <a
              href="https://instagram.com/ugobuzor_"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 transition hover:text-brand-accent"
            >
              <CameraIcon class="h-4 w-4 text-brand-accent" /> @ugobuzor_
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/15 py-4 text-center text-xs text-slate-300">
      © 2025 Ugo-Buzor Real Estate. RC No: 3674806. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
import { CameraIcon, ChevronRightIcon, EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import { RouterLink } from 'vue-router'
import { services } from '../../data/services'
import UbLogo from '../branding/UbLogo.vue'

const quickLinks = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Properties', hash: '#properties' },
  { label: 'Contact', hash: '#contact' }
]

const topServices = services.slice(0, 5)
</script>
