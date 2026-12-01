<script setup lang="ts">
import { wedding } from '../../data/wedding'
const families = [
  { side: 'groom', names: wedding.groom.parents },
  { side: 'bride', names: wedding.bride.parents },
].map(family => ({ ...family, names: family.names.filter(name => name.trim()) })).filter(family => family.names.length)
</script>
<template>
  <div v-if="families.length" class="family-grid">
    <div v-for="family in families" :key="family.side">
      <p v-for="name in family.names" :key="name">{{ name }}</p>
    </div>
  </div>
</template>
