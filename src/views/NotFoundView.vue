<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import { useSeo } from '../composables/useSeo'

useSeo({
  title: 'ページが見つかりません',
  description: 'お探しのページは移動・削除されたか、URLが間違っている可能性があります。',
  noindex: true,
})
</script>

<template>
  <div class="page">
    <div class="page-inner">
      <div class="not-found-wrap">
        <p class="error-code">404</p>
        <AppIcon name="search" class="error-icon" />
        <h1 class="error-title">ページが見つかりません</h1>
        <p class="error-desc">
          お探しのページは移動・削除されたか、URLが間違っている可能性があります。
        </p>
        <RouterLink to="/" class="btn-home">
          <AppIcon name="home" class="btn-icon" />
          トップページへ戻る
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 64px;
  min-height: 100vh;
  background: var(--wc-bg);
  display: flex;
  align-items: center;
}

.page-inner {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 48px 24px 80px;
}

.not-found-wrap {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.error-code {
  font-size: clamp(5rem, 16vw, 8rem);
  font-weight: 900;
  color: rgba(127, 191, 255, 0.25);
  letter-spacing: -0.04em;
  line-height: 1;
  margin-bottom: -8px;
}

.error-icon {
  width: 48px;
  height: 48px;
  color: var(--wc-accent);
  opacity: 0.7;
}

.error-title {
  font-size: 1.4rem;
  font-weight: 800;
  color: #111;
}

.error-desc {
  font-size: 0.88rem;
  color: rgba(0, 0, 0, 0.55);
  line-height: 1.7;
  max-width: 340px;
}

.btn-home {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  padding: 12px 28px;
  background: var(--wc-accent);
  color: #fff;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: opacity 0.15s, transform 0.15s;
}
.btn-home:hover {
  opacity: 0.88;
  transform: translateY(-2px);
}

.btn-icon {
  width: 16px;
  height: 16px;
}
</style>
