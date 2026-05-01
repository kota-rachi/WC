import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { computed, type MaybeRefOrGetter, toValue } from 'vue'

export const SITE_URL = 'https://wc2026-guide.jp'
export const SITE_NAME = 'W杯2026 全試合日程/放送局予定'
export const SITE_DEFAULT_DESCRIPTION =
  'FIFA ワールドカップ 2026 の全試合日程と放送局・ネット配信情報を日本語で提供。テレビ・ネット配信でどの試合をどこで見られるか一目でわかる。'
export const SITE_OG_IMAGE = `${SITE_URL}/og-image.jpg`
export const TWITTER_HANDLE = '@wc2026guide'

interface SeoOptions {
  title?: MaybeRefOrGetter<string>
  /** true のとき title をそのまま使い、"| サイト名" suffix を付与しない */
  noSuffix?: boolean
  description?: MaybeRefOrGetter<string>
  ogImage?: MaybeRefOrGetter<string>
  ogType?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: MaybeRefOrGetter<Record<string, unknown> | Record<string, unknown>[]>
}

export function useSeo(options: SeoOptions = {}) {
  const route = useRoute()

  const canonical = computed(() => `${SITE_URL}${route.path}`)

  const title = computed(() => {
    const t = toValue(options.title)
    if (!t) return `${SITE_NAME} | FIFA ワールドカップ 2026`
    return options.noSuffix ? t : `${t} | ${SITE_NAME}`
  })
  const description = computed(() => toValue(options.description) ?? SITE_DEFAULT_DESCRIPTION)
  const ogImage = computed(() => toValue(options.ogImage) ?? SITE_OG_IMAGE)
  const ogType = options.ogType ?? 'website'

  const jsonLdScripts = computed(() => {
    const jsonLd = toValue(options.jsonLd)
    if (!jsonLd) return []
    const schemas = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
    return schemas.map((schema) => ({
      type: 'application/ld+json' as const,
      innerHTML: JSON.stringify(schema) as string,
    }))
  })

  useHead({
    title: title,
    meta: computed(() => [
      // 基本
      { name: 'description', content: description.value },
      // robots
      ...(options.noindex ? [{ name: 'robots', content: 'noindex,nofollow' }] : []),
      // OGP
      { property: 'og:type', content: ogType },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: title.value },
      { property: 'og:description', content: description.value },
      { property: 'og:url', content: canonical.value },
      { property: 'og:image', content: ogImage.value },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: 'ja_JP' },
      // Twitter Card
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: TWITTER_HANDLE },
      { name: 'twitter:title', content: title.value },
      { name: 'twitter:description', content: description.value },
      { name: 'twitter:image', content: ogImage.value },
    ]),
    link: computed(() => [{ rel: 'canonical', href: canonical.value }]),
    script: jsonLdScripts,
  })
}

// ===== ページ別 JSON-LD ヘルパー =====

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DEFAULT_DESCRIPTION,
    inLanguage: 'ja',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

export function buildSportsEventSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: 'FIFA ワールドカップ 2026',
    alternateName: 'FIFA World Cup 2026',
    startDate: '2026-06-11',
    endDate: '2026-07-19',
    location: [
      { '@type': 'Place', name: 'メトライフ スタジアム', address: { '@type': 'PostalAddress', addressCountry: 'US' } },
      { '@type': 'Place', name: 'アズテカスタジアム', address: { '@type': 'PostalAddress', addressCountry: 'MX' } },
      { '@type': 'Place', name: 'BCプレイス スタジアム', address: { '@type': 'PostalAddress', addressCountry: 'CA' } },
    ],
    organizer: {
      '@type': 'Organization',
      name: 'FIFA',
      url: 'https://www.fifa.com',
    },
    url: SITE_URL,
  }
}

export function buildSportsTeamSchema(name: string, alternateName: string, group: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsTeam',
    name,
    alternateName,
    memberOf: {
      '@type': 'SportsEvent',
      name: 'FIFA ワールドカップ 2026',
    },
    description: `グループ${group}に属するW杯2026出場チーム`,
  }
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
