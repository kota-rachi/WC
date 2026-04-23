<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from '../components/ui/AppIcon.vue'
import { useSeo, buildBreadcrumbSchema, SITE_URL } from '../composables/useSeo'

useSeo({
  title: 'このサイトについて',
  description:
    'W杯2026 観戦ガイドは、FIFA ワールドカップ 2026 の全試合日程・グループ順位表・予想スタメン作成を日本語で提供する無料の観戦支援サービスです。',
  jsonLd: buildBreadcrumbSchema([
    { name: 'ホーム', url: SITE_URL },
    { name: 'このサイトについて', url: `${SITE_URL}/about` },
  ]),
})

const features = [
  { icon: 'calendar', title: '全試合日程', desc: 'グループステージ全72試合＋決勝トーナメント32試合の日程を日本時間で表示。お気に入り登録したチームの試合だけ絞り込めます。' },
  { icon: 'chart',    title: 'グループ順位表', desc: 'スコアを入力するとリアルタイムで順位が計算されます。勝点・得失点差・得点の順で自動ソート。' },
  { icon: 'shirt',    title: '予想スタメン', desc: '出場48チームのフォーメーション・選手配置を自由に作成。画像として保存してSNSでシェアできます。' },
  { icon: 'trophy',   title: 'トーナメント表', desc: 'ラウンド16から決勝まで、進出チームを入力して勝ち上がりをシミュレーション。' },
] as const
</script>

<template>
  <div class="page">
    <div class="page-inner">

      <!-- ヒーロー -->
      <div class="about-hero">
        <div class="hero-icon-wrap">
          <AppIcon name="trophy" class="hero-icon" />
        </div>
        <h1 class="hero-title">W杯2026<br>観戦ガイド</h1>
        <p class="hero-sub">
          FIFA ワールドカップ 2026 を日本語で楽しむための<br class="pc-br">
          無料の観戦支援サービスです。
        </p>
      </div>

      <!-- 機能紹介 -->
      <section class="section">
        <h2 class="section-title">主な機能</h2>
        <div class="features-grid">
          <div v-for="f in features" :key="f.title" class="feature-card">
            <AppIcon :name="f.icon" class="feature-icon" />
            <div>
              <p class="feature-title">{{ f.title }}</p>
              <p class="feature-desc">{{ f.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- サイト情報 -->
      <section class="section">
        <h2 class="section-title">サイト情報</h2>
        <div class="info-table">
          <div class="info-row">
            <span class="info-label">サイト名</span>
            <span class="info-value">W杯2026 観戦ガイド</span>
          </div>
          <div class="info-row">
            <span class="info-label">運営目的</span>
            <span class="info-value">FIFA ワールドカップ 2026 の情報提供・観戦支援</span>
          </div>
          <div class="info-row">
            <span class="info-label">対象地域</span>
            <span class="info-value">日本語話者向け（試合時刻はすべて日本時間 JST）</span>
          </div>
          <div class="info-row">
            <span class="info-label">収益化</span>
            <span class="info-value">
              アフィリエイトプログラムおよび広告プログラムに参加しています。
              <RouterLink to="/terms" class="inline-link">利用規約</RouterLink>をご確認ください。
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">免責</span>
            <span class="info-value">
              掲載情報は参考目的です。公式情報は
              <a href="https://www.fifa.com" target="_blank" rel="noopener noreferrer" class="inline-link">FIFA 公式サイト</a>
              をご確認ください。
            </span>
          </div>
          <div class="info-row">
            <span class="info-label">お問い合わせ</span>
            <span class="info-value">
              <a href="mailto:contact@example.com" class="inline-link">contact@example.com</a>
            </span>
          </div>
        </div>
      </section>

      <!-- フッターリンク -->
      <div class="footer-links">
        <RouterLink to="/privacy" class="footer-link">プライバシーポリシー</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/terms" class="footer-link">利用規約</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/" class="footer-link">トップへ戻る</RouterLink>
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

.page-inner {
  max-width: 760px;
  margin: 0 auto;
  padding: 56px 24px 80px;
  display: flex;
  flex-direction: column;
  gap: 56px;
}

.about-hero {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.hero-icon-wrap {
  width: 72px;
  height: 72px;
  background: rgba(127, 191, 255, 0.12);
  border: 1px solid rgba(127, 191, 255, 0.3);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-icon {
  width: 36px;
  height: 36px;
  color: var(--wc-accent);
}

.hero-title {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-weight: 900;
  color: #111;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.hero-sub {
  font-size: 0.95rem;
  color: rgba(0, 0, 0, 0.6);
  line-height: 1.8;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-title {
  font-size: 1rem;
  font-weight: 800;
  color: #111;
  padding-bottom: 10px;
  border-bottom: 2px solid rgba(127, 191, 255, 0.25);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 12px;
}

.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 12px;
  transition: box-shadow 0.2s, transform 0.2s;
}

.feature-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
  transform: translateY(-2px);
}

.feature-icon {
  width: 22px;
  height: 22px;
  color: var(--wc-accent);
  flex-shrink: 0;
  margin-top: 2px;
}

.feature-title {
  font-size: 0.9rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 4px;
}

.feature-desc {
  font-size: 0.8rem;
  line-height: 1.7;
  color: rgba(0, 0, 0, 0.6);
}

.info-table {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 12px;
  overflow: hidden;
}

.info-row {
  display: flex;
  gap: 16px;
  padding: 14px 18px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  font-size: 0.85rem;
}

.info-row:last-child { border-bottom: none; }

.info-label {
  font-weight: 700;
  color: rgba(0, 0, 0, 0.5);
  white-space: nowrap;
  min-width: 90px;
  flex-shrink: 0;
}

.info-value {
  color: rgba(0, 0, 0, 0.75);
  line-height: 1.7;
}

.inline-link {
  color: var(--wc-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.footer-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.footer-link {
  font-size: 0.82rem;
  color: rgba(0, 0, 0, 0.5);
  text-decoration: none;
  transition: color 0.15s;
}

.footer-link:hover { color: #111; }

.divider {
  color: rgba(0, 0, 0, 0.2);
  font-size: 0.75rem;
}

@media (max-width: 480px) {
  .pc-br { display: none; }
  .info-row { flex-direction: column; gap: 4px; }
  .info-label { min-width: auto; }
}
</style>
