<script setup lang="ts">
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import { useCountdown } from '../../composables/useCountdown'
import { weddingInstant } from '../../utils/dateFormatter'
import { khmerNumbers } from '../../utils/khmerNumbers'
const { remaining, units } = useCountdown(weddingInstant(wedding.date, wedding.time, wedding.timeZone))
const labels = ['ថ្ងៃ', 'ម៉ោង', 'នាទី', 'វិនាទី']
</script>
<template>
  <section class="section countdown" data-reveal>
    <SectionTitle title="រាប់ថយក្រោយថ្ងៃមង្គល" english="Until We Say I Do" />
    <div class="clock" role="timer" v-if="remaining">
      <div v-for="(item, index) in units" :key="index">
        <strong>{{ khmerNumbers(String(item).padStart(2, '0')) }}</strong><span>{{ labels[index] }}</span>
      </div>
    </div>
    <p v-else role="status">ថ្ងៃមង្គលបានមកដល់ហើយ!</p>
  </section>
</template>