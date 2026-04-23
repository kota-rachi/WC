<script setup lang="ts">
/**
 * アフィリエイトリンクに付与するPR表示コンポーネント。
 * 景品表示法・ASP規約に基づく広告表示義務を満たすために使用する。
 *
 * 使用例:
 *   <AffiliateBadge />  → インライン「PR」バッジ
 *   <AffiliateBadge type="block" label="広告" />  → ブロック見出し
 */
withDefaults(
  defineProps<{
    type?: 'inline' | 'block'
    label?: string
  }>(),
  {
    type: 'inline',
    label: 'PR',
  },
)
</script>

<template>
  <!-- インライン: リンクテキストの横に小さいバッジ -->
  <span v-if="type === 'inline'" class="pr-badge pr-badge--inline" aria-label="広告">
    {{ label }}
  </span>

  <!-- ブロック: セクション冒頭に広告セクション見出しとして使用 -->
  <div v-else class="pr-badge pr-badge--block" role="note" aria-label="広告セクション">
    <span class="pr-badge__icon">📣</span>
    <span class="pr-badge__text">{{ label === 'PR' ? '広告・PR' : label }}</span>
    <span class="pr-badge__note">本セクションはアフィリエイトリンクを含みます</span>
  </div>
</template>

<style scoped>
/* ===== インラインバッジ ===== */
.pr-badge--inline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fff;
  background: #e85d1a;
  border-radius: 4px;
  padding: 1px 5px;
  vertical-align: middle;
  margin-left: 5px;
  line-height: 1.4;
  flex-shrink: 0;
}

/* ===== ブロックバッジ ===== */
.pr-badge--block {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(232, 93, 26, 0.06);
  border: 1px solid rgba(232, 93, 26, 0.22);
  border-left: 3px solid #e85d1a;
  border-radius: 8px;
  margin-bottom: 16px;
}

.pr-badge__icon {
  font-size: 0.9rem;
}

.pr-badge__text {
  font-size: 0.78rem;
  font-weight: 800;
  color: #c04a0e;
  letter-spacing: 0.04em;
}

.pr-badge__note {
  font-size: 0.72rem;
  color: rgba(0, 0, 0, 0.5);
}
</style>
