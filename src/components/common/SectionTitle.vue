<script setup lang="ts">
import GoldDivider from './GoldDivider.vue'
defineProps<{ title: string; english?: string }>()
</script>
<template>
  <header class="section-title">
    <p v-if="english" lang="en" class="eyebrow">{{ english }}</p>
    <h2>{{ title }}</h2>
    <GoldDivider />
  </header>
</template>