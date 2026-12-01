<script setup lang="ts">
withDefaults(defineProps<{
  type: string
  size?: string
  color?: string
  position?: string
  opacity?: number
  animated?: boolean
}>(), { size: '100%', color: 'var(--gold)', position: 'center', opacity: 1 })
</script>
<template>
  <span class="ornament" :class="{ 'ornament-reveal': animated && type !== 'lotus' }" aria-hidden="true"
    :style="{ width: size, opacity, color }">
    <svg v-if="animated && type === 'lotus'" class="drawn-lotus" viewBox="0 0 160 86" fill="none" stroke="currentColor"
      stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">
      <path pathLength="1" d="M80 64C63 46 64 27 80 5c16 22 17 41 0 59Zm0-5V21m-9 31 9 9 9-9M80 71l5 6-5 8-5-8Z"/>
      <path pathLength="1" d="M80 63C56 64 29 56 12 31c20 2 38 5 53 17C49 36 42 23 43 10c19 10 31 24 37 43M77 60C54 57 38 48 28 40m39 15C59 42 53 31 49 22M75 69C52 71 35 63 28 54c18 4 33 4 45 11"/>
      <path pathLength="1" transform="translate(160) scale(-1 1)" d="M80 63C56 64 29 56 12 31c20 2 38 5 53 17C49 36 42 23 43 10c19 10 31 24 37 43M77 60C54 57 38 48 28 40m39 15C59 42 53 31 49 22M75 69C52 71 35 63 28 54c18 4 33 4 45 11"/>
    </svg>
    <template v-else>
      <img :src="`/assets/kbach/${type}.svg`" alt="" :style="{ objectPosition: position }">
      <span v-if="color !== 'var(--gold)'" class="ornament-tint"
        :style="{ backgroundColor: color, maskImage: `url(/assets/kbach/${type}.svg)`, maskPosition: position }"></span>
    </template>
  </span>
</template>