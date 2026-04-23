<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AppIcon from './ui/AppIcon.vue'
import { updateConsent } from '../composables/useAnalytics'

const COOKIE_KEY = 'wc2026-cookie-consent'

const visible = ref(false)
const showDetail = ref(false)

const analytics = ref(true)
const advertising = ref(true)

onMounted(() => {
  const saved = localStorage.getItem(COOKIE_KEY)
  if (!saved) {
    // 初回訪問: 少し遅らせて表示
    setTimeout(() => {
      visible.value = true
    }, 800)
  }
})

function acceptAll() {
  save({ analytics: true, advertising: true })
}

function rejectOptional() {
  save({ analytics: false, advertising: false })
}

function saveCustom() {
  save({ analytics: analytics.value, advertising: advertising.value })
}

function save(prefs: { analytics: boolean; advertising: boolean }) {
  localStorage.setItem(COOKIE_KEY, JSON.stringify({ ...prefs, savedAt: Date.now() }))
  updateConsent(prefs.analytics, prefs.advertising)
  visible.value = false
}
</script>

<template>
  <Transition name="banner">
    <div v-if="visible" class="cookie-banner" role="dialog" aria-label="Cookie 使用の同意">
      <div class="banner-inner">
        <!-- コンパクト表示 -->
        <template v-if="!showDetail">
          <div class="banner-main">
            <div class="banner-text">
              <AppIcon name="shield" class="banner-icon" />
              <div>
                <p class="banner-title">Cookie の使用について</p>
                <p class="banner-desc">
                  当サイトはアクセス解析・広告配信のために Cookie を使用しています。
                  <RouterLink to="/privacy" class="banner-link" @click="visible = false">プライバシーポリシー</RouterLink>
                </p>
              </div>
            </div>
            <div class="banner-actions">
              <button class="btn-detail" @click="showDetail = true">詳細設定</button>
              <button class="btn-reject" @click="rejectOptional">必須のみ</button>
              <button class="btn-accept" @click="acceptAll">すべて同意</button>
            </div>
          </div>
        </template>

        <!-- 詳細設定表示 -->
        <template v-else>
          <div class="detail-wrap">
            <div class="detail-header">
              <p class="banner-title">Cookie の詳細設定</p>
              <button class="btn-close" @click="showDetail = false" aria-label="閉じる">
                <AppIcon name="x" class="close-icon" />
              </button>
            </div>

            <div class="cookie-options">
              <!-- 必須 Cookie (常にON) -->
              <div class="cookie-row">
                <div class="cookie-info">
                  <p class="cookie-name">必須 Cookie</p>
                  <p class="cookie-desc">サイトの基本機能（お気に入り保存、スタメン保存）に必要です。無効にできません。</p>
                </div>
                <div class="toggle toggle--disabled">
                  <span class="toggle-on">常時ON</span>
                </div>
              </div>

              <!-- アクセス解析 -->
              <div class="cookie-row">
                <div class="cookie-info">
                  <p class="cookie-name">アクセス解析（Google Analytics）</p>
                  <p class="cookie-desc">サイト改善のためのアクセス状況を計測します。</p>
                </div>
                <label class="toggle" :class="{ 'toggle--on': analytics }">
                  <input v-model="analytics" type="checkbox" class="toggle-input" />
                  <span class="toggle-slider"></span>
                </label>
              </div>

              <!-- 広告 Cookie -->
              <div class="cookie-row">
                <div class="cookie-info">
                  <p class="cookie-name">広告・アフィリエイト計測</p>
                  <p class="cookie-desc">広告の効果測定・アフィリエイトの成果計測に使用します。</p>
                </div>
                <label class="toggle" :class="{ 'toggle--on': advertising }">
                  <input v-model="advertising" type="checkbox" class="toggle-input" />
                  <span class="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div class="detail-actions">
              <button class="btn-reject" @click="rejectOptional">必須のみ</button>
              <button class="btn-accept" @click="saveCustom">設定を保存</button>
            </div>
          </div>
        </template>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie-banner {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 9000;
  padding: 0 16px 16px;
  pointer-events: none;
}

.banner-inner {
  max-width: 900px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.97);
  border: 1px solid rgba(127, 191, 255, 0.3);
  border-radius: 16px;
  box-shadow: 0 -4px 40px rgba(0, 0, 0, 0.12), 0 8px 32px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  pointer-events: all;
  overflow: hidden;
}

/* ===== コンパクト ===== */
.banner-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 18px 22px;
  flex-wrap: wrap;
}

.banner-text {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex: 1;
  min-width: 200px;
}

.banner-icon {
  width: 20px;
  height: 20px;
  color: var(--wc-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.banner-title {
  font-size: 0.88rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 3px;
}

.banner-desc {
  font-size: 0.78rem;
  color: rgba(0, 0, 0, 0.6);
  line-height: 1.6;
}

.banner-link {
  color: var(--wc-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.banner-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  flex-wrap: wrap;
}

/* ===== ボタン ===== */
.btn-detail {
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.55);
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}
.btn-detail:hover {
  background: rgba(0, 0, 0, 0.06);
  color: #111;
}

.btn-reject {
  padding: 7px 14px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.6);
  background: rgba(0, 0, 0, 0.06);
  border: none;
  cursor: pointer;
  transition: background 0.15s;
}
.btn-reject:hover {
  background: rgba(0, 0, 0, 0.1);
}

.btn-accept {
  padding: 7px 18px;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 800;
  color: #fff;
  background: var(--wc-accent);
  border: none;
  cursor: pointer;
  transition: opacity 0.15s, transform 0.15s;
}
.btn-accept:hover {
  opacity: 0.88;
  transform: translateY(-1px);
}

/* ===== 詳細設定 ===== */
.detail-wrap {
  padding: 22px 22px 18px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.btn-close {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: rgba(0, 0, 0, 0.4);
  transition: color 0.15s;
}
.btn-close:hover { color: #111; }
.close-icon { width: 18px; height: 18px; }

.cookie-options {
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  overflow: hidden;
}

.cookie-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.cookie-row:last-child { border-bottom: none; }

.cookie-info { flex: 1; }

.cookie-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: #111;
  margin-bottom: 3px;
}
.cookie-desc {
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.55);
  line-height: 1.5;
}

/* ===== トグル ===== */
.toggle {
  position: relative;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
  cursor: pointer;
}

.toggle-input {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}

.toggle-slider {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.18);
  border-radius: 24px;
  transition: background 0.2s;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  left: 3px;
  top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.toggle--on .toggle-slider {
  background: var(--wc-accent);
}

.toggle--on .toggle-slider::before {
  transform: translateX(20px);
}

.toggle--disabled {
  cursor: default;
  opacity: 0.6;
}

.toggle-on {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--wc-accent);
  white-space: nowrap;
}

.detail-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* ===== トランジション ===== */
.banner-enter-active {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease;
}
.banner-leave-active {
  transition: transform 0.3s ease-in, opacity 0.25s ease;
}
.banner-enter-from,
.banner-leave-to {
  transform: translateY(110%);
  opacity: 0;
}
</style>
