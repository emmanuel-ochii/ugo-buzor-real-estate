<template>
  <LoadingSpinner v-if="showLoader" />
  <div v-else class="bg-white text-brand-dark">
    <RouterView v-slot="{ Component }">
      <Transition name="page-fade" mode="out-in">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
    <BackToTopButton />
    <WhatsAppFloat />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import LoadingSpinner from './components/ui/LoadingSpinner.vue'
import BackToTopButton from './components/ui/BackToTopButton.vue'
import WhatsAppFloat from './components/ui/WhatsAppFloat.vue'

const route = useRoute()
const showLoader = ref(true)

onMounted(() => {
  window.setTimeout(() => {
    showLoader.value = false
  }, 1100)
})
</script>
