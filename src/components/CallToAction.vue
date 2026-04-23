<script setup lang="ts">
import { computed } from 'vue'
import { useWorldCupStore } from '../stores/worldcup'
import AppIcon from './ui/AppIcon.vue'

const store = useWorldCupStore()

const isReady = computed(() =>
  store.timePrefs.wakeUp && store.timePrefs.departure && store.timePrefs.arrival
)

function generateSchedule() {
  if (!isReady.value) {
    alert('まず時間帯を入力してください（起床・出発・帰宅）')
    return
  }
  alert(
    `スケジュール生成中...\n` +
    `応援チーム: ${store.selectedCount}カ国\n` +
    `起床: ${store.timePrefs.wakeUp} / 出発: ${store.timePrefs.departure} / 帰宅: ${store.timePrefs.arrival}`
  )
}
</script>

<template>
  <section class="cta-section">
    <div class="cta-inner">
      <p class="cta-label">READY?</p>
      <h2 class="cta-title">準備はいいですか？</h2>
      <p class="cta-sub">
        選択したチームと生活リズムをもとに、<br>
        最適なW杯観戦スケジュールを自動生成します。
      </p>

      <div class="cta-status">
        <div class="status-item" :class="{ done: store.timePrefs.wakeUp && store.timePrefs.departure && store.timePrefs.arrival }">
          <AppIcon
            :name="(store.timePrefs.wakeUp && store.timePrefs.departure && store.timePrefs.arrival) ? 'check-circle' : 'clock'"
            class="status-icon"
          />
          <span>時間帯{{ (store.timePrefs.wakeUp && store.timePrefs.departure && store.timePrefs.arrival) ? '入力済み' : '未入力' }}</span>
        </div>
        <AppIcon name="arrow-right" class="status-divider" />
        <div class="status-item" :class="{ done: store.selectedCount > 0 }">
          <AppIcon
            :name="store.selectedCount > 0 ? 'check-circle' : 'flag'"
            class="status-icon"
          />
          <span>{{ store.selectedCount > 0 ? `${store.selectedCount}カ国選択中` : 'チーム未選択' }}</span>
        </div>
      </div>

      <button
        class="cta-btn btn-squareshot btn-squareshot--lg"
        :class="{ 'is-ready': isReady }"
        @click="generateSchedule"
      >
        スケジュールを自動生成する
        <AppIcon name="arrow-right" class="btn-arrow" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  background:
    radial-gradient(ellipse at 50% 100%, rgba(127, 191, 255, 0.07) 0%, transparent 55%),
    var(--wc-claret-deep);
  padding: 130px 24px;
  text-align: center;
}

.cta-inner {
  max-width: 660px;
  margin: 0 auto;
}

.cta-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--wc-sky);
  margin-bottom: 14px;
}

.cta-title {
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: 800;
  color: var(--wc-white);
  margin-bottom: 20px;
  letter-spacing: -0.02em;
}

.cta-sub {
  color: rgba(255, 255, 255, 0.62);
  font-size: 1rem;
  line-height: 1.75;
  margin-bottom: 44px;
}

.cta-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 44px;
  flex-wrap: wrap;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.45);
  padding: 8px 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 100px;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.status-item.done {
  color: var(--wc-sky);
  border-color: rgba(127, 191, 255, 0.45);
  background: rgba(127, 191, 255, 0.1);
  transform: scale(1.03);
}

.status-icon {
  width: 16px;
  height: 16px;
}

.status-divider {
  color: rgba(255, 255, 255, 0.2);
  width: 18px;
  height: 18px;
}

/* CTA button */
.cta-btn {
  --btn-bg: rgba(255, 255, 255, 0.08);
  --btn-bg-pressed: rgba(255, 255, 255, 0.12);
  --btn-text: rgba(255, 255, 255, 0.7);
  --btn-border: rgba(255, 255, 255, 0.3);
  --btn-shadow: rgba(0, 0, 0, 0.9);
  gap: 12px;
  letter-spacing: 0.02em;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Ready state: pulse glow */
.cta-btn.is-ready {
  --btn-bg: var(--wc-sky);
  --btn-bg-pressed: var(--wc-sky-dark);
  --btn-text: #0d0d18;
  --btn-border: #0d0d18;
  --btn-shadow: #0d0d18;
  animation: pulseGlow 2.4s ease-in-out infinite;
}

.cta-btn.is-ready:hover {
  --btn-bg: var(--wc-sky-bright);
  animation: none;
  transform: translateY(-2px);
}

.btn-arrow {
  transition: transform 0.2s;
  width: 18px;
  height: 18px;
}

.cta-btn:hover .btn-arrow {
  transform: translateX(5px);
}
</style>
