<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { RouterView, useRouter, useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import CookieBanner from './components/CookieBanner.vue'
import { initAnalytics, trackPageView } from './composables/useAnalytics'

const router = useRouter()
const route = useRoute()

onMounted(() => {
  // Cookie同意済みの場合はGA4をすぐに初期化
  initAnalytics()
})

// SPAルート変更ごとにページビューを送信
watch(
  () => router.currentRoute.value,
  (to) => {
    trackPageView(to.path, document.title)
  },
)
</script>

<template>
  <AppHeader />
  <RouterView :key="route.fullPath" />
  <AppFooter />
  <CookieBanner />
</template>
