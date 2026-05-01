<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import AppIcon from './ui/AppIcon.vue'

const route = useRoute()
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <RouterLink to="/" class="header-logo">
        <AppIcon name="trophy" class="logo-icon" />
        <span class="logo-text">W杯<span class="logo-accent">2026</span></span>
      </RouterLink>

      <nav class="header-nav">
        <RouterLink
          to="/"
          class="nav-link"
          :class="route.name === 'home' || route.name === 'team' ? 'is-active' : ''"
        >
          スケジュール
        </RouterLink>
        <RouterLink
          to="/lineup"
          class="nav-link"
          :class="route.name === 'lineup' ? 'is-active' : ''"
        >
          予想スタメン
        </RouterLink>
        <RouterLink
          to="/about"
          class="nav-link"
          :class="route.name === 'about' ? 'is-active' : ''"
        >
          About
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(127, 191, 255, 0.18);
  background: rgba(239, 239, 239, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition: box-shadow 0.2s;
}

.app-header:hover {
  box-shadow: 0 2px 20px rgba(127, 191, 255, 0.12);
}

.header-inner {
  max-width: 1152px;
  margin: 0 auto;
  height: 64px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* ===== Logo ===== */
.header-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: 800;
  color: #111;
  text-decoration: none;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.header-logo:hover {
  transform: scale(1.04);
  color: #111;
}

.logo-icon {
  width: 20px;
  height: 20px;
  color: var(--wc-accent);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.2s;
}

.header-logo:hover .logo-icon {
  transform: rotate(12deg) scale(1.15);
  color: var(--wc-sky-dark);
}

.logo-text { color: #111; }
.logo-accent { color: var(--wc-accent); }

/* ===== Nav ===== */
.header-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  position: relative;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.55);
  text-decoration: none;
  transition: color 0.2s, background 0.2s, transform 0.2s;
  overflow: hidden;
}

/* Sliding underline */
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 14px;
  right: 14px;
  height: 2px;
  border-radius: 2px;
  background: var(--wc-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-link:hover {
  color: #111;
  background: rgba(127, 191, 255, 0.1);
  transform: translateY(-1px);
}

.nav-link:hover::after {
  transform: scaleX(1);
}

.nav-link.is-active {
  color: #111;
  background: rgba(127, 191, 255, 0.15);
}

.nav-link.is-active::after {
  transform: scaleX(1);
}

.nav-link--icon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.nav-icon {
  width: 14px;
  height: 14px;
  color: var(--wc-accent);
  transition: transform 0.3s;
}

.nav-link:hover .nav-icon {
  transform: rotate(-8deg) scale(1.1);
}

@media (max-width: 540px) {
  .header-inner {
    padding: 0 12px;
  }
  .nav-link {
    padding: 5px 8px;
    font-size: 0.78rem;
  }
  .logo-text {
    font-size: 0.9rem;
  }
}
</style>
