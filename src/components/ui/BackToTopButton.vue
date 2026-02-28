<template>
  <button
    v-if="isVisible"
    type="button"
    class="focus-ring fixed bottom-24 right-4 z-40 rounded-full bg-brand-primary p-3 text-white shadow-lg transition hover:bg-[#102a67] md:right-6"
    aria-label="Back to top"
    @click="scrollTop"
  >
    <ArrowUpIcon class="h-5 w-5" aria-hidden="true" />
  </button>
</template>

<script setup>
import { ArrowUpIcon } from '@heroicons/vue/24/solid'
import { onMounted, onUnmounted, ref } from 'vue'

const isVisible = ref(false)

const handleScroll = () => {
  isVisible.value = window.scrollY > 400
}

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
