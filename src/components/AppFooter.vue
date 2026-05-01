<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <AppIcon name="trophy" class="brand-icon" />
          <span>W杯<span class="brand-accent">2026</span> 全試合日程・放送局予定</span>
        </div>
        <nav class="footer-nav">
          <RouterLink to="/privacy" class="footer-link">プライバシーポリシー</RouterLink>
          <RouterLink to="/terms" class="footer-link">利用規約</RouterLink>
          <a href="mailto:contact@example.com" class="footer-link">お問い合わせ</a>
        </nav>
      </div>
      <p class="footer-affiliate">
        当サイトはアフィリエイトプログラムに参加しています。記事内のリンクから購入・申込が行われた場合、当サイトが報酬を受け取ることがあります。
      </p>
      <p class="footer-copy">© 2026 World Cup Viewing Guide. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppIcon from './ui/AppIcon.vue'
</script>

<style scoped>
.app-footer {
  margin-top: 80px;
  border-top: 1px solid rgba(127, 191, 255, 0.2);
  background: #efefef;
}

.footer-inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
}

.footer-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 32px 0 28px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  color: #111;
  transition: opacity 0.2s;
}

.footer-brand:hover {
  opacity: 0.75;
}

.brand-icon {
  width: 18px;
  height: 18px;
  color: var(--wc-accent);
}

.brand-accent {
  color: var(--wc-accent);
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.footer-link {
  position: relative;
  font-size: 0.875rem;
  color: rgba(0, 0, 0, 0.5);
  text-decoration: none;
  transition: color 0.2s;
  padding-bottom: 2px;
}

.footer-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--wc-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease-out;
}

.footer-link:hover {
  color: #111;
}

.footer-link:hover::after {
  transform: scaleX(1);
}

.footer-affiliate {
  padding: 14px 0 0;
  text-align: center;
  font-size: 0.72rem;
  color: rgba(0, 0, 0, 0.4);
  line-height: 1.6;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  margin-top: 4px;
}

.footer-copy {
  padding: 10px 0 20px;
  text-align: center;
  font-size: 0.75rem;
  color: rgba(0, 0, 0, 0.35);
}

@media (max-width: 540px) {
  .footer-inner {
    padding: 0 14px;
  }
  .footer-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 24px 0 16px;
  }
  .footer-nav {
    gap: 14px;
  }
}
</style>
