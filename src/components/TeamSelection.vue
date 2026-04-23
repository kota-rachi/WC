<script setup lang="ts">
import { ref } from 'vue'
import { useWorldCupStore, ALL_TEAMS } from '../stores/worldcup'
import AppIcon from './ui/AppIcon.vue'

const store = useWorldCupStore()

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', { eager: true, query: '?url', import: 'default' })
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

// Track recently toggled team for bounce animation
const recentlyToggled = ref<string | null>(null)
function handleToggle(id: string) {
  store.toggleTeam(id)
  recentlyToggled.value = id
  setTimeout(() => { recentlyToggled.value = null }, 400)
}
</script>

<template>
  <section id="teams" class="teams-section">
    <div class="section-inner">
      <div class="teams-header">
        <div class="header-text">
          <h2 class="section-title">応援するチームを選択</h2>
          <p class="section-sub">優先的に見たい国を選んでください（全48カ国）</p>
        </div>
        <div class="counter-badge" :class="{ 'counter-pop': store.selectedCount > 0 }">
          <span class="counter-num">{{ store.selectedCount }}</span>
          <span class="counter-divider">/</span>
          <span class="counter-total">48</span>
          <span class="counter-label">選択中</span>
        </div>
      </div>

      <div class="teams-grid">
        <button
          v-for="team in ALL_TEAMS"
          :key="team.id"
          class="team-btn"
          :class="{
            'is-selected': store.isSelected(team.id),
            'is-po': team.isPO,
            'is-bounce': recentlyToggled === team.id,
          }"
          :aria-pressed="store.isSelected(team.id)"
          :title="team.name + ' (グループ' + team.group + ')'"
          @click="handleToggle(team.id)"
        >
          <img
            v-if="team.flagFile"
            :src="getFlagUrl(team.flagFile)"
            :alt="team.name"
            class="team-flag-img"
          />
          <AppIcon v-else name="flag" class="team-flag-fallback" />
          <span class="team-name">{{ team.name }}</span>
          <span class="team-group">G{{ team.group }}</span>
          <span v-if="store.isSelected(team.id)" class="selected-mark">
            <AppIcon name="check-circle" class="h-4 w-4" />
          </span>
        </button>
      </div>

      <p class="teams-note">
        <AppIcon name="trophy" class="inline-block h-4 w-4 text-blue-500" />
        プレーオフ出場枠（確定次第更新）
      </p>
    </div>
  </section>
</template>

<style scoped>
.teams-section {
  background: var(--wc-claret-dark);
  padding: 100px 24px;
}

.section-inner {
  max-width: 1240px;
  margin: 0 auto;
}

.teams-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 48px;
  flex-wrap: wrap;
}

.section-title {
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 800;
  color: var(--wc-white);
  margin-bottom: 8px;
  letter-spacing: -0.015em;
}

.section-sub {
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.9rem;
}

/* Counter badge */
.counter-badge {
  flex-shrink: 0;
  background: rgba(127, 191, 255, 0.1);
  border: 1.5px solid rgba(127, 191, 255, 0.35);
  border-radius: 14px;
  padding: 14px 22px;
  display: flex;
  align-items: baseline;
  gap: 5px;
  transition: border-color 0.3s, background 0.3s;
}

.counter-badge.counter-pop {
  border-color: rgba(127, 191, 255, 0.6);
  background: rgba(127, 191, 255, 0.16);
}

.counter-num {
  font-size: 2.2rem;
  font-weight: 900;
  color: var(--wc-sky);
  line-height: 1;
  min-width: 2ch;
  text-align: right;
  transition: color 0.2s;
}

.counter-divider {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.35);
}

.counter-total {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.4);
  margin-right: 8px;
}

.counter-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.45);
  letter-spacing: 0.05em;
}

/* Team grid */
.teams-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 10px;
}

/* Team button */
.team-btn {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  border: 1.5px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  padding: 16px 8px 12px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition:
    background 0.18s,
    border-color 0.18s,
    transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.22s;
  font-family: inherit;
  overflow: hidden;
}

/* Ripple effect */
.team-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 120%;
  padding-bottom: 120%;
  border-radius: 50%;
  background: rgba(127, 191, 255, 0.25);
  transform: translate(-50%, -50%) scale(0);
  opacity: 0;
  pointer-events: none;
}

.team-btn:active::before {
  animation: rippleEffect 0.4s ease-out forwards;
}

@keyframes rippleEffect {
  0%   { transform: translate(-50%, -50%) scale(0); opacity: 0.8; }
  100% { transform: translate(-50%, -50%) scale(1);   opacity: 0; }
}

.team-btn:hover {
  background: rgba(127, 191, 255, 0.1);
  border-color: rgba(127, 191, 255, 0.4);
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.team-btn.is-selected {
  background: rgba(127, 191, 255, 0.16);
  border-color: var(--wc-sky);
  box-shadow: 0 0 0 2px rgba(127, 191, 255, 0.25), 0 8px 24px rgba(127, 191, 255, 0.15);
  transform: translateY(-2px);
}

.team-btn.is-bounce {
  animation: popBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.team-btn.is-po {
  opacity: 0.5;
}

.team-flag-img {
  width: 34px;
  height: 24px;
  border-radius: 6px;
  object-fit: cover;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s;
}

.team-btn:hover .team-flag-img {
  transform: scale(1.08);
}

.team-flag-fallback {
  width: 26px;
  height: 26px;
  color: rgba(255, 255, 255, 0.45);
}

.team-name {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--wc-white);
  text-align: center;
  line-height: 1.3;
  word-break: keep-all;
}

.team-group {
  font-size: 0.58rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.38);
  letter-spacing: 0.04em;
}

.selected-mark {
  position: absolute;
  top: 7px;
  right: 8px;
  width: 18px;
  height: 18px;
  background: rgba(127, 191, 255, 0.2);
  border: 1px solid rgba(127, 191, 255, 0.4);
  border-radius: 50%;
  color: var(--wc-sky);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: popBounce 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.teams-note {
  margin-top: 28px;
  text-align: center;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.3);
}
</style>
