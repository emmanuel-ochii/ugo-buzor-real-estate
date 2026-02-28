import { createApp } from 'vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import App from './App.vue'
import router from './router'
import lazy from './directives/lazy'
import './assets/main.css'

const app = createApp(App)
app.directive('lazy', lazy)
app.use(router)

router.afterEach(() => {
  window.setTimeout(() => {
    AOS.refreshHard()
  }, 150)
})

router.isReady().then(() => {
  AOS.init({
    duration: 700,
    once: true,
    easing: 'ease-out-cubic',
    offset: 70
  })

  app.mount('#app')
})
