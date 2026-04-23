<script setup lang="ts">
import { useSeo } from '../composables/useSeo'

useSeo({
  title: 'プライバシーポリシー',
  description: 'W杯2026 観戦ガイドのプライバシーポリシー。Cookie・アクセス解析・アフィリエイトに関する個人情報の取り扱いについて説明します。',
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
        <h1 class="doc-title">プライバシーポリシー</h1>
        <p class="doc-updated">最終更新日：{{ lastUpdated }}</p>
      </div>

      <div class="doc-body">
        <section class="doc-section">
          <h2>1. はじめに</h2>
          <p>
            {{ siteName }}（以下「当サイト」）は、ユーザーのプライバシーを尊重し、個人情報の保護に努めます。
            本プライバシーポリシーは、当サイトが収集する情報の種類、利用目的、管理方法についてご説明するものです。
          </p>
        </section>

        <section class="doc-section">
          <h2>2. 収集する情報</h2>
          <h3>2-1. 自動的に収集される情報</h3>
          <p>当サイトへのアクセスに際して、以下の情報が自動的に収集される場合があります。</p>
          <ul>
            <li>IPアドレス</li>
            <li>ブラウザの種類・バージョン</li>
            <li>アクセス日時・閲覧ページ</li>
            <li>リファラー URL</li>
            <li>デバイス・OS の種類</li>
          </ul>

          <h3>2-2. Cookie・ローカルストレージ</h3>
          <p>
            当サイトは Cookie およびブラウザのローカルストレージを使用します。
            これらは以下の目的で使用されます。
          </p>
          <ul>
            <li>お気に入りチームの保存（ローカルストレージ）</li>
            <li>予想スタメンの保存（ローカルストレージ）</li>
            <li>アクセス解析（Google Analytics）</li>
            <li>広告配信の最適化（アフィリエイト・広告ネットワーク）</li>
          </ul>
          <p>
            Cookie の使用を希望されない場合は、ブラウザの設定から無効にすることができます。
            ただし、一部の機能が正常に動作しなくなる場合があります。
          </p>
        </section>

        <section class="doc-section">
          <h2>3. 情報の利用目的</h2>
          <p>収集した情報は以下の目的で利用します。</p>
          <ul>
            <li>サービスの提供・改善・維持</li>
            <li>アクセス状況の分析</li>
            <li>不正アクセスの防止</li>
            <li>広告の配信・効果測定</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>4. 第三者への情報提供</h2>
          <p>
            当サイトは、以下のいずれかに該当する場合を除き、収集した個人情報を第三者に開示・提供しません。
          </p>
          <ul>
            <li>ユーザー本人の同意がある場合</li>
            <li>法令に基づく場合</li>
            <li>人の生命・身体・財産の保護のために必要な場合</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>5. 第三者サービスの利用</h2>
          <p>当サイトは以下の第三者サービスを利用しており、各サービスのプライバシーポリシーに従い情報が処理される場合があります。</p>

          <div class="third-party-list">
            <div class="third-party-item">
              <p class="third-party-name">Google Analytics</p>
              <p>アクセス解析のために Google LLC のサービスを使用しています。Google によるデータ収集・処理については <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google プライバシーポリシー</a> をご確認ください。</p>
            </div>
            <div class="third-party-item">
              <p class="third-party-name">アフィリエイトプログラム</p>
              <p>
                当サイトはアフィリエイトプログラムに参加しており、商品・サービスのリンクを掲載しています。
                これらのリンクを経由して購入等が行われた場合、当サイトが報酬を受け取ることがあります。
                詳細は各ASP（楽天アフィリエイト、Amazonアソシエイト、A8.net 等）のプライバシーポリシーをご確認ください。
              </p>
            </div>
          </div>
        </section>

        <section class="doc-section">
          <h2>6. セキュリティ</h2>
          <p>
            当サイトは、収集した情報の漏洩・改ざん・不正アクセスを防ぐため、適切なセキュリティ措置を講じます。
            ただし、インターネット上の通信は完全なセキュリティを保証するものではありません。
          </p>
        </section>

        <section class="doc-section">
          <h2>7. 未成年者のプライバシー</h2>
          <p>
            当サイトは、13歳未満の児童から故意に個人情報を収集することはありません。
          </p>
        </section>

        <section class="doc-section">
          <h2>8. プライバシーポリシーの変更</h2>
          <p>
            当サイトは、必要に応じて本ポリシーを改定することがあります。
            重要な変更がある場合は、サイト上でお知らせします。
            最新のポリシーは本ページにて常時確認できます。
          </p>
        </section>

        <section class="doc-section">
          <h2>9. お問い合わせ</h2>
          <p>
            本ポリシーに関するご質問・ご意見は、以下よりお問い合わせください。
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

.doc-section h3 {
  font-size: 0.9rem;
  font-weight: 700;
  color: #333;
  margin-top: 4px;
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

.doc-section a {
  color: var(--wc-accent);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.third-party-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.third-party-item {
  background: rgba(127, 191, 255, 0.06);
  border: 1px solid rgba(127, 191, 255, 0.2);
  border-radius: 10px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.third-party-name {
  font-size: 0.82rem;
  font-weight: 800;
  color: #111 !important;
  letter-spacing: 0.02em;
}

.contact-email {
  font-weight: 700;
}
</style>
