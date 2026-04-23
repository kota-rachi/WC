<script setup lang="ts">
import { useWorldCupStore } from '../stores/worldcup'
import AppIcon, { type AppIconName } from './ui/AppIcon.vue'

const store = useWorldCupStore()

const fields = [
  { key: 'wakeUp' as const, label: '起床時間', iconName: 'clock' as AppIconName, placeholder: '06:30' },
  { key: 'departure' as const, label: '出発・始業時間', iconName: 'train' as AppIconName, placeholder: '09:00' },
  { key: 'arrival' as const, label: '帰宅時間', iconName: 'home' as AppIconName, placeholder: '19:30' },
] as const
</script>

<template>
  <section id="schedule" class="form-section">
    <div class="section-inner">
      <p class="section-label">THE CURATOR</p>
      <h2 class="section-title">あなたの時間を教えてください</h2>
      <p class="section-sub">日常のリズムをもとに、最適な視聴プランを提案します</p>

      <div class="form-card">
        <div class="fields-grid">
          <div
            v-for="f in fields"
            :key="f.key"
            class="field-wrap"
            :class="{ 'is-filled': store.timePrefs[f.key] }"
          >
            <label class="field-label">
              <AppIcon :name="f.iconName" class="h-4 w-4 field-label-icon" />
              {{ f.label }}
            </label>
            <input
              v-model="store.timePrefs[f.key]"
              type="time"
              class="field-input"
            />
            <span class="field-check" :class="{ visible: store.timePrefs[f.key] }">✓</span>
          </div>
        </div>

        <div class="form-hint">
          <AppIcon name="lightbulb" class="h-4 w-4 hint-icon" />
          <span>すべて入力すると、視聴可能な時間帯が自動で計算されます</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.form-section {
  background: var(--wc-claret);
  padding: 100px 24px;
}

.section-inner {
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
}

.section-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--wc-sky);
  margin-bottom: 10px;
}

.section-title {
  font-size: clamp(1.8rem, 3.5vw, 2.6rem);
  font-weight: 800;
  color: var(--wc-white);
  margin-bottom: 12px;
  letter-spacing: -0.015em;
}

.section-sub {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  margin-bottom: 48px;
}

.form-card {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(127, 191, 255, 0.22);
  border-radius: 22px;
  padding: 44px 40px 36px;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.form-card:focus-within {
  border-color: rgba(127, 191, 255, 0.5);
  box-shadow: 0 0 0 4px rgba(127, 191, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.1);
}

.fields-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

@media (max-width: 768px) {
  .fields-grid {
    grid-template-columns: 1fr;
  }

  .form-card {
    padding: 28px 20px;
  }
}

.field-wrap {
  position: relative;
  background: rgba(255, 255, 255, 0.07);
  border: 1.5px solid rgba(127, 191, 255, 0.2);
  border-radius: 14px;
  padding: 18px 20px 16px;
  text-align: left;
  transition: border-color 0.25s, background 0.25s, transform 0.25s, box-shadow 0.25s;
}

.field-wrap:focus-within {
  border-color: var(--wc-sky);
  background: rgba(127, 191, 255, 0.1);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(127, 191, 255, 0.15);
}

.field-wrap.is-filled {
  background: rgba(127, 191, 255, 0.13);
  border-color: var(--wc-sky);
}

.field-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 12px;
  transition: color 0.2s;
}

.field-wrap:focus-within .field-label {
  color: var(--wc-sky);
}

.field-label-icon {
  color: var(--wc-sky);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.field-wrap:focus-within .field-label-icon {
  transform: scale(1.2) rotate(-8deg);
}

.field-input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  color: var(--wc-white);
  font-size: 1.5rem;
  font-weight: 700;
  font-family: inherit;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.field-input::-webkit-calendar-picker-indicator {
  filter: invert(0.7) sepia(1) saturate(3) hue-rotate(175deg);
  cursor: pointer;
  opacity: 0.7;
}

.field-check {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 22px;
  height: 22px;
  background: var(--wc-sky);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  font-weight: 800;
  color: #0d0d18;
  opacity: 0;
  transform: scale(0.4) rotate(-30deg);
  transition: opacity 0.25s, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.field-check.visible {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}

.form-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.4);
}

.hint-icon {
  color: var(--wc-sky);
  animation: spinSlow 6s linear infinite;
  flex-shrink: 0;
}
</style>
