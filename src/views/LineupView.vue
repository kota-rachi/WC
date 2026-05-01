<script setup lang="ts">
import { ref, computed } from 'vue'
import html2canvas from 'html2canvas'
import { useLineupStore, FORMATIONS, SQUAD_TEAM_IDS, type PosType } from '../stores/lineup'
import { ALL_TEAMS } from '../stores/worldcup'

import AppIcon from '../components/ui/AppIcon.vue'
import { useSeo, buildBreadcrumbSchema, SITE_URL } from '../composables/useSeo'

useSeo({
  title: '予想スタメン作成ツール | W杯2026 フォーメーション・選手配置',
  description:
    'W杯2026出場48チームの予想スタメンをフォーメーションで作成。選手登録・配置・画像保存ができる無料ツール。',
  jsonLd: buildBreadcrumbSchema([
    { name: 'ホーム', url: SITE_URL },
    { name: '予想スタメン', url: `${SITE_URL}/lineup` },
  ]),
})

const store = useLineupStore()

// 連盟ごとにグループ分けして表示
const CONFEDERATION_LABELS: Record<string, string> = {
  CONCACAF: '北中米カリブ海 (CONCACAF)',
  AFC:      'アジア (AFC)',
  CAF:      'アフリカ (CAF)',
  CONMEBOL: '南米 (CONMEBOL)',
  OFC:      'オセアニア (OFC)',
  UEFA:     'ヨーロッパ (UEFA)',
}
const CONFEDERATION_ORDER = ['CONCACAF', 'AFC', 'CAF', 'CONMEBOL', 'OFC', 'UEFA']

// 全チームを連盟ごとにグループ化
const teamsByConfederation = computed(() =>
  CONFEDERATION_ORDER.map(conf => ({
    label: CONFEDERATION_LABELS[conf]!,
    teams: ALL_TEAMS.filter(t => t.confederation === conf),
  }))
)

const hasSquad = (teamId: string) => SQUAD_TEAM_IDS.includes(teamId)

const currentTeam = computed(() =>
  ALL_TEAMS.find(t => t.id === store.selectedTeamId)
)

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', { eager: true, query: '?url', import: 'default' })
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

// スロットに配置された選手のフルネームを返す
function fullPlayerName(slotId: string): string {
  const pid = store.lineup[slotId]
  if (!pid) return ''
  return store.getPlayerById(pid)?.name ?? ''
}

function slotNumber(slotId: string): number | null {
  const pid = store.lineup[slotId]
  if (!pid) return null
  return store.getPlayerById(pid)?.number ?? null
}

// ===== 画像ダウンロード =====
// ===== スカッド登録フォーム =====
const newNumber = ref<number | ''>('')
const newPos = ref<PosType>('GK')
const newName = ref('')
const addError = ref('')

function submitAddPlayer() {
  addError.value = ''
  const num = Number(newNumber.value)
  if (!newNumber.value || isNaN(num) || num < 1 || num > 99) {
    addError.value = '背番号は1〜99で入力してください'
    return
  }
  if (!newName.value.trim()) {
    addError.value = '選手名を入力してください'
    return
  }
  store.addSquadPlayer(num, newPos.value, newName.value.trim())
  newNumber.value = ''
  newName.value = ''
}

// ===== 画像ダウンロード =====
const captureRef = ref<HTMLElement | null>(null)
const isDownloading = ref(false)

async function downloadLineupImage() {
  if (!captureRef.value || isDownloading.value) return
  isDownloading.value = true
  try {
    const canvas = await html2canvas(captureRef.value, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      logging: false,
    })
    const teamId = store.selectedTeamId
    const formation = store.selectedFormationId.replace(/-/g, '')
    const link = document.createElement('a')
    link.download = `${teamId}_${formation}_lineup.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } finally {
    isDownloading.value = false
  }
}
</script>

<template>
  <div class="page">
    <!-- ヘッダーエリア -->
    <div class="page-hero">
      <div class="hero-inner">
        <h1 class="hero-title">
          <AppIcon name="trophy" class="h-5 w-5 text-blue-600/70" />
          予想スタメン
        </h1>
        <p class="hero-sub">フォーメーションを選んで、好きな選手を配置しよう</p>
      </div>
    </div>

    <div class="builder-layout">
      <!-- 左パネル: コントロール + ピッチ -->
      <div class="left-panel">
        <!-- チーム選択 -->
        <div class="control-block">
          <label class="control-label">チームを選択</label>
          <select
            class="team-select"
            :value="store.selectedTeamId"
            @change="store.setTeam(($event.target as HTMLSelectElement).value)"
          >
            <optgroup
              v-for="group in teamsByConfederation"
              :key="group.label"
              :label="group.label"
            >
              <option
                v-for="t in group.teams"
                :key="t.id"
                :value="t.id"
              >{{ t.name }}{{ hasSquad(t.id) ? '' : ' ※' }}</option>
            </optgroup>
          </select>
          <p class="squad-note">※ 選手データ未登録（フォーメーションのみ利用可）</p>
        </div>

        <!-- フォーメーション選択 -->
        <div class="control-block">
          <label class="control-label">フォーメーション</label>
          <div class="formation-tabs">
            <button
              v-for="f in FORMATIONS"
              :key="f.id"
              class="formation-tab btn-squareshot btn-squareshot--xs"
              :class="{ active: store.selectedFormationId === f.id }"
              @click="store.setFormation(f.id)"
            >{{ f.name }}</button>
          </div>
        </div>

        <!-- 画像キャプチャ対象エリア -->
        <div ref="captureRef" class="capture-card">
          <!-- キャプチャ用ヘッダー -->
          <div class="capture-header">
            <img
              v-if="currentTeam?.flagFile"
              :src="getFlagUrl(currentTeam.flagFile)"
              :alt="currentTeam?.name ?? ''"
              class="capture-flag-img"
            />
            <AppIcon v-else name="flag" class="capture-flag-fallback" />
            <div class="capture-team-info">
              <span class="capture-team-name">{{ currentTeam?.name }}</span>
              <span class="capture-formation-badge">{{ store.selectedFormationId }}</span>
            </div>
            <span class="capture-wc-label">W杯2026 予想スタメン</span>
          </div>

          <!-- サッカーピッチ -->
          <div class="pitch-wrap">
            <!-- フィールド背景・ライン -->
            <div class="pitch">
              <div class="pitch-line center-line"></div>
              <div class="pitch-circle center-circle"></div>
              <div class="pitch-box penalty-top"></div>
              <div class="pitch-box penalty-bottom"></div>
            </div>
            <!-- ポジションスロット（pitch の外に出してオーバーフロー回避）-->
            <div class="pitch-slots">
              <button
                v-for="slot in store.currentFormation.slots"
                :key="slot.id"
                class="pos-slot"
                :class="{
                  filled: !!store.lineup[slot.id],
                  active: store.activeSlotId === slot.id,
                  [`pos-${slot.posType.toLowerCase()}`]: true,
                }"
                :style="{ left: slot.x + '%', top: slot.y + '%' }"
                @click="store.openSlot(slot.id)"
                :title="slot.label"
              >
                <span v-if="store.lineup[slot.id]" class="slot-number">
                  {{ slotNumber(slot.id) }}
                </span>
                <span v-else class="slot-label">{{ slot.label }}</span>

                <button
                  v-if="store.lineup[slot.id]"
                  class="remove-btn"
                  @click.stop="store.removePlayer(slot.id)"
                  title="外す"
                >×</button>

                <!-- フルネームを円の下に表示 -->
                <span v-if="store.lineup[slot.id]" class="slot-name-tag">
                  {{ fullPlayerName(slot.id) }}
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- ボタン群 -->
        <div class="action-btns">
          <!-- 画像ダウンロードボタン -->
          <button
            class="download-btn btn-squareshot btn-squareshot--full"
            :class="{ loading: isDownloading }"
            :disabled="isDownloading"
            @click="downloadLineupImage"
          >
            <AppIcon
              :name="isDownloading ? 'loader' : 'camera'"
              class="download-btn-icon"
              :class="{ spinning: isDownloading }"
            />
            <span>{{ isDownloading ? '画像を生成中…' : '画像でダウンロード' }}</span>
          </button>

          <!-- リセットボタン -->
          <button class="reset-btn btn-squareshot btn-squareshot--full" @click="store.setFormation(store.selectedFormationId)">
            <AppIcon name="rotate-ccw" class="h-4 w-4" />
            スタメンをリセット
          </button>
        </div>
      </div>

      <!-- 右パネル: 選手ピッカー -->
      <div class="right-panel">
        <!-- スロット未選択 -->
        <div v-if="!store.activeSlotId" class="picker-placeholder">
          <AppIcon name="hand" class="placeholder-icon" />
          <p>ピッチ上のポジションをクリックして<br>選手を配置してください</p>
        </div>

        <!-- 選手ピッカー -->
        <div v-else class="player-picker">
          <div class="picker-header">
            <span class="picker-pos-badge">{{ store.activeSlotPosType }}</span>
            <span class="picker-title">選手を選択</span>
            <button class="picker-close" @click="store.openSlot(store.activeSlotId!)" title="閉じる">
              <AppIcon name="x" class="h-4 w-4" />
            </button>
          </div>

          <div v-if="store.pickablePlayers.length === 0" class="picker-empty">
            <template v-if="!hasSquad(store.selectedTeamId)">
              このチームの選手データはまだ登録されていません
            </template>
            <template v-else>
              このポジションに配置できる選手がいません
            </template>
          </div>

          <div v-else class="player-list">
            <button
              v-for="player in store.pickablePlayers"
              :key="player.id"
              class="player-item"
              @click="store.assignPlayer(store.activeSlotId!, player.id)"
            >
              <span class="player-number">{{ player.number }}</span>
              <span class="player-name">{{ player.name }}</span>
              <span class="player-pos-tag">{{ player.position }}</span>
            </button>
          </div>
        </div>

        <!-- 現在のスタメン一覧 -->
        <div class="lineup-summary">
          <h3 class="summary-title">配置済み選手</h3>
          <div v-if="Object.keys(store.lineup).length === 0" class="summary-empty">
            まだ選手が配置されていません
          </div>
          <div v-else class="summary-list">
            <div
              v-for="slot in store.currentFormation.slots"
              :key="slot.id"
              class="summary-row"
              :class="{ empty: !store.lineup[slot.id] }"
            >
              <span class="summary-pos">{{ slot.label }}</span>
              <template v-if="store.lineup[slot.id]">
                <span class="summary-num">{{ store.getPlayerById(store.lineup[slot.id]!)?.number }}</span>
                <span class="summary-name">{{ store.getPlayerById(store.lineup[slot.id]!)?.name }}</span>
              </template>
              <span v-else class="summary-unset">— 未配置</span>
            </div>
          </div>
        <!-- スカッド管理 -->
        <div class="squad-editor">
          <h3 class="summary-title">
            選手登録
            <span class="squad-count">{{ store.currentSquad.length }}名</span>
          </h3>

          <!-- 選手一覧 -->
          <div v-if="store.currentSquad.length === 0" class="summary-empty">
            選手が登録されていません
          </div>
          <div v-else class="squad-list">
            <div
              v-for="player in store.currentSquad"
              :key="player.id"
              class="squad-row"
            >
              <span class="squad-num">{{ player.number }}</span>
              <span class="squad-pos" :class="`squad-pos--${player.position.toLowerCase()}`">{{ player.position }}</span>
              <span class="squad-name">{{ player.name }}</span>
              <button class="squad-delete-btn" @click="store.deleteSquadPlayer(player.id)" title="削除">×</button>
            </div>
          </div>

          <!-- 追加フォーム -->
          <form class="squad-add-form" @submit.prevent="submitAddPlayer">
            <div class="squad-add-row">
              <input
                v-model.number="newNumber"
                type="number"
                min="1"
                max="99"
                placeholder="背番号"
                class="squad-num-input"
              />
              <select v-model="newPos" class="squad-pos-select">
                <option value="GK">GK</option>
                <option value="DF">DF</option>
                <option value="MF">MF</option>
                <option value="FW">FW</option>
              </select>
              <input
                v-model="newName"
                type="text"
                placeholder="選手名"
                class="squad-name-input"
              />
              <button type="submit" class="squad-add-btn">登録</button>
            </div>
            <p v-if="addError" class="squad-add-error">{{ addError }}</p>
          </form>
        </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: 64px;
  min-height: 100vh;
  background: var(--wc-bg);
}

/* ヒーロー */
.page-hero {
  background: linear-gradient(
      180deg,
      rgba(127, 191, 255, 0.12) 0%,
      rgba(127, 191, 255, 0.00) 70%
    ),
    var(--wc-bg);
  padding: 40px 24px 36px;
  border-bottom: 1px solid rgba(127, 191, 255, 0.18);
  text-align: center;
  animation: fadeIn 0.4s ease-out both;
}

.hero-inner { max-width: 600px; margin: 0 auto; }

.hero-title {
  font-size: clamp(1.5rem, 3.5vw, 2.2rem);
  font-weight: 800;
  color: var(--wc-text);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.hero-sub {
  font-size: 0.9rem;
  color: rgba(31, 41, 55, 0.6);
}

/* ビルダーレイアウト */
.builder-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px 60px;
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 32px;
  align-items: start;
}

@media (max-width: 900px) {
  .builder-layout {
    grid-template-columns: 1fr;
    padding: 20px 14px 40px;
  }
}

/* コントロールブロック */
.control-block { margin-bottom: 16px; }

.control-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(31, 41, 55, 0.65);
  text-transform: uppercase;
  margin-bottom: 8px;
}

.team-select {
  width: 100%;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  color: rgba(15, 23, 42, 0.92);
  font-size: 1rem;
  font-weight: 600;
  font-family: inherit;
  padding: 10px 14px;
  cursor: pointer;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.2s;
}

.team-select:focus {
  border-color: rgba(127, 191, 255, 0.55);
  box-shadow: 0 0 0 3px rgba(127, 191, 255, 0.18);
}

.team-select option {
  background: #fff;
  color: rgba(15, 23, 42, 0.92);
}

.squad-note {
  margin-top: 6px;
  font-size: 0.68rem;
  color: rgba(100, 116, 139, 0.75);
}

/* フォーメーションタブ */
.formation-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.formation-tab {
  font-weight: 800;
}

.formation-tab.active {
  --btn-bg: var(--wc-accent);
  --btn-bg-pressed: var(--wc-sky-dark);
  --btn-text: #0d0d18;
  --btn-border: #0d0d18;
  --btn-shadow: #0d0d18;
}

/* ===== キャプチャカード ===== */
.capture-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  overflow: hidden;
  margin-bottom: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.capture-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px 12px;
  background: linear-gradient(180deg, rgba(127, 191, 255, 0.12), rgba(127, 191, 255, 0.02));
  border-bottom: 1px solid rgba(127, 191, 255, 0.12);
}

.capture-flag-img {
  width: 28px;
  height: 20px;
  border-radius: 6px;
  object-fit: cover;
  flex-shrink: 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
}

.capture-flag-fallback {
  width: 22px;
  height: 22px;
  color: rgba(31, 41, 55, 0.45);
  flex-shrink: 0;
}

.capture-team-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.capture-team-name {
  font-size: 1rem;
  font-weight: 800;
  color: rgba(15, 23, 42, 0.92);
  line-height: 1;
}

.capture-formation-badge {
  display: inline-block;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--wc-sky-dark);
  background: rgba(127, 191, 255, 0.1);
  border: 1px solid rgba(127, 191, 255, 0.3);
  border-radius: 100px;
  padding: 2px 8px;
  width: fit-content;
}

.capture-wc-label {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: rgba(100, 116, 139, 0.95);
  text-align: right;
  white-space: nowrap;
}

/* ===== ピッチ ===== */
.pitch-wrap {
  padding: 12px;
  position: relative; /* pitch-slots の基準 */
}

.pitch {
  position: relative;
  width: 100%;
  aspect-ratio: 7 / 10;
  background: #2a6e23;
  border-radius: 10px;
  border: 2px solid rgba(255,255,255,0.25);
  overflow: hidden; /* フィールドラインのクリップのみ */
  /* 芝のストライプ */
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 9%,
      rgba(0,0,0,0.06) 9%,
      rgba(0,0,0,0.06) 10%
    ),
    linear-gradient(180deg, #2a6e23 0%, #336b27 50%, #2a6e23 100%);
}

/* 選手スロット用オーバーレイ（名前が円の下にはみ出しても消えないよう pitch の外に配置）*/
.pitch-slots {
  position: absolute;
  /* pitch-wrap のパディング分だけオフセット */
  top: 12px;
  left: 12px;
  right: 12px;
  bottom: 12px;
  pointer-events: none; /* クリックはボタン自身が受ける */
}

/* センターライン */
.center-line {
  position: absolute;
  top: 50%;
  left: 3%;
  right: 3%;
  height: 1.5px;
  background: rgba(255,255,255,0.5);
  transform: translateY(-50%);
}

/* センターサークル */
.center-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 22%;
  aspect-ratio: 1;
  border: 1.5px solid rgba(255,255,255,0.5);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

/* ペナルティエリア */
.pitch-box {
  position: absolute;
  left: 20%;
  right: 20%;
  height: 14%;
  border: 1.5px solid rgba(255,255,255,0.4);
}

.penalty-top { top: 0; border-top: none; }
.penalty-bottom { bottom: 0; border-bottom: none; }

/* ポジションスロット */
.pos-slot {
  position: absolute;
  pointer-events: all; /* pitch-slots が none なのでボタン自身で受ける */
  /*
    transform: translate(-50%, -50%) で中心を left/top の座標に合わせる。
    アニメーション keyframes には必ずこの translate を含めて
    ずれを防ぐ。
  */
  transform: translate(-50%, -50%);
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.4);
  background: rgba(26, 5, 16, 0.75);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: inherit;
  padding: 2px;
  transition: border-color 0.22s, background 0.22s, box-shadow 0.22s;
  z-index: 2;
}

.pos-slot:hover {
  border-color: var(--wc-sky);
  background: rgba(26, 5, 16, 0.92);
  transform: translate(-50%, -50%) scale(1.1);
  box-shadow: 0 4px 16px rgba(127, 191, 255, 0.35);
}

.pos-slot.active {
  border-color: var(--wc-sky);
  animation: pulseGlow 2s ease-in-out infinite;
}

.pos-slot.filled {
  animation: fadeSlideUp 0.25s ease-out both;
}

/* ポジション別カラー */
.pos-slot.pos-gk { background: rgba(100,50,0,0.88); border-color: #d4a017; }
.pos-slot.pos-df { background: rgba(15,30,70,0.88); border-color: #6090e0; }
.pos-slot.pos-mf { background: rgba(0,70,30,0.88); border-color: #50c060; }
.pos-slot.pos-fw { background: rgba(80,10,10,0.88); border-color: #e05050; }

/* 背番号 */
.slot-number {
  font-size: 0.78rem;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.92);
  line-height: 1;
}

/* 空スロットのポジションラベル */
.slot-label {
  font-size: 0.62rem;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.85);
  text-align: center;
  line-height: 1;
}

/* フルネームを円の下に表示 */
.slot-name-tag {
  position: absolute;
  /* pos-slot の layout box の下端 (top: 100%) から少し下 */
  top: calc(100% + 3px);
  left: 50%;
  /*
    親の translate(-50%,-50%) で左に -27px ずれているので、
    自身の translateX(-50%) で名前幅の半分だけさらに左に寄せて
    視覚的に円の中心の真下に来るようにする。
  */
  transform: translateX(-50%);
  white-space: nowrap;
  font-size: 0.65rem;
  font-weight: 700;
  color: #fff;
  text-shadow:
    0 1px 4px rgba(0,0,0,1),
    0 0 8px rgba(0,0,0,0.9),
    1px 1px 0 rgba(0,0,0,0.8);
  pointer-events: none;
  letter-spacing: 0.01em;
}

/* 削除ボタン */
.remove-btn {
  position: absolute;
  /* 円の右上に来るよう layout box 基準で調整 */
  top: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(220,50,50,0.92);
  border: none;
  color: white;
  font-size: 0.6rem;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  z-index: 3;
  transition: background 0.15s;
  pointer-events: all;
}
.remove-btn:hover { background: #ff2222; }

/* ===== アニメーション（translate を含めてずれを防ぐ）===== */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) translateY(6px) scale(0.82);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) translateY(0) scale(1);
  }
}

@keyframes pulseGlow {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    box-shadow: 0 0 0 4px rgba(127, 191, 255, 0.35);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.05);
    box-shadow: 0 0 0 8px rgba(127, 191, 255, 0.1);
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes spinSlow {
  to { transform: rotate(360deg); }
}

/* ===== ボタン群 ===== */
.action-btns {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 画像ダウンロードボタン */
.download-btn {
  --btn-bg: var(--wc-accent);
  --btn-bg-pressed: var(--wc-sky-dark);
  --btn-text: #0d0d18;
  --btn-border: #0d0d18;
  --btn-shadow: #0d0d18;
  gap: 8px;
  letter-spacing: 0.03em;
}

.download-btn:disabled,
.download-btn.loading {
  opacity: 0.65;
}

.download-btn-icon {
  width: 18px;
  height: 18px;
}

.download-btn-icon.spinning {
  animation: spin 0.9s linear infinite;
}

.reset-btn {
  --btn-bg: #fff;
  --btn-bg-pressed: #f3f4f6;
  --btn-text: rgba(31, 41, 55, 0.82);
  gap: 8px;
}

/* ===== 右パネル ===== */
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.picker-placeholder {
  background: #fff;
  border: 1.5px dashed rgba(127, 191, 255, 0.35);
  border-radius: 12px;
  padding: 40px 24px;
  text-align: center;
  color: rgba(100, 116, 139, 0.95);
  font-size: 0.875rem;
  line-height: 1.7;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  animation: fadeIn 0.4s ease-out both;
}

.placeholder-icon {
  display: block;
  width: 36px;
  height: 36px;
  margin: 0 auto 12px;
  color: var(--wc-accent);
  animation: spinSlow 5s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 選手ピッカー */
.player-picker {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.picker-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.picker-pos-badge {
  padding: 3px 10px;
  border-radius: 100px;
  background: rgba(127, 191, 255, 0.1);
  border: 1px solid rgba(127, 191, 255, 0.3);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--wc-sky-dark);
  letter-spacing: 0.06em;
}

.picker-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: rgba(15, 23, 42, 0.92);
  flex: 1;
}

.picker-close {
  background: none;
  border: none;
  color: rgba(100, 116, 139, 0.95);
  font-size: 0.9rem;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: color 0.15s;
}

.picker-close:hover { color: rgba(15, 23, 42, 0.92); }

.picker-empty {
  padding: 24px;
  text-align: center;
  color: rgba(100, 116, 139, 0.95);
  font-size: 0.85rem;
}

.player-list {
  max-height: 320px;
  overflow-y: auto;
}

.player-item {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  cursor: pointer;
  font-family: inherit;
  transition: background 0.12s;
  text-align: left;
}

.player-item:hover {
  background: rgba(127, 191, 255, 0.08);
  transform: translateX(3px);
}
.player-item:last-child { border-bottom: none; }

.player-number {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(127, 191, 255, 0.12);
  color: var(--wc-sky-dark);
  font-size: 0.78rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.player-name {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(15, 23, 42, 0.92);
  flex: 1;
}

.player-pos-tag {
  font-size: 0.65rem;
  font-weight: 700;
  color: rgba(100, 116, 139, 0.95);
  letter-spacing: 0.06em;
}

/* スタメンサマリー */
.lineup-summary {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.summary-title {
  font-size: 0.82rem;
  font-weight: 700;
  color: rgba(100, 116, 139, 0.95);
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  letter-spacing: 0.06em;
}

.summary-empty {
  padding: 20px 16px;
  font-size: 0.82rem;
  color: rgba(100, 116, 139, 0.95);
}

.summary-list { padding: 6px 0; }

.summary-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 16px;
  font-size: 0.82rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}

.summary-row:last-child { border-bottom: none; }
.summary-row.empty { opacity: 0.45; }

.summary-pos {
  width: 40px;
  font-size: 0.68rem;
  font-weight: 700;
  color: rgba(100, 116, 139, 0.95);
  letter-spacing: 0.05em;
  flex-shrink: 0;
}

.summary-num {
  width: 24px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--wc-sky-dark);
  text-align: right;
  flex-shrink: 0;
}

.summary-name {
  font-weight: 600;
  color: rgba(15, 23, 42, 0.92);
}

.summary-unset {
  color: rgba(100, 116, 139, 0.95);
  font-size: 0.78rem;
}

/* ===== スカッド管理 ===== */
.squad-editor {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.squad-count {
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(100, 116, 139, 0.75);
  margin-left: 8px;
}

.squad-list {
  max-height: 280px;
  overflow-y: auto;
}

.squad-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
  font-size: 0.82rem;
}

.squad-row:last-child { border-bottom: none; }

.squad-num {
  width: 28px;
  font-size: 0.78rem;
  font-weight: 800;
  color: var(--wc-sky-dark);
  text-align: right;
  flex-shrink: 0;
}

.squad-pos {
  width: 28px;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: center;
  border-radius: 4px;
  padding: 1px 4px;
  flex-shrink: 0;
  color: #fff;
}
.squad-pos--gk { background: #b07a10; }
.squad-pos--df { background: #1e4fa0; }
.squad-pos--mf { background: #1a7a40; }
.squad-pos--fw { background: #a02020; }

.squad-name {
  flex: 1;
  font-weight: 600;
  color: rgba(15, 23, 42, 0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.squad-delete-btn {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(220, 50, 50, 0.1);
  border: none;
  color: rgba(200, 40, 40, 0.8);
  font-size: 0.75rem;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.15s, color 0.15s;
}
.squad-delete-btn:hover {
  background: rgba(220, 50, 50, 0.85);
  color: #fff;
}

/* 追加フォーム */
.squad-add-form {
  padding: 12px 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  background: rgba(127, 191, 255, 0.04);
}

.squad-add-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.squad-num-input {
  width: 62px;
  padding: 7px 8px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 0.82rem;
  font-family: inherit;
  text-align: center;
  outline: none;
  flex-shrink: 0;
  -moz-appearance: textfield;
}
.squad-num-input::-webkit-outer-spin-button,
.squad-num-input::-webkit-inner-spin-button { -webkit-appearance: none; }
.squad-num-input:focus { border-color: rgba(127, 191, 255, 0.6); box-shadow: 0 0 0 3px rgba(127, 191, 255, 0.15); }

.squad-pos-select {
  width: 62px;
  padding: 7px 4px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 0.82rem;
  font-family: inherit;
  font-weight: 700;
  outline: none;
  flex-shrink: 0;
  cursor: pointer;
}
.squad-pos-select:focus { border-color: rgba(127, 191, 255, 0.6); box-shadow: 0 0 0 3px rgba(127, 191, 255, 0.15); }

.squad-name-input {
  flex: 1;
  padding: 7px 10px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 0.82rem;
  font-family: inherit;
  outline: none;
  min-width: 0;
}
.squad-name-input:focus { border-color: rgba(127, 191, 255, 0.6); box-shadow: 0 0 0 3px rgba(127, 191, 255, 0.15); }

.squad-add-btn {
  padding: 7px 14px;
  background: var(--wc-accent);
  border: 1.5px solid #0d0d18;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.15s;
}
.squad-add-btn:hover { background: var(--wc-sky-dark); color: #fff; }

.squad-add-error {
  margin-top: 6px;
  font-size: 0.72rem;
  color: #c0392b;
}
</style>
