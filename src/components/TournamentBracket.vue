<script setup lang="ts">
import { ref, computed, reactive, watch, onMounted, onBeforeUnmount } from 'vue'
import { ALL_TEAMS, TOURNAMENT_KICKOFFS_BY_ROUND } from '../stores/worldcup'

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

// ===== Types =====
interface TournamentTeam {
  id: string | null
  name: string
  flag: string
}

interface TournamentMatch {
  team1: TournamentTeam
  team2: TournamentTeam
  score1: string
  score2: string
  winner: 1 | 2 | null  // 1 = team1 won, 2 = team2 won
}

// ===== Constants =====
const ROUND_LABELS = ['ROUND OF 32', 'ROUND OF 16', 'QUARTER-FINALS', 'SEMI-FINALS', 'FINAL']

const EMPTY_TEAM: TournamentTeam = { id: null, name: '未定', flag: '' }

// ===== State =====
function createEmptyMatch(): TournamentMatch {
  return {
    team1: { ...EMPTY_TEAM },
    team2: { ...EMPTY_TEAM },
    score1: '',
    score2: '',
    winner: null,
  }
}

// rounds[r][m] = match
const rounds = reactive<TournamentMatch[][]>([
  Array.from({ length: 16 }, createEmptyMatch), // R32
  Array.from({ length: 8 }, createEmptyMatch),  // R16
  Array.from({ length: 4 }, createEmptyMatch),  // QF
  Array.from({ length: 2 }, createEmptyMatch),  // SF
  Array.from({ length: 1 }, createEmptyMatch),  // Final
])

const champion = computed<TournamentTeam | null>(() => {
  const final = rounds[4]?.[0]
  if (!final?.winner) return null
  return final.winner === 1 ? final.team1 : final.team2
})

// ===== Team options for selects =====
const teamOptions = computed(() =>
  ALL_TEAMS.map(t => ({ id: t.id, name: t.name, flag: t.flagFile ?? '' }))
)

function kickoffText(roundIdx: number, matchIdx: number): string {
  const kickoff = TOURNAMENT_KICKOFFS_BY_ROUND[roundIdx]?.[matchIdx]
  if (!kickoff) return ''
  const d = new Date(kickoff.date)
  const day = ['日', '月', '火', '水', '木', '金', '土'][d.getDay()]
  const dateLabel = `${d.getMonth() + 1}/${d.getDate()}(${day})`
  return `${dateLabel} ${kickoff.time} JST`
}

// ===== Logic: propagate winner to next round =====
function getWinner(match: TournamentMatch): TournamentTeam | null {
  if (match.winner === 1) return match.team1
  if (match.winner === 2) return match.team2
  return null
}

function propagateWinner(roundIdx: number, matchIdx: number) {
  if (roundIdx >= 4) return
  const currentMatch = rounds[roundIdx]?.[matchIdx]
  if (!currentMatch) return
  const winner = getWinner(currentMatch)
  const nextMatchIdx = Math.floor(matchIdx / 2)
  const isTeam1 = matchIdx % 2 === 0
  const nextMatch = rounds[roundIdx + 1]?.[nextMatchIdx]
  if (!nextMatch) return
  const slot: TournamentTeam = winner
    ? { id: winner.id, name: winner.name, flag: winner.flag }
    : { ...EMPTY_TEAM }
  if (isTeam1) {
    nextMatch.team1 = slot
  } else {
    nextMatch.team2 = slot
  }
  // If next match had a winner that's now invalid, clear it
  if (nextMatch.winner !== null) {
    const prevWinnerId = nextMatch.winner === 1 ? nextMatch.team1.id : nextMatch.team2.id
    if (!winner || prevWinnerId !== winner.id) {
      nextMatch.score1 = ''
      nextMatch.score2 = ''
      nextMatch.winner = null
      propagateWinner(roundIdx + 1, nextMatchIdx)
    }
  }
}

// Watch scores to auto-determine winner
watch(
  rounds,
  () => {
    for (let r = 0; r < rounds.length; r++) {
      const roundMatches = rounds[r]
      if (!roundMatches) continue
      for (let m = 0; m < roundMatches.length; m++) {
        const match = roundMatches[m]
        if (!match) continue
        const s1 = parseInt(match.score1)
        const s2 = parseInt(match.score2)
        if (!isNaN(s1) && !isNaN(s2) && match.score1 !== '' && match.score2 !== '') {
          if (s1 > s2 && match.winner !== 1) {
            match.winner = 1
            propagateWinner(r, m)
          } else if (s2 > s1 && match.winner !== 2) {
            match.winner = 2
            propagateWinner(r, m)
          }
          // Equal scores: don't auto-set winner (manual click needed)
        }
      }
    }
  },
  { deep: true }
)

function selectWinner(roundIdx: number, matchIdx: number, which: 1 | 2) {
  const match = rounds[roundIdx]?.[matchIdx]
  if (!match) return
  if (match.winner === which) {
    // Toggle off
    match.winner = null
    propagateWinner(roundIdx, matchIdx)
  } else {
    match.winner = which
    propagateWinner(roundIdx, matchIdx)
  }
}

function onTeamSelect(matchIdx: number, which: 1 | 2, teamId: string) {
  const match = rounds[0]?.[matchIdx]
  if (!match) return
  if (teamId === '') {
    if (which === 1) match.team1 = { ...EMPTY_TEAM }
    else match.team2 = { ...EMPTY_TEAM }
  } else {
    const t = ALL_TEAMS.find(t => t.id === teamId)
    if (!t) return
    const slot: TournamentTeam = { id: t.id, name: t.name, flag: t.flagFile ?? '' }
    if (which === 1) match.team1 = slot
    else match.team2 = slot
  }
  // Clear results downstream
  match.score1 = ''
  match.score2 = ''
  match.winner = null
  propagateWinner(0, matchIdx)
}

// ===== Drag-to-scroll =====
const bracketEl = ref<HTMLElement | null>(null)
let isDragging = false
let startX = 0
let scrollLeft = 0

function onMouseDown(e: MouseEvent) {
  isDragging = true
  startX = e.pageX - (bracketEl.value?.offsetLeft ?? 0)
  scrollLeft = bracketEl.value?.scrollLeft ?? 0
  if (bracketEl.value) bracketEl.value.style.cursor = 'grabbing'
}
function onMouseMove(e: MouseEvent) {
  if (!isDragging || !bracketEl.value) return
  e.preventDefault()
  const x = e.pageX - (bracketEl.value?.offsetLeft ?? 0)
  const walk = (x - startX) * 1.5
  bracketEl.value.scrollLeft = scrollLeft - walk
}
function onMouseUp() {
  isDragging = false
  if (bracketEl.value) bracketEl.value.style.cursor = 'grab'
}

onMounted(() => {
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('mousemove', onMouseMove)
})
onBeforeUnmount(() => {
  window.removeEventListener('mouseup', onMouseUp)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <div class="bracket-wrapper">
    <!-- Usage hint -->
    <div class="bracket-hint">
      <strong>使い方:</strong> 1回戦のチームを選択し、スコアを入力してください。<br />
      ※同点時や手動で勝者を決めたい場合は、チームの行を直接クリックします。
    </div>

    <!-- Scrollable bracket -->
    <div
      ref="bracketEl"
      class="bracket-scroll"
      @mousedown.prevent="onMouseDown"
    >
      <div class="bracket-inner">
        <!-- Rounds -->
        <div
          v-for="(roundMatches, rIdx) in rounds"
          :key="rIdx"
          class="bracket-round"
          :class="`round-${rIdx}`"
        >
          <div class="round-label">{{ ROUND_LABELS[rIdx] }}</div>

          <div class="match-column">
            <div
              v-for="(match, mIdx) in roundMatches"
              :key="mIdx"
              class="match-wrapper"
              :class="[`match-wrapper--r${rIdx}`, mIdx % 2 === 0 ? 'match-wrapper--even' : 'match-wrapper--odd']"
            >
              <div class="match-card">
                <div v-if="kickoffText(rIdx, mIdx)" class="kickoff-row">
                  {{ kickoffText(rIdx, mIdx) }}
                </div>
                <!-- Team 1 row -->
                <div
                  class="team-row"
                  :class="{ 'team-row--winner': match.winner === 1, 'team-row--loser': match.winner === 2 }"
                  @click="selectWinner(rIdx, mIdx, 1)"
                >
                  <!-- Flag / select (R32 only) -->
                  <div class="team-flag-cell">
                    <template v-if="rIdx === 0">
                      <select
                        class="team-select"
                        :value="match.team1.id ?? ''"
                        @change.stop="onTeamSelect(mIdx, 1, ($event.target as HTMLSelectElement).value)"
                        @click.stop
                        @mousedown.stop
                      >
                        <option value="">チームを選択</option>
                        <option v-for="t in teamOptions" :key="t.id" :value="t.id">
                          {{ t.name }}
                        </option>
                      </select>
                    </template>
                    <template v-else>
                      <img
                        v-if="match.team1.flag"
                        :src="getFlagUrl(match.team1.flag)"
                        :alt="match.team1.name"
                        class="flag-img"
                      />
                      <span v-else class="flag-placeholder">🏳</span>
                      <span class="team-name">{{ match.team1.name }}</span>
                    </template>
                  </div>
                  <!-- Score -->
                  <input
                    v-if="rIdx === 0 || match.team1.id !== null"
                    type="number"
                    min="0"
                    class="score-input"
                    :value="match.score1"
                    @input.stop="match.score1 = ($event.target as HTMLInputElement).value"
                    @click.stop
                    @mousedown.stop
                    placeholder="-"
                  />
                  <span v-else class="score-dash">-</span>
                </div>

                <!-- Team 2 row -->
                <div
                  class="team-row team-row--bottom"
                  :class="{ 'team-row--winner': match.winner === 2, 'team-row--loser': match.winner === 1 }"
                  @click="selectWinner(rIdx, mIdx, 2)"
                >
                  <div class="team-flag-cell">
                    <template v-if="rIdx === 0">
                      <select
                        class="team-select"
                        :value="match.team2.id ?? ''"
                        @change.stop="onTeamSelect(mIdx, 2, ($event.target as HTMLSelectElement).value)"
                        @click.stop
                        @mousedown.stop
                      >
                        <option value="">チームを選択</option>
                        <option v-for="t in teamOptions" :key="t.id" :value="t.id">
                          {{ t.name }}
                        </option>
                      </select>
                    </template>
                    <template v-else>
                      <img
                        v-if="match.team2.flag"
                        :src="getFlagUrl(match.team2.flag)"
                        :alt="match.team2.name"
                        class="flag-img"
                      />
                      <span v-else class="flag-placeholder">🏳</span>
                      <span class="team-name">{{ match.team2.name }}</span>
                    </template>
                  </div>
                  <input
                    v-if="rIdx === 0 || match.team2.id !== null"
                    type="number"
                    min="0"
                    class="score-input"
                    :value="match.score2"
                    @input.stop="match.score2 = ($event.target as HTMLInputElement).value"
                    @click.stop
                    @mousedown.stop
                    placeholder="-"
                  />
                  <span v-else class="score-dash">-</span>
                </div>
              </div>

              <!-- Connector lines drawn with CSS pseudo-elements -->
              <div v-if="rIdx < 4" class="connector" :class="`connector--r${rIdx}`"></div>
            </div>
          </div>
        </div>

        <!-- Champion display -->
        <div class="champion-column">
          <div class="round-label">CHAMPION</div>
          <div class="champion-content">
            <div v-if="champion" class="champion-card">
              <div class="champion-trophy">🏆</div>
              <img
                v-if="champion.flag"
                :src="getFlagUrl(champion.flag)"
                :alt="champion.name"
                class="champion-flag"
              />
              <span v-else class="champion-flag-placeholder">🏳</span>
              <div class="champion-name">{{ champion.name }}</div>
            </div>
            <div v-else class="champion-empty">
              <div class="champion-trophy champion-trophy--empty">🏆</div>
              <div class="champion-tbd">?</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== Wrapper ===== */
.bracket-wrapper {
  width: 100%;
  user-select: none;
  /*
    Bracket layout is based on fixed "slot" heights so that match centers
    line up across rounds (R32 -> Final). Keeping the card height constant
    avoids subtle drift on mobile where native <select> can change heights.
  */
  --match-card-width: 200px;
  --kickoff-row-height: 32px;
  --team-row-height: 48px;
  --match-card-height: calc(var(--kickoff-row-height) + (var(--team-row-height) * 2));
  --slot-gap: 28px;
  --slot-base: calc(var(--match-card-height) + var(--slot-gap));
}

.bracket-hint {
  margin-bottom: 16px;
  padding: 12px 16px;
  background: rgba(127, 191, 255, 0.12);
  border: 1px solid rgba(127, 191, 255, 0.3);
  border-radius: 10px;
  font-size: 0.8rem;
  color: #3a6ea8;
  line-height: 1.6;
}

/* ===== Scrollable area ===== */
.bracket-scroll {
  overflow-x: auto;
  overflow-y: hidden;
  cursor: grab;
  padding-bottom: 16px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(127,191,255,0.4) transparent;
}

@media (hover: none) {
  /* タッチデバイスではマウス用 cursor を外す */
  .bracket-scroll { cursor: auto; }
}
.bracket-scroll::-webkit-scrollbar { height: 6px; }
.bracket-scroll::-webkit-scrollbar-track { background: transparent; }
.bracket-scroll::-webkit-scrollbar-thumb { background: rgba(127,191,255,0.4); border-radius: 3px; }

/* ===== Inner layout ===== */
.bracket-inner {
  display: flex;
  align-items: flex-start;
  gap: 0;
  min-width: max-content;
  padding: 24px 0 8px;
}

/* ===== Round column ===== */
.bracket-round {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.round-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #7fbfff;
  text-transform: uppercase;
  padding: 0 8px;
  margin-bottom: 16px;
  min-width: 200px;
  text-align: center;
}

/* ===== Match column ===== */
.match-column {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* ===== Match wrapper (card + connector) ===== */
.match-wrapper {
  display: flex;
  align-items: center;
  position: relative;
}

/* Slot heights double each round so every match is vertically centered. */
.match-wrapper--r0 { height: var(--slot-base); }
.match-wrapper--r1 { height: calc(var(--slot-base) * 2); }
.match-wrapper--r2 { height: calc(var(--slot-base) * 4); }
.match-wrapper--r3 { height: calc(var(--slot-base) * 8); }
.match-wrapper--r4 { height: calc(var(--slot-base) * 16); }

/* ===== Match card ===== */
.match-card {
  width: var(--match-card-width);
  height: var(--match-card-height);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  align-self: center;
  background: #fff;
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 6px rgba(0,0,0,0.06);
  flex-shrink: 0;
  transition: box-shadow 0.2s;
}
.match-card:hover {
  box-shadow: 0 3px 14px rgba(127,191,255,0.18);
}

.kickoff-row {
  font-size: 0.7rem;
  font-weight: 700;
  color: #3a6ea8;
  background: rgba(127, 191, 255, 0.12);
  border-bottom: 1px solid rgba(127, 191, 255, 0.18);
  padding: 6px 8px;
  text-align: center;
  height: var(--kickoff-row-height);
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ===== Team rows ===== */
.team-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  min-height: var(--team-row-height);
  height: var(--team-row-height);
  box-sizing: border-box;
  cursor: pointer;
  transition: background 0.15s;
  gap: 6px;
}
.team-row:hover {
  background: rgba(127, 191, 255, 0.08);
}
.team-row--bottom {
  border-top: 1px solid #f0f0f0;
}
.team-row--winner {
  background: rgba(127, 191, 255, 0.22) !important;
}
.team-row--winner:hover {
  background: rgba(127, 191, 255, 0.3) !important;
}
.team-row--loser {
  opacity: 0.45;
}

.team-flag-cell {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

.flag-img {
  width: 22px;
  height: 15px;
  object-fit: cover;
  border-radius: 2px;
  border: 1px solid rgba(0,0,0,0.08);
  flex-shrink: 0;
}

.flag-placeholder {
  font-size: 14px;
  flex-shrink: 0;
}

.team-name {
  font-size: 0.78rem;
  font-weight: 600;
  color: #1a1a2e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100px;
}

/* ===== Select (R32) ===== */
.team-select {
  font-size: 0.72rem;
  color: #555;
  border: none;
  outline: none;
  background: transparent;
  cursor: pointer;
  max-width: 110px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  height: 100%;
  padding: 0;
  line-height: 1.2;
}

/* ===== Score input ===== */
.score-input {
  width: 34px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 700;
  color: #1a1a2e;
  border: 1.5px solid #ddd;
  border-radius: 6px;
  padding: 2px 4px;
  outline: none;
  background: #f9f9f9;
  transition: border-color 0.15s;
  flex-shrink: 0;
  /* hide number spinners */
  -moz-appearance: textfield;
}
.score-input::-webkit-outer-spin-button,
.score-input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
.score-input:focus { border-color: #7fbfff; background: #fff; }

.score-dash {
  width: 34px;
  text-align: center;
  font-size: 0.82rem;
  color: #bbb;
  flex-shrink: 0;
}

/* ===== Connector lines ===== */
.connector {
  flex-shrink: 0;
  position: relative;
  width: 24px;
  align-self: stretch;
}

/*
  Even (top of pair): L-shape — vertical from card center (y=50%) down to
  junction (y=100%), then horizontal across full connector width to next round.
*/
.match-wrapper--even .connector::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  bottom: 0;
  border-left: 2px solid #c8dfff;
  border-bottom: 2px solid #c8dfff;
  box-sizing: border-box;
}

/*
  Odd (bottom of pair): reverse-L — horizontal from left at junction (y=0%)
  across full connector width, then vertical up to card center (y=50%).
*/
.match-wrapper--odd .connector::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  bottom: 50%;
  border-left: 2px solid #c8dfff;
  border-top: 2px solid #c8dfff;
  box-sizing: border-box;
}

/* ===== Champion column ===== */
.champion-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 160px;
}

/* Vertically centers the champion card with the same height as the match columns */
.champion-content {
  height: calc(var(--slot-base) * 16);
  display: flex;
  align-items: center;
  justify-content: center;
}

.champion-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: linear-gradient(135deg, #fff9e6 0%, #fffde0 100%);
  border: 2px solid #f5d060;
  border-radius: 16px;
  padding: 24px 20px;
  box-shadow: 0 4px 20px rgba(245,208,96,0.25);
  min-width: 140px;
  text-align: center;
}

.champion-trophy {
  font-size: 2rem;
}

.champion-flag {
  width: 64px;
  height: 42px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid rgba(0,0,0,0.1);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.champion-flag-placeholder {
  font-size: 48px;
}

.champion-name {
  font-size: 1.1rem;
  font-weight: 800;
  color: #b8860b;
  text-align: center;
}

.champion-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 24px 20px;
  opacity: 0.3;
}

.champion-trophy--empty {
  filter: grayscale(1);
}

.champion-tbd {
  font-size: 2rem;
  font-weight: 900;
  color: #999;
}
</style>
