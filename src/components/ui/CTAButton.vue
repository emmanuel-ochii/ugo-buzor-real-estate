<template>
  <component
    :is="tag"
    :href="href"
    :type="tag === 'button' ? 'button' : undefined"
    class="focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300"
    :class="variantClasses"
    @click="$emit('click', $event)"
  >
    {{ label }}
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  href: {
    type: String,
    default: '#'
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline'].includes(value)
  },
  as: {
    type: String,
    default: 'a',
    validator: (value) => ['a', 'button'].includes(value)
  }
})

defineEmits(['click'])

const tag = computed(() => props.as)

const variantClasses = computed(() => {
  if (props.variant === 'secondary') {
    return 'bg-brand-primary text-white hover:bg-[#102a67]'
  }

  if (props.variant === 'outline') {
    return 'border border-white text-white hover:bg-white hover:text-brand-primary'
  }

  return 'bg-brand-accent text-white hover:bg-[#1172d3]'
})
</script>
