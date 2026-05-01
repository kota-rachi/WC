<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ALL_TEAMS, useWorldCupStore } from '../stores/worldcup'
import { SQUAD_TEAM_IDS } from '../stores/lineup'
import AppIcon from '../components/ui/AppIcon.vue'
import { useSeo, SITE_URL, buildSportsTeamSchema, buildBreadcrumbSchema } from '../composables/useSeo'

const route = useRoute()
const router = useRouter()
const store = useWorldCupStore()

const teamId = computed(() => route.params.id as string)
const team = computed(() => store.getTeamById(teamId.value))
const matches = computed(() =>
  store.getMatchesByTeamId(teamId.value).sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)
  )
)

const hasLineup = computed(() => SQUAD_TEAM_IDS.includes(teamId.value))

const groupTeams = computed(() => {
  if (!team.value) return []
  return ALL_TEAMS.filter(t => t.group === team.value!.group)
})

function getOpponent(match: ReturnType<typeof store.getMatchesByTeamId>[0]) {
  const oppId = match.team1Id === teamId.value ? match.team2Id : match.team1Id
  return store.getTeamById(oppId)
}

function goBack() {
  router.push('/')
}

function goToLineup() {
  router.push('/lineup')
}

const flagModules = import.meta.glob<string>('../assets/*.{jpg,png}', { eager: true, query: '?url', import: 'default' })
function getFlagUrl(filename: string): string {
  return flagModules[`../assets/${filename}`] ?? ''
}

useSeo({
  title: computed(() =>
    team.value
      ? `${team.value.name} | W杯2026 試合日程・グループ${team.value.group}`
      : 'チーム情報 | W杯2026 観戦ガイド',
  ),
  description: computed(() =>
    team.value
      ? `${team.value.name}のW杯2026 全試合日程・グループステージ情報。グループ${team.value.group}の対戦相手・会場・時刻を日本語で確認。`
      : 'チーム情報',
  ),
  jsonLd: computed(() =>
    team.value
      ? [
          buildSportsTeamSchema(team.value.name, team.value.id, team.value.group),
          buildBreadcrumbSchema([
            { name: 'ホーム', url: SITE_URL },
            { name: team.value.name, url: `${SITE_URL}/teams/${team.value.id}` },
          ]),
        ]
      : [],
  ),
})
</script>

<template>
  <div class="page">
    <!-- チームが見つからない -->
    <div v-if="!team" class="not-found">
      <p>チームが見つかりません</p>
      <button class="back-btn btn-squareshot btn-squareshot--sm" @click="goBack">← ホームに戻る</button>
    </div>

    <template v-else>
      <!-- ヒーロー -->
      <div class="team-hero">
        <div class="hero-inner">
          <button class="back-btn btn-squareshot btn-squareshot--sm" @click="goBack">← スケジュール一覧へ</button>
          <div class="team-identity">
            <img
              v-if="team.flagFile"
              :src="getFlagUrl(team.flagFile)"
              :alt="team.name"
              class="team-flag-large-img"
            />
            <AppIcon v-else name="flag" class="team-flag-large-fallback" />
            <div>
              <p class="team-group-label">グループ {{ team.group }}</p>
              <h1 class="team-name-large">{{ team.name }}</h1>
            </div>
          </div>
          <button v-if="hasLineup" class="lineup-link btn-squareshot" @click="goToLineup">
            予想スタメンを組む
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </button>
        </div>
      </div>

      <!-- 試合日程 -->
      <section class="section">
        <div class="section-inner">
          <h2 class="section-heading">グループステージ 試合日程</h2>
          <p class="section-sub">全{{ matches.length }}試合（JST）</p>

          <div class="match-list">
            <div
              v-for="match in matches"
              :key="match.id"
              class="match-card"
            >
              <div class="match-meta">
                <span class="match-date">{{ store.formatDate(match.date) }}</span>
                <span class="match-time">{{ match.time }} JST</span>
                <span class="match-md">マッチデー{{ match.matchday }}</span>
              </div>

              <div class="match-teams">
                <!-- 自チーム側 -->
                <div class="side own">
                  <img
                    v-if="team.flagFile"
                    :src="getFlagUrl(team.flagFile)"
                    :alt="team.name"
                    class="flag-img"
                  />
                  <AppIcon v-else name="flag" class="flag-fallback" />
                  <span class="name own-name">{{ team.name }}</span>
                </div>

                <div class="vs-col">
                  <span class="vs">VS</span>
                </div>

                <!-- 相手チーム側 -->
                <div class="side opp" @click="router.push(`/teams/${getOpponent(match)?.id}`)">
                  <span class="name">{{ getOpponent(match)?.name }}</span>
                  <img
                    v-if="getOpponent(match)?.flagFile"
                    :src="getFlagUrl(getOpponent(match)!.flagFile!)"
                    :alt="getOpponent(match)?.name ?? ''"
                    class="flag-img"
                  />
                  <AppIcon v-else name="flag" class="flag-fallback" />
                </div>
              </div>

              <div class="match-venue">
                <AppIcon name="map-pin" class="h-4 w-4 text-slate-500" />
                <span>{{ match.venue }}</span>
              </div>
            </div>
          </div>

          <!-- POチームへのメッセージ -->
          <div v-if="team.isPO" class="po-note">
            <AppIcon name="trophy" class="inline-block h-4 w-4 text-blue-600/60" />
            このチームはプレーオフ出場枠です。チームが確定次第、情報が更新されます。
          </div>
        </div>
      </section>

      <!-- 同グループチーム -->
      <section class="section section-alt">
        <div class="section-inner">
          <h2 class="section-heading">グループ {{ team.group }} の出場国</h2>
          <div class="group-teams">
            <button
              v-for="t in groupTeams"
              :key="t.id"
              class="group-team-btn"
              :class="{ current: t.id === teamId }"
              @click="router.push(`/teams/${t.id}`)"
            >
              <img
                v-if="t.flagFile"
                :src="getFlagUrl(t.flagFile)"
                :alt="t.name"
                class="flag-img"
              />
              <AppIcon v-else name="flag" class="flag-fallback" />
              <span>{{ t.name }}</span>
            </button>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.page {
  padding-top: 64px;
  min-height: 100vh;
  background: var(--wc-bg);
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 120px 24px;
  color: rgba(0,0,0,0.4);
}

/* ヒーロー */
.team-hero {
  background: #e8e8e8;
  padding: 40px 24px 48px;
  border-bottom: 1px solid rgba(127, 191, 255, 0.2);
  animation: fadeIn 0.4s ease-out both;
}

.hero-inner {
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.back-btn {
  gap: 6px;
  width: fit-content;
  --btn-bg: #fff;
  --btn-bg-pressed: #f0f4f8;
  --btn-text: #111;
  --btn-border: rgba(127, 191, 255, 0.6);
  --btn-shadow: rgba(127, 191, 255, 0.45);
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.back-btn:hover {
  transform: translateX(-3px) translateY(-2px) !important;
}

.team-identity {
  display: flex;
  align-items: center;
  gap: 20px;
  animation: fadeSlideUp 0.5s ease-out 0.1s both;
}

.team-flag-large-img {
  width: 56px;
  height: 40px;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.team-identity:hover .team-flag-large-img {
  transform: scale(1.08) rotate(-3deg);
}

.team-flag-large-fallback {
  width: 44px;
  height: 44px;
  color: rgba(31, 41, 55, 0.45);
}

.team-group-label {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--wc-sky-dark);
  margin-bottom: 4px;
}

.team-name-large {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800;
  color: #111;
  letter-spacing: -0.02em;
}

.lineup-link {
  --btn-bg: #111;
  --btn-bg-pressed: #232323;
  --btn-text: #fff;
  gap: 10px;
  width: fit-content;
  animation: pulseGlow 3s ease-in-out infinite;
  --pulse-color: rgba(0, 0, 0, 0.3);
}

/* セクション */
.section { padding: 52px 24px; background: #fff; }
.section-alt { background: #ebebeb; }

.section-inner { max-width: 900px; margin: 0 auto; }

.section-heading {
  font-size: 1.2rem;
  font-weight: 800;
  color: #111111;
  margin-bottom: 6px;
}

.section-sub {
  font-size: 0.82rem;
  color: rgba(0,0,0,0.45);
  margin-bottom: 24px;
}

/* 試合カード */
.match-list { display: flex; flex-direction: column; gap: 12px; }

.match-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 14px;
  padding: 18px 20px;
  position: relative;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s cubic-bezier(0.34, 1.1, 0.64, 1);
}

.match-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--wc-accent), var(--wc-sky-bright));
  transform: scaleY(0);
  transform-origin: top;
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

.match-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.match-date {
  font-size: 0.85rem;
  font-weight: 700;
  color: #111111;
}

.match-time {
  font-size: 0.78rem;
  color: #555555;
  font-weight: 600;
}

.match-md {
  font-size: 0.68rem;
  padding: 2px 8px;
  border-radius: 100px;
  background: #F0F0F0;
  color: rgba(0,0,0,0.45);
  font-weight: 600;
}

.match-teams {
  display: grid;
  grid-template-columns: 1fr 60px 1fr;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.side {
  display: flex;
  align-items: center;
  gap: 10px;
}

.side.opp {
  flex-direction: row-reverse;
  cursor: pointer;
  border-radius: 6px;
  transition: opacity 0.15s;
}

.side.opp:hover { opacity: 0.65; }

.flag-img {
  width: 26px;
  height: 18px;
  border-radius: 6px;
  object-fit: cover;
  box-shadow: 0 1px 10px rgba(0, 0, 0, 0.08);
}

.flag-fallback {
  width: 22px;
  height: 22px;
  color: rgba(31, 41, 55, 0.45);
}

.name {
  font-size: 1rem;
  font-weight: 600;
  color: rgba(0,0,0,0.65);
}

.own-name {
  color: #111111;
  font-weight: 800;
}

.vs-col {
  display: flex;
  justify-content: center;
}

.vs {
  font-size: 0.72rem;
  font-weight: 800;
  color: rgba(0,0,0,0.3);
  letter-spacing: 0.1em;
}

.match-venue {
  font-size: 0.75rem;
  color: rgba(31, 41, 55, 0.55);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.group-teams {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.group-team-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 1.5px solid #d8d8d8;
  color: #111;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.group-team-btn:hover {
  border-color: rgba(127, 191, 255, 0.55);
  background: rgba(127, 191, 255, 0.07);
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(127, 191, 255, 0.15);
}

.group-team-btn.current {
  border-color: #111;
  background: #111;
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.po-note {
  margin-top: 24px;
  padding: 16px 20px;
  background: #ebebeb;
  border: 1px solid rgba(127, 191, 255, 0.2);
  border-radius: 10px;
  font-size: 0.85rem;
  color: rgba(0,0,0,0.55);
  line-height: 1.6;
}

@media (max-width: 640px) {
  .team-hero {
    padding: 28px 14px 32px;
  }
  .section {
    padding: 32px 14px;
  }
  .team-name-large {
    font-size: clamp(1.5rem, 7vw, 2.2rem);
  }
  .team-flag-large-img {
    width: 44px;
    height: 30px;
  }
  .match-teams {
    grid-template-columns: 1fr 48px 1fr;
    gap: 6px;
  }
  .flag-img {
    width: 20px;
    height: 14px;
  }
  .name {
    font-size: 0.875rem;
  }
  .group-team-btn {
    padding: 8px 12px;
    font-size: 0.8rem;
  }
}
</style>
