<script setup lang="ts">
import { wedding } from '../../data/wedding'
const families = [
  { side: 'groom', person: wedding.groom },
  { side: 'bride', person: wedding.bride },
].map(({ side, person }) => ({
  side,
  parents: person.parent.map((name, index) => {
    const trimmedName = name.trim()
    const title = person.title[index]?.trim()
    return { name: trimmedName, title }
  }).filter(parent => parent.name),
})).filter(family => family.parents.length)
</script>
<template>
  <div v-if="families.length" class="family-grid">
    <div v-for="family in families" :key="family.side" :class="{ 'family-bride': family.side === 'bride' }">
      <p v-for="parent in family.parents" :key="parent.name">
        <span v-if="parent.title" class="family-title">{{ parent.title + ' ' }}</span>{{ parent.name }}
      </p>
    </div>
  </div>
</template>
