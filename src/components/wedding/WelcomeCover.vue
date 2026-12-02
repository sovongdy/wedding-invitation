<script setup lang="ts">
import { MailOpen } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import { khmerDate } from '../../utils/dateFormatter'
import RoyalFrame from '../common/RoyalFrame.vue'
import KhmerOrnament from '../common/KhmerOrnament.vue'
defineProps<{ guest: string }>()
defineEmits<{ open: [withMusic: boolean] }>()
</script>
<template>
  <main class="welcome" aria-labelledby="cover-title">
    <div class="cover-card">
      <RoyalFrame class="cover-name-panel">
        <div class="cover-top" aria-hidden="true">
          <KhmerOrnament type="lotus" size="4.5rem" animated />
          <span class="monogram" lang="en">{{ wedding.monogram }}</span>
        </div>
        <p class="cover-names">
          <span>{{ wedding.groom.name }}</span>
          <img src="/assets/kbach/wedding-rings.svg" width="64" height="42" alt="និង">
          <span>{{ wedding.bride.name }}</span>
        </p>
      </RoyalFrame>
      <div class="cover-inner">
        <p class="eyebrow cover-eyebrow" lang="en">Wedding Invitation</p>
        <h1 id="cover-title">{{ wedding.title }}</h1>
        <KhmerOrnament type="divider" size="8rem" class="cover-divider" animated />
        <time :datetime="wedding.date" class="cover-date">{{ khmerDate(wedding.date) }}</time>
        <div class="cover-guest">
          <p class="cover-guest-label">សូមគោរពអញ្ជើញ</p>
          <div class="cover-guest-frame">
            <img src="/assets/kbach/guest-frame-end.svg" width="58" height="76" alt="">
            <p class="cover-guest-name" dir="auto">{{ guest || 'ភ្ញៀវកិត្តិយស' }}</p>
            <img src="/assets/kbach/guest-frame-end.svg" width="58" height="76" alt="">
          </div>
        </div>
        <button type="button" class="button cover-open" @click="$emit('open', true)"><MailOpen :size="19" aria-hidden="true" />បើកធៀបអញ្ជើញ</button>
        <button type="button" class="skip" @click="$emit('open', false)">រំលងគម្រប</button>
      </div>
    </div>
  </main>
</template>
