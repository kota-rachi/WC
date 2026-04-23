<script setup lang="ts">
import { useSeo } from '../composables/useSeo'

useSeo({
  title: '利用規約',
  description: 'W杯2026 観戦ガイドの利用規約。サービス内容・禁止事項・著作権・アフィリエイトリンクについて説明します。',
  noindex: true,
})

const lastUpdated = '2026年4月21日'
const siteName = 'W杯2026 観戦ガイド'
const contactEmail = 'contact@example.com'
</script>

<template>
  <div class="page">
    <div class="page-inner">
      <div class="doc-header">
        <p class="doc-category">Legal</p>
        <h1 class="doc-title">利用規約</h1>
        <p class="doc-updated">最終更新日：{{ lastUpdated }}</p>
      </div>

      <div class="doc-body">
        <section class="doc-section">
          <h2>第1条（適用）</h2>
          <p>
            本利用規約（以下「本規約」）は、{{ siteName }}（以下「当サイト」）が提供するすべてのサービスの利用に適用されます。
            当サイトを利用することで、本規約に同意したものとみなします。
          </p>
        </section>

        <section class="doc-section">
          <h2>第2条（サービス内容）</h2>
          <p>当サイトは、FIFA ワールドカップ 2026 に関する以下の情報・機能を提供します。</p>
          <ul>
            <li>試合日程・スコア情報</li>
            <li>出場チーム情報</li>
            <li>予想スタメン作成ツール</li>
            <li>トーナメント表</li>
            <li>関連商品・サービスのアフィリエイトリンク</li>
          </ul>
          <p>
            当サイトが提供する情報は参考目的であり、公式情報との相違が生じる場合があります。
            公式情報は FIFA 公式サイトをご確認ください。
          </p>
        </section>

        <section class="doc-section">
          <h2>第3条（禁止事項）</h2>
          <p>ユーザーは当サイトの利用において、以下の行為を行ってはなりません。</p>
          <ul>
            <li>法令または公序良俗に反する行為</li>
            <li>当サイトのサーバーに過度な負荷をかける行為</li>
            <li>当サイトのコンテンツの無断転載・複製・販売</li>
            <li>当サイトの運営を妨害する行為</li>
            <li>他のユーザーまたは第三者の権利を侵害する行為</li>
            <li>不正アクセスを試みる行為</li>
            <li>その他、当サイト運営者が不適切と判断する行為</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>第4条（著作権・知的財産権）</h2>
          <p>
            当サイト上のコンテンツ（テキスト・画像・デザイン等）に関する著作権は、当サイト運営者または正当な権利者に帰属します。
            法令で認められた範囲を超える複製・転用・改変等は禁止します。
          </p>
          <p>
            各チームの名称・エンブレム・国旗等は各国サッカー協会または FIFA の所有物であり、
            当サイトは情報提供目的で使用しています。
          </p>
        </section>

        <section class="doc-section">
          <h2>第5条（広告・アフィリエイトリンクについて）</h2>
          <div class="highlight-box">
            <p class="highlight-label">広告・PR について</p>
            <p>
              当サイトはアフィリエイトプログラムおよび広告プログラムに参加しており、
              一部のリンクはアフィリエイトリンクです。
              これらのリンクを経由して購入・申込が行われた場合、当サイトが報酬を受け取ることがあります。
              ただし、紹介するサービス・商品の評価はこれに影響されません。
            </p>
          </div>
          <p>
            参加しているプログラム例：楽天アフィリエイト、Amazonアソシエイト、A8.net、その他 ASP 各社
          </p>
        </section>

        <section class="doc-section">
          <h2>第6条（免責事項）</h2>
          <p>
            当サイトは、掲載情報の正確性・完全性・最新性を保証しません。
            当サイトの利用により生じた損害（情報の誤り、サービスの中断等）について、
            当サイト運営者は一切の責任を負いません。
          </p>
          <p>
            外部リンク先のサイト（アフィリエイトリンク先を含む）の内容・サービスについて、
            当サイトは責任を負いません。
          </p>
        </section>

        <section class="doc-section">
          <h2>第7条（サービスの変更・停止）</h2>
          <p>
            当サイト運営者は、予告なくサービスの内容変更・機能の追加・削除・提供停止をする場合があります。
            これによりユーザーに損害が生じた場合でも、当サイト運営者は責任を負いません。
          </p>
        </section>

        <section class="doc-section">
          <h2>第8条（プライバシーポリシー）</h2>
          <p>
            当サイトにおける個人情報の取り扱いについては、
            <RouterLink to="/privacy" class="inline-link">プライバシーポリシー</RouterLink>
            をご確認ください。
          </p>
        </section>

        <section class="doc-section">
          <h2>第9条（規約の変更）</h2>
          <p>
            当サイト運営者は、必要と判断した場合、本規約を変更することができます。
            変更後の規約は当サイトに掲載した時点より効力を生じます。
          </p>
        </section>

        <section class="doc-section">
          <h2>第10条（準拠法・管轄）</h2>
          <p>
            本規約の解釈は日本法に準拠します。
            当サイトに関して紛争が生じた場合は、当サイト運営者の所在地を管轄する裁判所を合意管轄とします。
          </p>
        </section>

        <section class="doc-section">
          <h2>お問い合わせ</h2>
          <p>
            本規約に関するご質問は、以下よりお問い合わせください。
          </p>
          <p class="contact-email">
            <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a>
          </p>
        </section>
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
}

.doc-header {
  margin-bottom: 48px;
  padding-bottom: 32px;
  border-bottom: 2px solid rgba(127, 191, 255, 0.25);
}

.doc-category {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--wc-accent);
  text-transform: uppercase;
  margin-bottom: 12px;
}

.doc-title {
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-weight: 900;
  color: #111;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.doc-updated {
  font-size: 0.82rem;
  color: rgba(0, 0, 0, 0.45);
}

.doc-body {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.doc-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.doc-section h2 {
  font-size: 1.05rem;
  font-weight: 800;
  color: #111;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.doc-section p {
  font-size: 0.9rem;
  line-height: 1.9;
  color: rgba(0, 0, 0, 0.72);
}

.doc-section ul {
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.doc-section ul li {
  font-size: 0.88rem;
  line-height: 1.8;
  color: rgba(0, 0, 0, 0.68);
}

.doc-section a,
.inline-link {
  color: var(--wc-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.highlight-box {
  background: rgba(127, 191, 255, 0.08);
  border: 1px solid rgba(127, 191, 255, 0.3);
  border-left: 3px solid var(--wc-accent);
  border-radius: 8px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.highlight-label {
  font-size: 0.78rem !important;
  font-weight: 800 !important;
  color: var(--wc-accent) !important;
  letter-spacing: 0.06em;
}

.contact-email {
  font-weight: 700;
}
</style>
