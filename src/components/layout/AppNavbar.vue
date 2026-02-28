<template>
  <header class="fixed top-0 z-50 w-full transition-all duration-300" :class="isScrolled ? 'bg-white shadow-md' : 'bg-transparent'">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
      <RouterLink to="/" class="focus-ring rounded-md" aria-label="Ugo-Buzor home">
        <UbLogo :variant="isScrolled ? 'dark' : 'light'" size="sm" />
      </RouterLink>

      <ul class="hidden items-center gap-7 md:flex">
        <li v-for="link in links" :key="link.label">
          <RouterLink
            :to="{ path: '/', hash: link.hash }"
            class="focus-ring text-sm font-semibold transition"
            :class="isScrolled ? 'text-brand-primary hover:text-brand-accent' : 'text-white hover:text-brand-gold'"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="hidden md:block">
        <a
          href="mailto:Okolochris20@gmail.com"
          class="focus-ring inline-flex rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1172d3]"
        >
          Get in Touch
        </a>
      </div>

      <button
        type="button"
        class="focus-ring inline-flex rounded-lg p-2 md:hidden"
        :class="isScrolled ? 'text-brand-primary' : 'text-white'"
        aria-label="Toggle menu"
        :aria-expanded="isMenuOpen ? 'true' : 'false'"
        aria-controls="mobile-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <Bars3Icon v-if="!isMenuOpen" class="h-6 w-6" />
        <XMarkIcon v-else class="h-6 w-6" />
      </button>
    </nav>

    <Transition name="mobile-menu">
      <div v-if="isMenuOpen" id="mobile-menu" class="border-t border-slate-200 bg-white px-4 py-4 shadow-md md:hidden">
        <ul class="space-y-4">
          <li v-for="link in links" :key="`mobile-${link.label}`">
            <RouterLink
              :to="{ path: '/', hash: link.hash }"
              class="focus-ring block rounded px-2 py-1 text-sm font-semibold text-brand-primary hover:text-brand-accent"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
        <a
          href="mailto:Okolochris20@gmail.com"
          class="focus-ring mt-4 inline-flex w-full justify-center rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-white hover:bg-[#1172d3]"
        >
          Get in Touch
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import UbLogo from '../branding/UbLogo.vue'

const route = useRoute()
const isMenuOpen = ref(false)
const isScrolled = ref(false)

const links = [
  { label: 'Home', hash: '#home' },
  { label: 'About', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Properties', hash: '#properties' },
  { label: 'Contact', hash: '#contact' }
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 80
}

const handleEscape = (event) => {
  if (event.key === 'Escape') {
    isMenuOpen.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleEscape)
})
</script>

<style scoped>
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.25s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
