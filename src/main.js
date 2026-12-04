import { createApp } from 'vue'
import { MotionPlugin } from '@vueuse/motion'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
import { progressiveImage } from './directives/progressiveImage'

createApp(App)
  .use(router)
  .use(MotionPlugin)
  .directive('progressive-image', progressiveImage)
  .mount('#app')
