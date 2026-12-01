<script setup lang="ts">
import { MailOpen } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import { khmerDate } from '../../utils/dateFormatter'
import RoyalFrame from '../common/RoyalFrame.vue'
import KhmerOrnament from '../common/KhmerOrnament.vue'
import GoldDivider from '../common/GoldDivider.vue'
defineProps<{ guest: string }>()
defineEmits<{ open: [withMusic: boolean] }>()
</script>
<template>
  <main class="welcome" aria-labelledby="cover-title">
    <div class="cover-border" aria-hidden="true"></div>
    <div class="cover-seal" aria-hidden="true"><span></span><span></span><span></span></div>
    <RoyalFrame class="cover-card">
      <div class="cover-inner">
        <div class="cover-top">
          <KhmerOrnament type="lotus" size="5.4rem" animated />
          <p class="monogram" lang="en">{{ wedding.monogram }}</p>
        </div>
        <p class="eyebrow cover-eyebrow" lang="en">Wedding Invitation</p>
        <h1 id="cover-title">{{ wedding.title }}</h1>
        <p class="cover-names">{{ wedding.groom.name }} <span>និង</span> {{ wedding.bride.name }}</p>
        <GoldDivider />
        <time :datetime="wedding.date" class="cover-date">{{ khmerDate(wedding.date) }}</time>
        <div v-if="guest" class="guest"><span>សូមគោរពអញ្ជើញ</span><strong dir="auto">{{ guest }}</strong></div>
        <button class="button cover-open" @click="$emit('open', true)"><MailOpen :size="19" />បើកធៀបអញ្ជើញ</button>
        <button class="skip" @click="$emit('open', false)">រំលងគម្រប</button>
      </div>
    </RoyalFrame>
  </main>
</template>