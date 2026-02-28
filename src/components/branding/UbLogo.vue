<template>
  <div
    class="inline-flex flex-col items-center justify-center gap-1 text-center"
    :style="{ transform: `scale(${sizeScale})` }"
  >
    <svg
      class="h-12 w-12 shrink-0"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 30L32 10L56 30"
        :stroke="palette.stroke"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M16 28V52H48V28"
        :stroke="palette.stroke"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <text x="18" y="45" :fill="palette.text" font-size="23" font-family="Montserrat" font-weight="800">
        UB
      </text>
    </svg>
    <div class="leading-tight">
      <p class="font-heading text-sm font-extrabold tracking-wide" :style="{ color: palette.text }">
        UGO-BUZOR
      </p>
      <p class="font-heading text-[0.56rem] font-semibold tracking-[0.2em]" :style="{ color: palette.subtext }">
        REAL ESTATE
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'dark',
    validator: (value) => ['dark', 'light'].includes(value)
  },
  size: {
    type: String,
    default: 'md'
  }
})

const palette = computed(() => {
  if (props.variant === 'light') {
    return {
      stroke: '#FFFFFF',
      text: '#FFFFFF',
      subtext: '#CBD5E1'
    }
  }

  return {
    stroke: '#1A3C8F',
    text: '#1A3C8F',
    subtext: '#1C1C1C'
  }
})

const sizeScale = computed(() => {
  if (props.size === 'sm') return 0.85
  if (props.size === 'lg') return 1.2
  return 1
})
</script>
