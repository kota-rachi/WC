<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import {
  ALL_TEAMS,
  ALL_MATCHES,
  GROUPS,
  CONFEDERATIONS,
  useWorldCupStore,
  featuredMatchLabel,
} from '../stores/worldcup'
import heroImg from '../assets/HERO.png'
import AppIcon from '../components/ui/AppIcon.vue'
import TournamentBracket from '../components/TournamentBracket.vue'
import GroupStandings from '../components/GroupStandings.vue'
import AffiliateGrid from '../components/AffiliateGrid.vue'
import { AFFILIATE_BANNERS } from '../data/affiliateBanners'
import { useSeo, buildWebSiteSchema, buildSportsEventSchema } from '../composables/useSeo'

useSeo({
  title: 'W杯2026 全試合日程・放送局予定 | テレビ・ネット配信で観るならここ',
  noSuffix: true,
  description:
    'FIFA ワールドカップ 2026 の全試合日程と放送局・ネット配信情報を日本語でまとめて確認。どの試合をどこで見られるか一目でわかる。グループ順位・予想スタメン・トーナメント表も搭載。',
  jsonLd: [buildWebSiteSchema(), buildSportsEventSchema()],
})

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

const router = useRouter()
const store = useWorldCupStore()

// ===== 開幕カウントダウン =====
const now = ref(Date.now())
let countdownTimer: number | undefined

onMounted(() => {
  countdownTimer = window.setInterval(() => {
    now.value = Date.now()
  }, 1000)
})
onBeforeUnmount(() => {
  if (countdownTimer) window.clearInterval(countdownTimer)
})

const openingMatch = computed(() => ALL_MATCHES.find((m) => m.id === 'm1') ?? null)

function jstDateTimeToEpochMs(dateStr: string, timeStr: string): number {
  const [y = NaN, m = NaN, d = NaN] = dateStr.split('-').map((v) => Number(v))
  const [hh = NaN, mm = NaN] = timeStr.split(':').map((v) => Number(v))
  if (![y, m, d, hh, mm].every((v) => Number.isFinite(v))) return Number.NaN
  // JST(UTC+9) の日時を UTC の epoch(ms) に変換
  return Date.UTC(y, m - 1, d, hh - 9, mm, 0, 0)
}

const openingKickoffMs = computed(() => {
  if (!openingMatch.value) return null
  return jstDateTimeToEpochMs(openingMatch.value.date, openingMatch.value.time)
})

const openingDiffSec = computed(() => {
  if (openingKickoffMs.value == null) return null
  return Math.floor((openingKickoffMs.value - now.value) / 1000)
})

const openingCountdown = computed(() => {
  if (openingDiffSec.value == null) return null
  const total = Math.max(0, openingDiffSec.value)
  const days = Math.floor(total / 86400)
  const hours = Math.floor((total % 86400) / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  return { days, hours, minutes, seconds, started: openingDiffSec.value <= 0 }
})

// ===== スケジュールセクション =====
type TabMode = 'group' | 'date' | 'favorites' | 'standings' | 'tournament'
const scheduleTab = ref<TabMode>('group')
const selectedGroup = ref<string>('A')

const matchesInGroup = computed(() => store.getMatchesByGroup(selectedGroup.value))

const matchesByDate = computed(() => {
  const sorted = [...ALL_MATCHES].sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date),
  )
  const map = new Map<string, typeof ALL_MATCHES>()
  for (const m of sorted) {
    if (!map.has(m.date)) map.set(m.date, [])
    map.get(m.date)!.push(m)
  }
  return map
})

// ===== 今日の注目試合 =====
// JST（UTC+9）の今日の日付を YYYY-MM-DD 形式で取得
const todayJST = computed(() => {
  const jst = new Date(Date.now() + 9 * 60 * 60 * 1000)
  return jst.toISOString().slice(0, 10)
})

const todayFeaturedMatches = computed(() =>
  store.featuredMatches.filter((m) => m.date === todayJST.value),
)

// ===== お気に入り =====
// 選択中のフィルタチーム（null = 全チーム表示）
const selectedFavTeamId = ref<string | null>(null)

function toggleFavFilter(teamId: string) {
  selectedFavTeamId.value = selectedFavTeamId.value === teamId ? null : teamId
}

// 選択チームでフィルタリングした試合を日付ごとにグループ化
const filteredFavoriteMatchesByDate = computed(() => {
  const matches = selectedFavTeamId.value
    ? store.favoriteMatches.filter(
        (m) => m.team1Id === selectedFavTeamId.value || m.team2Id === selectedFavTeamId.value,
      )
    : store.favoriteMatches
  const map = new Map<string, typeof ALL_MATCHES>()
  for (const m of matches) {
    if (!map.has(m.date)) map.set(m.date, [])
    map.get(m.date)!.push(m)
  }
  return map
})

function getTeam(id: string) {
  return store.getTeamById(id)
}

function canGoToTeam(teamId: string): boolean {
  return Boolean(getTeam(teamId))
}

function teamName(teamId: string): string {
  return getTeam(teamId)?.name ?? `未定（${teamId}）`
}

function stageBadge(stage: string): string {
  switch (stage) {
    case 'r32':
      return 'R32'
    case 'r16':
      return 'R16'
    case 'qf':
      return 'QF'
    case 'sf':
      return 'SF'
    case 'third':
      return '3決'
    case 'final':
      return 'FINAL'
    default:
      return ''
  }
}

function teamFlagFile(id: string): string | undefined {
  return getTeam(id)?.flagFile
}

function goToTeam(teamId: string) {
  if (!canGoToTeam(teamId)) return
  router.push(`/teams/${teamId}`)
}

function teamsByConfederation(confId: string) {
  return ALL_TEAMS.filter((t) => t.confederation === confId)
}
</script>

<template>
  <div class="page">
    <!-- ヒーロー（HERO.png 背景） -->
    <div class="page-hero" :style="{ backgroundImage: `url(${heroImg})` }">
      <div class="hero-overlay"></div>
      <div class="hero-inner">
        <p class="hero-badge">FIFA WORLD CUP 2026</p>
        <h1 class="hero-title">開幕までカウントダウン</h1>

        <div v-if="openingMatch && openingCountdown" class="countdown-wrap">
          <div class="countdown-grid">
            <div class="countdown-item">
              <div class="countdown-num">{{ openingCountdown.days }}</div>
              <div class="countdown-label">DAYS</div>
            </div>
            <div class="countdown-item">
              <div class="countdown-num">{{ openingCountdown.hours }}</div>
              <div class="countdown-label">HOURS</div>
            </div>
            <div class="countdown-item">
              <div class="countdown-num">{{ openingCountdown.minutes }}</div>
              <div class="countdown-label">MIN</div>
            </div>
            <div class="countdown-item">
              <div class="countdown-num">{{ openingCountdown.seconds }}</div>
              <div class="countdown-label">SEC</div>
            </div>
          </div>

          <p class="countdown-sub">
            <span class="countdown-sub-title">開幕戦</span>
            <span class="countdown-sub-main">
              {{ teamName(openingMatch.team1Id) }} vs {{ teamName(openingMatch.team2Id) }}
            </span>
            <span class="countdown-sub-meta">
              {{ store.formatDate(openingMatch.date) }} {{ openingMatch.time }} JST ・ {{ openingMatch.venue }}
            </span>
          </p>
        </div>
        <p v-else class="hero-sub">開幕戦情報を取得できませんでした</p>
      </div>
    </div>

    <!-- ①全試合スケジュール -->
    <section class="section">
      <div class="section-inner">
        <h2 class="section-heading">
          <AppIcon name="calendar" class="heading-icon" />
          ワールドカップ全体スケジュール
          <span class="heading-note">（※試合日程はすべて日本時間です）</span>
        </h2>

        <!-- 注目試合セクション（当日のみ表示） -->
        <div v-if="todayFeaturedMatches.length > 0" class="featured-section">
          <div class="featured-header">
            <span class="featured-title">
              <AppIcon name="flame" class="inline-block h-4 w-4 text-blue-600/60" />
              今日の注目試合
            </span>
            <span class="featured-sub">日本戦 &amp; FIFAランキングTOP10対決</span>
          </div>
          <div class="featured-list">
            <div
              v-for="match in todayFeaturedMatches"
              :key="match.id"
              class="match-card match-card--featured"
            >
              <!-- 注目バッジ -->
              <div class="featured-badge">{{ featuredMatchLabel(match) }}</div>

              <div class="match-meta">
                <span class="match-date">{{ store.formatDate(match.date) }}</span>
                <span class="match-time">{{ match.time }} JST</span>
                <span class="group-badge">グループ{{ match.group }}</span>
                <span class="match-md">MD{{ match.matchday }}</span>
              </div>
              <div class="match-teams">
                <button class="team-side" @click="goToTeam(match.team1Id)">
                  <img
                    v-if="teamFlagFile(match.team1Id)"
                    :src="getFlagUrl(teamFlagFile(match.team1Id)!)"
                    :alt="getTeam(match.team1Id)?.name ?? ''"
                    class="team-flag-img"
                  />
                  <AppIcon v-else name="flag" class="team-flag-fallback" />
                  <span class="team-name" :class="{ 'is-fav': store.isFavorite(match.team1Id) }">{{
                    getTeam(match.team1Id)?.name
                  }}</span>
                </button>
                <span class="vs-badge">VS</span>
                <button class="team-side right" @click="goToTeam(match.team2Id)">
                  <span class="team-name" :class="{ 'is-fav': store.isFavorite(match.team2Id) }">{{
                    getTeam(match.team2Id)?.name
                  }}</span>
                  <img
                    v-if="teamFlagFile(match.team2Id)"
                    :src="getFlagUrl(teamFlagFile(match.team2Id)!)"
                    :alt="getTeam(match.team2Id)?.name ?? ''"
                    class="team-flag-img"
                  />
                  <AppIcon v-else name="flag" class="team-flag-fallback" />
                </button>
              </div>
              <div class="match-venue">
                <AppIcon name="map-pin" class="h-4 w-4 text-slate-500" />
                <span>{{ match.venue }}</span>
              </div>
              <div v-if="match.broadcasters?.length" class="match-broadcast">
                <AppIcon name="tv" class="h-4 w-4 text-slate-500" />
                <div class="broadcast-list">
                  <span v-for="b in match.broadcasters" :key="b" class="broadcast-chip">{{ b }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- タブ切り替え -->
        <div class="tab-bar">
          <button
            class="tab-btn"
            :class="{ active: scheduleTab === 'group' }"
            @click="scheduleTab = 'group'"
          >
            グループ別
          </button>
          <button
            class="tab-btn"
            :class="{ active: scheduleTab === 'date' }"
            @click="scheduleTab = 'date'"
          >
            日程順
          </button>
          <button
            class="tab-btn fav-tab"
            :class="{ active: scheduleTab === 'favorites' }"
            @click="scheduleTab = 'favorites'"
          >
            <AppIcon name="star" class="inline-block h-4 w-4 text-blue-600/60" />
            お気に入り
            <span v-if="store.favoriteCount > 0" class="fav-count">{{ store.favoriteCount }}</span>
          </button>
          <button
            class="tab-btn"
            :class="{ active: scheduleTab === 'standings' }"
            @click="scheduleTab = 'standings'"
          >
            📊 順位表
          </button>
          <button
            class="tab-btn"
            :class="{ active: scheduleTab === 'tournament' }"
            @click="scheduleTab = 'tournament'"
          >
            🏆 トーナメント
          </button>
        </div>

        <!-- グループ別 -->
        <template v-if="scheduleTab === 'group'">
          <div class="group-tabs">
            <button
              v-for="g in GROUPS"
              :key="g"
              class="group-tab"
              :class="{ active: selectedGroup === g }"
              @click="selectedGroup = g"
            >
              {{ g }}
            </button>
          </div>

          <div class="match-list">
            <div v-for="match in matchesInGroup" :key="match.id" class="match-card">
              <div class="match-meta">
                <span class="match-date">{{ store.formatDate(match.date) }}</span>
                <span class="match-time">{{ match.time }} JST</span>
                <span class="match-md">MD{{ match.matchday }}</span>
              </div>
              <div class="match-teams">
                <button class="team-side" @click="goToTeam(match.team1Id)">
                  <img
                    v-if="teamFlagFile(match.team1Id)"
                    :src="getFlagUrl(teamFlagFile(match.team1Id)!)"
                    :alt="getTeam(match.team1Id)?.name ?? ''"
                    class="team-flag-img"
                  />
                  <AppIcon v-else name="flag" class="team-flag-fallback" />
                  <span class="team-name" :class="{ 'is-fav': store.isFavorite(match.team1Id) }">{{
                    getTeam(match.team1Id)?.name
                  }}</span>
                </button>
                <span class="vs-badge">VS</span>
                <button class="team-side right" @click="goToTeam(match.team2Id)">
                  <span class="team-name" :class="{ 'is-fav': store.isFavorite(match.team2Id) }">{{
                    getTeam(match.team2Id)?.name
                  }}</span>
                  <img
                    v-if="teamFlagFile(match.team2Id)"
                    :src="getFlagUrl(teamFlagFile(match.team2Id)!)"
                    :alt="getTeam(match.team2Id)?.name ?? ''"
                    class="team-flag-img"
                  />
                  <AppIcon v-else name="flag" class="team-flag-fallback" />
                </button>
              </div>
              <div class="match-venue">
                <AppIcon name="map-pin" class="h-4 w-4 text-slate-500" />
                <span>{{ match.venue }}</span>
              </div>
              <div v-if="match.broadcasters?.length" class="match-broadcast">
                <AppIcon name="tv" class="h-4 w-4 text-slate-500" />
                <div class="broadcast-list">
                  <span v-for="b in match.broadcasters" :key="b" class="broadcast-chip">{{ b }}</span>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- 日程順 -->
        <template v-else-if="scheduleTab === 'date'">
          <div v-for="[date, matches] in matchesByDate" :key="date" class="date-block">
            <div class="date-header">
              <span>{{ store.formatDate(date) }}</span>
              <span class="date-count">{{ matches.length }}試合</span>
            </div>
            <div class="match-list">
              <div v-for="match in matches" :key="match.id" class="match-card">
                <div class="match-meta">
                <span class="match-time">{{ match.time }} JST</span>
                <span v-if="match.stage === 'group'" class="group-badge">グループ{{ match.group }}</span>
                <span v-else class="group-badge">{{ stageBadge(match.stage) }}</span>
                <span v-if="match.stage === 'group'" class="match-md">MD{{ match.matchday }}</span>
              </div>
              <div class="match-teams">
                  <button class="team-side" :disabled="!canGoToTeam(match.team1Id)" @click="goToTeam(match.team1Id)">
                    <img
                      v-if="teamFlagFile(match.team1Id)"
                      :src="getFlagUrl(teamFlagFile(match.team1Id)!)"
                      :alt="teamName(match.team1Id)"
                      class="team-flag-img"
                    />
                    <AppIcon v-else name="flag" class="team-flag-fallback" />
                    <span
                      class="team-name"
                      :class="{ 'is-fav': store.isFavorite(match.team1Id) }"
                      >{{ teamName(match.team1Id) }}</span
                    >
                  </button>
                  <span class="vs-badge">VS</span>
                  <button class="team-side right" :disabled="!canGoToTeam(match.team2Id)" @click="goToTeam(match.team2Id)">
                    <span
                      class="team-name"
                      :class="{ 'is-fav': store.isFavorite(match.team2Id) }"
                      >{{ teamName(match.team2Id) }}</span
                    >
                    <img
                      v-if="teamFlagFile(match.team2Id)"
                      :src="getFlagUrl(teamFlagFile(match.team2Id)!)"
                      :alt="teamName(match.team2Id)"
                      class="team-flag-img"
                    />
                    <AppIcon v-else name="flag" class="team-flag-fallback" />
                  </button>
                </div>
                <div class="match-venue">
                  <AppIcon name="map-pin" class="h-4 w-4 text-slate-500" />
                  <span>{{ match.venue }}</span>
                </div>
                <div v-if="match.broadcasters?.length" class="match-broadcast">
                  <AppIcon name="tv" class="h-4 w-4 text-slate-500" />
                  <div class="broadcast-list">
                    <span v-for="b in match.broadcasters" :key="b" class="broadcast-chip">{{ b }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- 順位表 -->
        <template v-else-if="scheduleTab === 'standings'">
          <div class="standings-section">
            <div class="group-tabs">
              <button
                v-for="g in GROUPS"
                :key="g"
                class="group-tab"
                :class="{ active: selectedGroup === g }"
                @click="selectedGroup = g"
              >
                {{ g }}
              </button>
            </div>
            <GroupStandings :group="selectedGroup" />
            <p class="standings-note">
              ※ 順位は 勝点 → 得失点差 → 得点 の順で決定。同点時はチームID順（暫定）。
              試合結果は手動入力したデータを元に計算しています。
            </p>
          </div>
        </template>

        <!-- トーナメント -->
        <template v-else-if="scheduleTab === 'tournament'">
          <TournamentBracket />
        </template>

        <!-- お気に入り -->
        <template v-else>
          <div v-if="store.favoriteCount === 0" class="fav-empty">
            <AppIcon name="star" class="fav-empty-icon" />
            <p>お気に入りチームが未登録です</p>
            <p class="fav-empty-sub">
              下の「出場国一覧」からお気に入りボタンをクリックして登録してください
            </p>
          </div>

          <template v-else>
            <div class="fav-teams-row">
              <button
                v-for="t in ALL_TEAMS.filter((t) => store.isFavorite(t.id))"
                :key="t.id"
                class="fav-team-chip"
                :class="{ active: selectedFavTeamId === t.id }"
                @click="toggleFavFilter(t.id)"
              >
                <img
                  v-if="t.flagFile"
                  :src="getFlagUrl(t.flagFile)"
                  :alt="t.name"
                  class="h-4 w-4 rounded-sm"
                />
                <AppIcon v-else name="flag" class="h-4 w-4 text-slate-500" />
                {{ t.name }}
              </button>
            </div>

            <div v-if="filteredFavoriteMatchesByDate.size === 0" class="fav-empty">
              <p>試合データが見つかりません</p>
            </div>

            <div
              v-for="[date, matches] in filteredFavoriteMatchesByDate"
              :key="date"
              class="date-block"
            >
              <div class="date-header">
                <span>{{ store.formatDate(date) }}</span>
                <span class="date-count">{{ matches.length }}試合</span>
              </div>
              <div class="match-list">
                <div v-for="match in matches" :key="match.id" class="match-card match-card--fav">
                  <div class="match-meta">
                    <span class="match-time">{{ match.time }} JST</span>
                    <span v-if="match.stage === 'group'" class="group-badge">グループ{{ match.group }}</span>
                    <span v-else class="group-badge">{{ stageBadge(match.stage) }}</span>
                    <span v-if="match.stage === 'group'" class="match-md">MD{{ match.matchday }}</span>
                  </div>
                  <div class="match-teams">
                    <button class="team-side" :disabled="!canGoToTeam(match.team1Id)" @click="goToTeam(match.team1Id)">
                      <img
                        v-if="teamFlagFile(match.team1Id)"
                        :src="getFlagUrl(teamFlagFile(match.team1Id)!)"
                        :alt="teamName(match.team1Id)"
                        class="team-flag-img"
                      />
                      <AppIcon v-else name="flag" class="team-flag-fallback" />
                      <span
                        class="team-name"
                        :class="{ 'is-fav': store.isFavorite(match.team1Id) }"
                        >{{ teamName(match.team1Id) }}</span
                      >
                    </button>
                    <span class="vs-badge">VS</span>
                    <button class="team-side right" :disabled="!canGoToTeam(match.team2Id)" @click="goToTeam(match.team2Id)">
                      <span
                        class="team-name"
                        :class="{ 'is-fav': store.isFavorite(match.team2Id) }"
                        >{{ teamName(match.team2Id) }}</span
                      >
                      <img
                        v-if="teamFlagFile(match.team2Id)"
                        :src="getFlagUrl(teamFlagFile(match.team2Id)!)"
                        :alt="teamName(match.team2Id)"
                        class="team-flag-img"
                      />
                      <AppIcon v-else name="flag" class="team-flag-fallback" />
                    </button>
                  </div>
                  <div class="match-venue">
                    <AppIcon name="map-pin" class="h-4 w-4 text-slate-500" />
                    <span>{{ match.venue }}</span>
                  </div>
                  <div v-if="match.broadcasters?.length" class="match-broadcast">
                    <AppIcon name="tv" class="h-4 w-4 text-slate-500" />
                    <div class="broadcast-list">
                      <span v-for="b in match.broadcasters" :key="b" class="broadcast-chip">{{ b }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </template>
      </div>
    </section>

    <!-- 広告バナー -->
    <section class="section section-aff">
      <div class="section-inner">
        <AffiliateGrid :banners="AFFILIATE_BANNERS" title="スポンサー・広告" />
      </div>
    </section>

    <!-- ②出場国一覧（大陸別） -->
    <section class="section section-teams">
      <div class="section-inner">
        <h2 class="section-heading">
          <AppIcon name="globe" class="heading-icon" />
          出場国一覧
          <span class="heading-sub">— 国旗をクリックで試合日程へ、お気に入りボタンで登録</span>
        </h2>

        <div v-for="conf in CONFEDERATIONS" :key="conf.id" class="conf-block">
          <!-- 大陸ヘッダー -->
          <div class="conf-header">
            <AppIcon :name="conf.iconName" class="conf-icon" />
            <span class="conf-name">{{ conf.name }}</span>
            <span class="conf-sub">{{ conf.sub }}</span>
            <span class="conf-count">{{ teamsByConfederation(conf.id).length }}チーム</span>
          </div>

          <div class="countries-grid">
            <div
              v-for="team in teamsByConfederation(conf.id)"
              :key="team.id"
              class="country-card"
              :class="{ 'is-fav': store.isFavorite(team.id) }"
            >
              <!-- NEW バッジ -->
              <span v-if="team.isNew" class="new-badge">NEW</span>

              <!-- お気に入りボタン -->
              <button
                class="star-btn"
                :class="{ active: store.isFavorite(team.id) }"
                :title="store.isFavorite(team.id) ? 'お気に入り解除' : 'お気に入り追加'"
                @click="store.toggleFavorite(team.id)"
              >
                <AppIcon name="star" class="h-4 w-4" />
              </button>

              <!-- 国旗 → チームページへ遷移 -->
              <button class="country-btn" @click="goToTeam(team.id)">
                <img
                  v-if="team.flagFile"
                  :src="getFlagUrl(team.flagFile)"
                  :alt="team.name"
                  class="country-flag-img"
                />
                <AppIcon v-else name="flag" class="country-flag-fallback" />
                <span class="country-name">{{ team.name }}</span>
                <span class="country-group">G{{ team.group }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  padding-top: 64px;
  min-height: 100vh;
  background: var(--wc-bg);
}

/* ===== ヒーロー ===== */
.page-hero {
  position: relative;
  background-size: cover;
  background-position: center top;
  background-repeat: no-repeat;
  padding: 80px 24px 72px;
  text-align: center;
  border-bottom: 1px solid #e8e8e8;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.55) 0%,
    rgba(255, 255, 255, 0.72) 50%,
    rgba(255, 255, 255, 0.88) 100%
  );
  pointer-events: none;
}

.hero-inner {
  position: relative;
  z-index: 1;
  max-width: 680px;
  margin: 0 auto;
}

.hero-badge {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #555555;
  margin-bottom: 12px;
}

.hero-title {
  font-size: clamp(1.6rem, 4vw, 2.8rem);
  font-weight: 800;
  color: #111111;
  margin-bottom: 12px;
  letter-spacing: -0.02em;
}

.hero-sub {
  font-size: 0.9rem;
  color: rgba(0, 0, 0, 0.55);
  line-height: 1.6;
}

.countdown-wrap {
  margin-top: 18px;
}

.countdown-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 0 auto 14px;
}

.countdown-item {
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 14px;
  padding: 12px 10px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(10px);
}

.countdown-num {
  font-size: clamp(1.2rem, 3vw, 2.1rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  color: #0f172a;
  line-height: 1;
}

.countdown-label {
  margin-top: 6px;
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  color: rgba(15, 23, 42, 0.55);
}

.countdown-sub {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
}

.countdown-sub-title {
  font-size: 0.7rem;
  font-weight: 900;
  letter-spacing: 0.14em;
  color: rgba(15, 23, 42, 0.55);
  text-transform: uppercase;
}

.countdown-sub-main {
  font-size: 1rem;
  font-weight: 900;
  color: #111111;
}

.countdown-sub-meta {
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.5);
}

.heading-note {
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.4);
}

/* ===== セクション共通 ===== */
.section {
  padding: 60px 24px;
  background: transparent;
}
.section-teams {
  background: var(--wc-bg);
}

.section-aff {
  background: rgba(127, 191, 255, 0.03);
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  padding-top: 40px;
  padding-bottom: 40px;
}
.section-inner {
  max-width: 1100px;
  margin: 0 auto;
}

.section-heading {
  font-size: 1.25rem;
  font-weight: 800;
  color: #111111;
  margin-bottom: 28px;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.heading-icon {
  width: 20px;
  height: 20px;
  color: var(--wc-accent);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.section-heading:hover .heading-icon {
  transform: scale(1.15) rotate(-8deg);
}
.heading-sub {
  font-size: 0.78rem;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.42);
}

/* ===== 注目試合 ===== */
.featured-section {
  margin-bottom: 36px;
  padding: 20px;
  background: rgba(127, 191, 255, 0.07);
  border: 1px solid rgba(127, 191, 255, 0.22);
  border-radius: 12px;
  animation: fadeSlideUp 0.5s ease-out both;
}

.featured-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.featured-title {
  font-size: 1rem;
  font-weight: 800;
  color: #111111;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.featured-sub {
  font-size: 0.72rem;
  color: rgba(0, 0, 0, 0.4);
  font-weight: 500;
}

.featured-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.match-card--featured {
  border-color: rgba(127, 191, 255, 0.25);
  background: rgba(255, 255, 255, 0.9);
  position: relative;
  overflow: hidden;
}

.match-card--featured::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(127, 191, 255, 0.06) 0%, transparent 60%);
  pointer-events: none;
}

.match-card--featured:hover {
  border-color: rgba(127, 191, 255, 0.45);
}

.featured-badge {
  display: inline-flex;
  align-items: center;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  padding: 3px 10px;
  border-radius: 100px;
  background: rgba(127, 191, 255, 0.1);
  border: 1px solid rgba(127, 191, 255, 0.3);
  color: var(--wc-sky-dark);
  margin-bottom: 10px;
  width: fit-content;
}

.team-flag-img {
  width: 22px;
  height: 16px;
  border-radius: 4px;
  object-fit: cover;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.team-flag-fallback {
  width: 18px;
  height: 18px;
  color: rgba(31, 41, 55, 0.55);
}

.country-flag-fallback {
  width: 34px;
  height: 34px;
  color: rgba(31, 41, 55, 0.4);
}

/* ===== タブ ===== */
.tab-bar {
  display: flex;
  gap: 6px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 8px 20px;
  border-radius: 8px;
  border: 1.5px solid #d5d5d5;
  background: #fff;
  color: rgba(0, 0, 0, 0.5);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s cubic-bezier(0.34, 1.1, 0.64, 1);
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
  overflow: hidden;
}

.tab-btn::before {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 2px;
  background: var(--wc-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease-out;
}

.tab-btn:hover {
  border-color: rgba(127, 191, 255, 0.5);
  color: #111;
  transform: translateY(-1px);
  background: rgba(127, 191, 255, 0.06);
}

.tab-btn:hover::before {
  transform: scaleX(1);
}

.tab-btn.active {
  background: #111;
  border-color: #111;
  color: #fff;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
}

.tab-btn.active::before {
  transform: scaleX(0);
}

.fav-tab {
  color: rgba(0, 0, 0, 0.5);
}
.fav-tab.active {
  background: #d4930a;
  border-color: #d4930a;
  color: #fff;
}

.fav-count {
  background: #f0f0f0;
  color: #111111;
  font-size: 0.68rem;
  font-weight: 800;
  padding: 1px 6px;
  border-radius: 100px;
  min-width: 18px;
  text-align: center;
}

.tab-btn.active .fav-count {
  background: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

/* ===== 順位表セクション ===== */
.standings-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.standings-note {
  font-size: 0.72rem;
  color: rgba(0, 0, 0, 0.4);
  line-height: 1.6;
}

/* ===== グループタブ ===== */
.group-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 20px;
}

.group-tab {
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1.5px solid #d5d5d5;
  background: #fff;
  color: rgba(0, 0, 0, 0.55);
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.group-tab:hover {
  border-color: rgba(127, 191, 255, 0.6);
  color: #111;
  transform: translateY(-2px);
  background: rgba(127, 191, 255, 0.08);
  box-shadow: 0 4px 10px rgba(127, 191, 255, 0.15);
}

.group-tab.active {
  background: #111;
  border-color: #111;
  color: #fff;
  transform: translateY(-2px) scale(1.06);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  animation: popBounce 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* ===== 試合カード ===== */
.match-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.match-card {
  background: #fff;
  border: 1px solid #e4e4e4;
  border-radius: 12px;
  padding: 14px 18px;
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    transform 0.2s cubic-bezier(0.34, 1.1, 0.64, 1);
  position: relative;
  overflow: hidden;
}

.match-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--wc-accent), var(--wc-sky-bright));
  transform: scaleY(0);
  transform-origin: top;
  border-radius: 0 0 0 12px;
  transition: transform 0.25s ease-out;
}

.match-card:hover {
  border-color: rgba(127, 191, 255, 0.4);
  box-shadow: 0 6px 20px rgba(127, 191, 255, 0.12);
  transform: translateX(3px);
}

.match-card:hover::before {
  transform: scaleY(1);
}

.match-card--fav {
  border-color: rgba(200, 150, 0, 0.35);
}

.match-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  flex-wrap: wrap;
}

.match-date {
  font-size: 0.8rem;
  font-weight: 700;
  color: #111111;
}
.match-time {
  font-size: 0.75rem;
  color: #555555;
  font-weight: 600;
}

.match-md,
.group-badge {
  font-size: 0.68rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 100px;
  background: #f0f0f0;
  color: rgba(0, 0, 0, 0.5);
  letter-spacing: 0.04em;
}

.match-teams {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.team-side {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 0;
  border-radius: 6px;
  transition: opacity 0.15s;
  font-family: inherit;
}

.team-side:hover {
  opacity: 0.65;
}
.team-side.right {
  flex-direction: row-reverse;
}

.team-flag {
  font-size: 1.5rem;
}

.team-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: #111111;
}

.team-name.is-fav {
  color: var(--wc-sky-dark);
}

.vs-badge {
  font-size: 0.7rem;
  font-weight: 800;
  color: rgba(0, 0, 0, 0.3);
  letter-spacing: 0.08em;
  flex-shrink: 0;
}

.match-venue {
  font-size: 0.75rem;
  color: rgba(31, 41, 55, 0.55);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.match-broadcast {
  margin-top: 8px;
  font-size: 0.75rem;
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.broadcast-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.broadcast-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: rgba(148, 163, 184, 0.12);
  color: #334155;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
}

/* ===== 日程順ブロック ===== */
.date-block {
  margin-bottom: 28px;
}

.date-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  margin-bottom: 10px;
  border-bottom: 1px solid #e8e8e8;
  font-size: 0.9rem;
  font-weight: 700;
  color: #111111;
}

.date-count {
  font-size: 0.72rem;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.4);
}

/* ===== お気に入り空状態 ===== */
.fav-empty {
  text-align: center;
  padding: 48px 24px;
  color: rgba(0, 0, 0, 0.35);
  font-size: 0.9rem;
  line-height: 1.7;
}

.fav-empty-icon {
  display: block;
  width: 40px;
  height: 40px;
  margin: 0 auto 12px;
  color: var(--wc-accent);
  animation: fadeSlideDown 0.5s ease-out both;
}

.fav-empty-sub {
  font-size: 0.8rem;
  color: rgba(0, 0, 0, 0.3);
  margin-top: 4px;
}

.fav-teams-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.fav-team-chip {
  background: rgba(200, 150, 0, 0.08);
  border: 1px solid rgba(200, 150, 0, 0.35);
  color: #8b6f00;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 100px;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.15s;
}

.fav-team-chip:hover {
  background: rgba(200, 150, 0, 0.15);
  border-color: rgba(200, 150, 0, 0.6);
}

.fav-team-chip.active {
  background: #e8a000;
  border-color: #e8a000;
  color: #ffffff;
}

/* ===== 大陸ブロック ===== */
.conf-block {
  margin-bottom: 36px;
}

.conf-block:last-child {
  margin-bottom: 0;
}

.conf-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0 12px;
  border-bottom: 1px solid #e8e8e8;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.conf-icon {
  width: 18px;
  height: 18px;
  color: rgba(31, 41, 55, 0.55);
}

.conf-name {
  font-size: 0.95rem;
  font-weight: 800;
  color: #111111;
}

.conf-sub {
  font-size: 0.7rem;
  color: rgba(0, 0, 0, 0.38);
  font-weight: 500;
}

.conf-count {
  margin-left: auto;
  font-size: 0.68rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.45);
  background: rgba(0, 0, 0, 0.06);
  padding: 2px 8px;
  border-radius: 100px;
}

/* ===== 出場国グリッド ===== */
.countries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 8px;
}

.country-card {
  position: relative;
  border-radius: 12px;
  border: 1.5px solid #e0e0e0;
  background: #fff;
  transition: all 0.22s cubic-bezier(0.34, 1.1, 0.64, 1);
  overflow: hidden;
}

.country-card:hover {
  border-color: rgba(127, 191, 255, 0.5);
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 8px 24px rgba(127, 191, 255, 0.15);
}

.country-card.is-fav {
  border-color: rgba(212, 160, 0, 0.55);
  background: rgba(255, 235, 150, 0.05);
}

/* NEW バッジ */
.new-badge {
  position: absolute;
  top: 5px;
  left: 5px;
  font-size: 0.5rem;
  font-weight: 900;
  letter-spacing: 0.05em;
  color: #fff;
  background: linear-gradient(135deg, #e84040, #c0392b);
  padding: 2px 5px;
  border-radius: 4px;
  z-index: 1;
  line-height: 1.3;
}

/* お気に入りボタン */
.star-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: none;
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.25);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 1;
}

.star-btn:hover {
  background: rgba(127, 191, 255, 0.15);
  color: var(--wc-accent);
  transform: scale(1.2);
}

.star-btn.active {
  color: #d4a000;
  background: rgba(212, 160, 0, 0.14);
  animation: popBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 国旗ボタン */
.country-btn {
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 14px 6px 10px;
  font-family: inherit;
  transition: opacity 0.2s;
}

.country-btn:hover {
  opacity: 0.85;
}

.country-flag-img {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.country-card:hover .country-flag-img {
  transform: scale(1.1);
}

.country-flag {
  font-size: 2rem;
  line-height: 1;
}

.country-flag-img {
  width: 48px;
  height: 32px;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}

.country-name {
  font-size: 0.68rem;
  font-weight: 600;
  color: #111111;
  text-align: center;
  line-height: 1.3;
  word-break: keep-all;
}

.country-group {
  font-size: 0.58rem;
  color: rgba(0, 0, 0, 0.38);
  letter-spacing: 0.04em;
}

@media (max-width: 640px) {
  .page-hero {
    padding: 48px 16px 40px;
    min-height: 240px;
  }
  .section {
    padding: 36px 14px;
  }
  .section-aff {
    padding-top: 28px;
    padding-bottom: 28px;
  }
  .section-heading {
    font-size: 1.1rem;
    gap: 8px;
    margin-bottom: 20px;
  }
  .tab-bar {
    gap: 4px;
  }
  .tab-btn {
    padding: 7px 12px;
    font-size: 0.8rem;
  }
  .match-teams {
    gap: 6px;
  }
  .team-name {
    font-size: 0.8rem;
  }
  .team-flag-img {
    width: 18px;
    height: 13px;
  }
  .countries-grid {
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: 6px;
  }
  .country-flag-img {
    width: 40px;
    height: 27px;
  }
  .country-name {
    font-size: 0.62rem;
  }
  .conf-name {
    font-size: 0.875rem;
  }
  .date-header {
    font-size: 0.82rem;
  }
}
</style>
