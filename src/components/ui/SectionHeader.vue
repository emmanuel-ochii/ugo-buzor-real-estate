<template>
  <div :class="wrapperClass">
    <h2 class="section-title text-brand-primary" :class="titleClass">{{ title }}</h2>
    <p class="section-subtitle" :class="subtitleClass">{{ subtitle }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  align: {
    type: String,
    default: 'center',
    validator: (value) => ['left', 'center'].includes(value)
  }
})

const isLeft = computed(() => props.align === 'left')

const wrapperClass = computed(() => (isLeft.value ? 'max-w-2xl' : 'mx-auto max-w-3xl text-center'))
const titleClass = computed(() => (isLeft.value ? 'text-left' : 'text-center'))
const subtitleClass = computed(() => (isLeft.value ? 'text-left' : 'text-center'))
</script>
