<script setup lang="ts">
import { ChevronUp } from 'lucide-vue-next'
function back() {
  document.getElementById('invitation-top')?.focus({ preventScroll: true })
  window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
</script>
<template><button class="button outline" @click="back"><ChevronUp :size="18" />ត្រឡប់ទៅខាងលើ</button></template>