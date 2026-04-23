/**
 * Google Analytics 4 (GA4) composable
 *
 * - Cookie同意（analytics: true）が確認されるまでスクリプトをロードしない
 * - 同意後にスクリプトを動的に挿入し、ページビュー・イベントを送信
 * - VITE_GA_MEASUREMENT_ID 環境変数で計測IDを指定
 */

const COOKIE_KEY = 'wc2026-cookie-consent'
const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined

// gtag グローバル関数の型定義
declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
  }
}

let initialized = false

function getConsent(): { analytics: boolean; advertising: boolean } | null {
  try {
    const raw = localStorage.getItem(COOKIE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function injectGtagScript(measurementId: string): void {
  if (document.getElementById('gtag-script')) return

  const s = document.createElement('script')
  s.id = 'gtag-script'
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(s)

  window.dataLayer = window.dataLayer ?? []
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    // SPA のため手動でページビューを送る
    send_page_view: false,
    // 広告向けシグナルは別途同意後に有効化
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  initialized = true
}

function enableAdSignals(measurementId: string): void {
  if (!initialized) return
  window.gtag?.('config', measurementId, {
    allow_google_signals: true,
    allow_ad_personalization_signals: true,
  })
}

/** GA4 を初期化（Cookie 同意済みの場合のみロード） */
export function initAnalytics(): void {
  if (!GA_ID) return
  const consent = getConsent()
  if (!consent?.analytics) return
  injectGtagScript(GA_ID)
  if (consent.advertising) enableAdSignals(GA_ID)
}

/** 同意更新時に呼ぶ — 同意が与えられたタイミングでスクリプトをロード */
export function updateConsent(analytics: boolean, advertising: boolean): void {
  if (!GA_ID) return

  if (analytics && !initialized) {
    injectGtagScript(GA_ID)
  }
  if (analytics && advertising) {
    enableAdSignals(GA_ID)
  }
}

/** ページビューを手動送信（SPA ルート変更時に呼ぶ） */
export function trackPageView(path: string, title: string): void {
  if (!GA_ID || !initialized) return
  window.gtag?.('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  })
}

/** カスタムイベントを送信 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (!GA_ID || !initialized) return
  window.gtag?.('event', eventName, params)
}

// ===== よく使うイベントのショートハンド =====

export const GA = {
  /** お気に入り追加 */
  favAdd: (teamId: string) => trackEvent('favorite_add', { team_id: teamId }),
  /** お気に入り解除 */
  favRemove: (teamId: string) => trackEvent('favorite_remove', { team_id: teamId }),
  /** スタメン画像保存 */
  lineupSave: (teamId: string, formation: string) =>
    trackEvent('lineup_save', { team_id: teamId, formation }),
  /** トーナメント表操作 */
  bracketUpdate: (round: string) => trackEvent('bracket_update', { round }),
  /** アフィリエイトリンククリック */
  affiliateClick: (label: string, destination: string) =>
    trackEvent('affiliate_click', { label, destination }),
}
