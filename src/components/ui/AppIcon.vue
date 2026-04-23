<script setup lang="ts">
export type AppIconName =
  | 'arrow-right'
  | 'calendar'
  | 'camera'
  | 'chart'
  | 'check-circle'
  | 'clock'
  | 'flag'
  | 'flame'
  | 'globe'
  | 'hand'
  | 'home'
  | 'lightbulb'
  | 'loader'
  | 'map-pin'
  | 'medal'
  | 'rotate-ccw'
  | 'search'
  | 'shield'
  | 'shirt'
  | 'star'
  | 'tv'
  | 'trophy'
  | 'train'
  | 'x'

const props = withDefaults(
  defineProps<{
    name: AppIconName
    title?: string
  }>(),
  { title: undefined },
)

const base =
  'inline-block align-[-0.125em] shrink-0 stroke-current fill-none stroke-[2] [stroke-linecap:round] [stroke-linejoin:round]'
</script>

<template>
  <svg
    v-if="name === 'arrow-right'"
    viewBox="0 0 24 24"
    :class="base"
    aria-hidden="true"
  >
    <title v-if="title">{{ title }}</title>
    <path d="M5 12h14" />
    <path d="m13 5 7 7-7 7" />
  </svg>

  <svg v-else-if="name === 'calendar'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <path d="M3 10h18" />
    <path d="M6 6h12a3 3 0 0 1 3 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a3 3 0 0 1 3-3Z" />
    <path d="M8 14h2" />
    <path d="M14 14h2" />
    <path d="M8 18h2" />
    <path d="M14 18h2" />
  </svg>

  <svg v-else-if="name === 'camera'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M14.5 4h-5L8 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4l-1.5-2Z" />
    <path d="M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
  </svg>

  <svg v-else-if="name === 'chart'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M3 3v18h18" />
    <path d="M7 16V9" />
    <path d="M12 16V5" />
    <path d="M17 16v-7" />
  </svg>

  <svg v-else-if="name === 'check-circle'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </svg>

  <svg v-else-if="name === 'clock'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M12 6v6l4 2" />
    <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z" />
  </svg>

  <svg v-else-if="name === 'flag'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M4 22V4" />
    <path d="M4 4h13l-1 4 1 4H4" />
  </svg>

  <svg v-else-if="name === 'flame'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path
      d="M8.5 14.5c0-1.5 1-2.5 2.5-3.5 1.2-.8 2-2.3 2-4 1.5 1 3 3 3 5.5A5.5 5.5 0 0 1 12.5 18"
    />
    <path d="M12 22a7 7 0 0 0 7-7c0-3-1.5-5.5-4-7.5C14 4 14 2 14 2s-4 2-6 5c-1.5 2-2 4-2 6a6 6 0 0 0 6 9Z" />
  </svg>

  <svg v-else-if="name === 'globe'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    <path d="M3.6 9h16.8" />
    <path d="M3.6 15h16.8" />
    <path d="M12 3c2.5 2.5 4 5.8 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.8-4-9s1.5-6.5 4-9Z" />
  </svg>

  <svg v-else-if="name === 'hand'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M18 11V6a2 2 0 0 0-4 0v5" />
    <path d="M14 10V4a2 2 0 0 0-4 0v6" />
    <path d="M10 10V5a2 2 0 0 0-4 0v9a7 7 0 0 0 14 0v-1a2 2 0 0 0-2-2Z" />
  </svg>

  <svg v-else-if="name === 'home'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="m3 9 9-7 9 7" />
    <path d="M9 22V12h6v10" />
    <path d="M21 22H3" />
  </svg>

  <svg v-else-if="name === 'lightbulb'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M12 2a7 7 0 0 0-4 12c.6.6 1 1.4 1 2.2V17h6v-.8c0-.8.4-1.6 1-2.2A7 7 0 0 0 12 2Z" />
  </svg>

  <svg v-else-if="name === 'loader'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="M4.93 4.93 7.76 7.76" />
    <path d="M16.24 16.24 19.07 19.07" />
    <path d="M2 12h4" />
    <path d="M18 12h4" />
    <path d="M4.93 19.07 7.76 16.24" />
    <path d="M16.24 7.76 19.07 4.93" />
  </svg>

  <svg v-else-if="name === 'map-pin'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
    <path d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
  </svg>

  <svg v-else-if="name === 'medal'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M8.2 2h7.6L14 6h-4L8.2 2Z" />
    <path d="M7 22 12 20l5 2V11H7v11Z" />
    <path d="M7 11a5 5 0 0 1 10 0" />
  </svg>

  <svg v-else-if="name === 'search'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M21 21l-4.35-4.35" />
    <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
  </svg>

  <svg v-else-if="name === 'shield'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>

  <svg v-else-if="name === 'rotate-ccw'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M3 2v6h6" />
    <path d="M3 8a9 9 0 1 0 3-6.7" />
  </svg>

  <svg v-else-if="name === 'shirt'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M20 6 16.5 3.5l-2 2H9.5l-2-2L4 6l3 3v12h10V9l3-3Z" />
    <path d="M9.5 5.5 12 8l2.5-2.5" />
  </svg>

  <svg v-else-if="name === 'star'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path
      d="M11.5 3.2 14 8.5l5.8.8-4.2 4.1 1 5.8-5.1-2.7-5.1 2.7 1-5.8L3.2 9.3 9 8.5l2.5-5.3Z"
    />
  </svg>

  <svg v-else-if="name === 'trophy'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
    <path d="M5 6H3a2 2 0 0 0 2 4h2" />
    <path d="M19 6h2a2 2 0 0 1-2 4h-2" />
  </svg>

  <svg v-else-if="name === 'tv'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M7 21h10" />
    <path d="M12 17v4" />
    <rect x="3" y="4" width="18" height="13" rx="2" />
    <path d="m8 4 4 5 4-5" />
  </svg>

  <svg v-else-if="name === 'train'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M4 15V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9" />
    <path d="M4 15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2" />
    <path d="M7 17 5 22" />
    <path d="M17 17 19 22" />
    <path d="M8 11h8" />
    <path d="M7.5 8h.01" />
    <path d="M16.5 8h.01" />
  </svg>

  <svg v-else-if="name === 'x'" viewBox="0 0 24 24" :class="base" aria-hidden="true">
    <title v-if="title">{{ title }}</title>
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
</template>
