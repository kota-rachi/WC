<script setup lang="ts">
import { GA } from '../composables/useAnalytics'

export interface AffiliateBanner {
  id: string
  href: string
  imgSrc: string
  imgWidth: number
  imgHeight: number
  trackingSrc: string
  alt?: string
  label?: string
}

withDefaults(
  defineProps<{
    banners: AffiliateBanner[]
    title?: string
    cols?: 3 | 4
  }>(),
  {
    title: undefined,
    cols: 3,
  },
)

function handleClick(banner: AffiliateBanner) {
  GA.affiliateClick(banner.label ?? banner.id, banner.href)
}
</script>

<template>
  <section class="aff-section">
    <!-- セクション見出し -->
    <div v-if="title" class="aff-header">
      <span class="aff-pr-badge">PR</span>
      <span class="aff-title">{{ title }}</span>
    </div>
    <div v-else class="aff-header">
      <span class="aff-pr-badge">PR</span>
      <span class="aff-title">広告・スポンサー</span>
    </div>

    <!-- グリッド -->
    <div class="aff-grid" :class="`aff-grid--cols${cols}`">
      <div
        v-for="banner in banners"
        :key="banner.id"
        class="aff-card"
      >
        <!-- アフィリエイトリンク本体 -->
        <a
          :href="banner.href"
          rel="nofollow noopener noreferrer"
          target="_blank"
          class="aff-link"
          :aria-label="banner.label ?? '広告'"
          @click="handleClick(banner)"
        >
          <img
            :src="banner.imgSrc"
            :width="banner.imgWidth"
            :height="banner.imgHeight"
            :alt="banner.alt ?? ''"
            class="aff-img"
            loading="lazy"
            decoding="async"
          />
        </a>

        <!-- 1×1 計測ピクセル: レイアウト外に隔離 -->
        <img
          :src="banner.trackingSrc"
          width="1"
          height="1"
          alt=""
          aria-hidden="true"
          class="aff-pixel"
        />

        <!-- バナーラベル -->
        <span v-if="banner.label" class="aff-label">{{ banner.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ===== セクション ===== */
.aff-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.aff-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.aff-pr-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fff;
  background: #e85d1a;
  border-radius: 4px;
  padding: 2px 6px;
  flex-shrink: 0;
}

.aff-title {
  font-size: 0.72rem;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.4);
  letter-spacing: 0.06em;
}

/* ===== グリッド ===== */
.aff-grid {
  display: grid;
  gap: 20px;
  /* スマホ: 1列 */
  grid-template-columns: 1fr;
}

/* タブレット(600px〜): 2列 */
@media (min-width: 600px) {
  .aff-grid { grid-template-columns: repeat(2, 1fr); }
}

/* PC(960px〜): 3列 */
@media (min-width: 960px) {
  .aff-grid--cols3 { grid-template-columns: repeat(3, 1fr); }
  .aff-grid--cols4 { grid-template-columns: repeat(3, 1fr); }
}

/* 大画面(1200px〜): 4列（cols4 指定時のみ） */
@media (min-width: 1200px) {
  .aff-grid--cols4 { grid-template-columns: repeat(4, 1fr); }
}

/* ===== カード ===== */
.aff-card {
  position: relative;           /* 計測ピクセルの絶対配置基準 */
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* バナーサイズによらず高さを統一（幅の 67% ≒ 300:200 相当） */
  aspect-ratio: 3 / 2;
  transition: box-shadow 0.22s ease, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
}

.aff-card:hover {
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}

/* ===== リンク・画像 ===== */
.aff-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 16px;
}

.aff-img {
  /* カード内で収まるように最大幅・高さを制限 */
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}

/* ===== 計測ピクセル: レイアウトに影響させない ===== */
.aff-pixel {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px !important;
  height: 1px !important;
  opacity: 0;
  pointer-events: none;
  overflow: hidden;
}

/* ===== バナーラベル ===== */
.aff-label {
  position: absolute;
  bottom: 8px;
  right: 10px;
  font-size: 0.62rem;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.3);
  pointer-events: none;
  letter-spacing: 0.04em;
}
</style>
