<script setup lang="ts">
import { computed } from 'vue'
import { useWorldCupStore, ALL_TEAMS, GROUPS } from '../stores/worldcup'
import AppIcon from './ui/AppIcon.vue'

const props = defineProps<{ group: string }>()

const store = useWorldCupStore()

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

const standings = computed(() => store.getGroupStandings(props.group))
const groupMatches = computed(() => store.getMatchesByGroup(props.group))

const hasAnyResult = computed(() =>
  groupMatches.value.some(m => {
    const s = store.getMatchScore(m.id)
    return s.team1Score !== null && s.team2Score !== null
  }),
)

function teamInfo(id: string) {
  return ALL_TEAMS.find(t => t.id === id)
}

// スコア入力
function onScore(matchId: string, side: 'team1' | 'team2', val: string) {
  const current = store.getMatchScore(matchId)
  const n = val === '' ? null : parseInt(val, 10)
  if (side === 'team1') store.setMatchScore(matchId, isNaN(n as number) ? null : n, current.team2Score)
  else store.setMatchScore(matchId, current.team1Score, isNaN(n as number) ? null : n)
}

function rankLabel(i: number): string {
  return ['🥇', '🥈', '🥉', '4️⃣'][i] ?? `${i + 1}`
}

const qualifiedCount = 2  // グループ上位2チームが決勝T進出
</script>

<template>
  <div class="gs-wrap">
    <!-- 順位表 -->
    <div class="standings-table-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th class="col-rank">#</th>
            <th class="col-team">チーム</th>
            <th class="col-num" title="試合数">試</th>
            <th class="col-num" title="勝">勝</th>
            <th class="col-num" title="分">分</th>
            <th class="col-num" title="負">負</th>
            <th class="col-num" title="得点">得</th>
            <th class="col-num" title="失点">失</th>
            <th class="col-num" title="得失点差">差</th>
            <th class="col-pts">勝点</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in standings"
            :key="row.teamId"
            class="standing-row"
            :class="{
              'row--qualified': i < qualifiedCount,
              'row--top': i === 0,
            }"
          >
            <td class="col-rank">
              <span class="rank-label">{{ rankLabel(i) }}</span>
            </td>
            <td class="col-team">
              <div class="team-cell">
                <img
                  v-if="teamInfo(row.teamId)?.flagFile"
                  :src="getFlagUrl(teamInfo(row.teamId)!.flagFile!)"
                  :alt="teamInfo(row.teamId)?.name"
                  class="team-flag"
                  loading="lazy"
                />
                <span class="team-name">{{ teamInfo(row.teamId)?.name ?? row.teamId }}</span>
              </div>
            </td>
            <td class="col-num">{{ row.played }}</td>
            <td class="col-num">{{ row.won }}</td>
            <td class="col-num">{{ row.drawn }}</td>
            <td class="col-num">{{ row.lost }}</td>
            <td class="col-num">{{ row.gf }}</td>
            <td class="col-num">{{ row.ga }}</td>
            <td class="col-num" :class="{ 'gd--pos': row.gd > 0, 'gd--neg': row.gd < 0 }">
              {{ row.gd > 0 ? `+${row.gd}` : row.gd }}
            </td>
            <td class="col-pts">
              <span class="pts-badge">{{ row.pts }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!hasAnyResult" class="no-result-note">試合結果が入力されると順位が反映されます</p>
    </div>

    <!-- 試合結果入力 -->
    <div class="results-section">
      <p class="results-title">スコア入力（任意）</p>
      <div class="match-results">
        <div
          v-for="match in groupMatches"
          :key="match.id"
          class="result-row"
        >
          <span class="result-md">MD{{ match.matchday }}</span>
          <div class="result-teams">
            <span class="result-team result-team--left">{{ teamInfo(match.team1Id)?.name }}</span>
            <div class="result-score">
              <input
                type="number"
                min="0"
                max="99"
                class="score-input"
                :value="store.getMatchScore(match.id).team1Score ?? ''"
                placeholder="-"
                @change="onScore(match.id, 'team1', ($event.target as HTMLInputElement).value)"
              />
              <span class="score-sep">:</span>
              <input
                type="number"
                min="0"
                max="99"
                class="score-input"
                :value="store.getMatchScore(match.id).team2Score ?? ''"
                placeholder="-"
                @change="onScore(match.id, 'team2', ($event.target as HTMLInputElement).value)"
              />
            </div>
            <span class="result-team result-team--right">{{ teamInfo(match.team2Id)?.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gs-wrap {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ===== 順位表 ===== */
.standings-table-wrap {
  overflow-x: auto;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: #fff;
}

.standings-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82rem;
}

.standings-table thead tr {
  background: rgba(127, 191, 255, 0.1);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.standings-table th {
  padding: 8px 10px;
  font-size: 0.7rem;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.45);
  text-align: center;
  white-space: nowrap;
}

.col-team { text-align: left; min-width: 120px; }
.col-rank { width: 32px; }
.col-num  { width: 34px; }
.col-pts  { width: 48px; }

.standing-row {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: background 0.15s;
}

.standing-row:last-child { border-bottom: none; }
.standing-row:hover { background: rgba(127, 191, 255, 0.05); }

.row--qualified {
  border-left: 3px solid var(--wc-accent);
}

.row--top {
  border-left-color: #f59e0b;
}

.standing-row td {
  padding: 9px 10px;
  text-align: center;
  color: rgba(0, 0, 0, 0.75);
}

.rank-label {
  font-size: 1rem;
  line-height: 1;
}

.team-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  text-align: left;
}

.team-flag {
  width: 22px;
  height: 15px;
  object-fit: cover;
  border-radius: 2px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.team-name {
  font-weight: 600;
  color: #111;
  white-space: nowrap;
}

.gd--pos { color: #16a34a; font-weight: 700; }
.gd--neg { color: #dc2626; font-weight: 700; }

.pts-badge {
  display: inline-block;
  background: var(--wc-accent);
  color: #fff;
  font-weight: 800;
  font-size: 0.82rem;
  border-radius: 6px;
  padding: 2px 8px;
  min-width: 28px;
  text-align: center;
}

.no-result-note {
  text-align: center;
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.4);
  padding: 12px 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

/* ===== スコア入力 ===== */
.results-section {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  padding: 16px;
}

.results-title {
  font-size: 0.75rem;
  font-weight: 800;
  color: rgba(0, 0, 0, 0.45);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.match-results {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.result-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.result-md {
  font-size: 0.65rem;
  font-weight: 800;
  color: rgba(0, 0, 0, 0.3);
  letter-spacing: 0.06em;
  width: 28px;
  flex-shrink: 0;
}

.result-teams {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
}

.result-team {
  font-size: 0.78rem;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.result-team--left  { text-align: right; }
.result-team--right { text-align: left; }

.result-score {
  display: flex;
  align-items: center;
  gap: 4px;
}

.score-input {
  width: 36px;
  height: 28px;
  border: 1px solid rgba(0, 0, 0, 0.18);
  border-radius: 6px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 700;
  color: #111;
  background: #fafafa;
  transition: border-color 0.15s, box-shadow 0.15s;
  -moz-appearance: textfield;
}
.score-input::-webkit-outer-spin-button,
.score-input::-webkit-inner-spin-button { -webkit-appearance: none; }
.score-input:focus {
  outline: none;
  border-color: var(--wc-accent);
  box-shadow: 0 0 0 3px rgba(127, 191, 255, 0.25);
  background: #fff;
}

.score-sep {
  font-size: 0.9rem;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.4);
}
</style>
