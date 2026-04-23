import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    // DevTools は開発環境のみ
    mode === 'development' && vueDevTools(),
    // 画像最適化（ビルド時に圧縮・WebP変換）
    ViteImageOptimizer({
      png:  { quality: 80 },
      jpeg: { quality: 82 },
      jpg:  { quality: 82 },
      webp: { lossless: false, quality: 80 },
      // 各フォーマットをWebPにも変換して出力
      includePublic: true,
      logStats: true,
    }),
  ].filter(Boolean),

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  build: {
    // ターゲット: モダンブラウザ（iOS Safari 16+ / Chrome 109+）
    target: 'es2022',

    // チャンク分割設定
    rollupOptions: {
      output: {
        manualChunks: {
          // Vue ランタイム系をまとめる
          'vue-vendor': ['vue', 'vue-router', 'pinia'],
          // アニメーション系（重い）を分離
          'anim-vendor': ['gsap', '@vueuse/motion', 'vue3-lottie'],
          // html2canvas は Lineup ページ専用
          'canvas-vendor': ['html2canvas'],
        },
      },
    },

    // CSS のコード分割を有効化
    cssCodeSplit: true,

    // ソースマップは本番では出力しない
    sourcemap: false,

    // チャンクサイズ警告のしきい値（KB）
    chunkSizeWarningLimit: 600,
  },

  // 開発サーバー設定
  server: {
    port: 5173,
    open: true,
  },

  // 環境変数プレフィックス（VITE_ のみ公開）
  envPrefix: 'VITE_',
}))
