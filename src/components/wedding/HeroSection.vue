<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import { khmerDate } from '../../utils/dateFormatter'
import KhmerOrnament from '../common/KhmerOrnament.vue'
import GoldDivider from '../common/GoldDivider.vue'
import WeddingPhoto from '../common/WeddingPhoto.vue'
</script>
<template>
  <section class="hero" aria-labelledby="invitation-top">
    <div class="hero-copy" data-reveal>
      <h1 id="cover-title">{{ wedding.title }}</h1>
      <h1 id="invitation-top" class="hero-names" tabindex="-1">
        <span>{{ wedding.groom.name }}</span>
        <img src="/assets/kbach/wedding-rings.svg" alt="និង" width="64" height="42">
        <span>{{ wedding.bride.name }}</span>
      </h1>
      <!-- <p class="latin" lang="en">{{ wedding.groom.latin }} &amp; {{ wedding.bride.latin }}</p> -->
      <GoldDivider />
      <p class="quotation">{{ wedding.subtitle }}</p>
      <time :datetime="wedding.date" class="quotation">{{ khmerDate(wedding.date) }}</time>
      <a href="#letter" class="scroll-link" aria-label="អានលិខិតអញ្ជើញ"><ChevronDown :size="22" /></a>
    </div>
    <div v-if="wedding.hero" class="hero-portrait" data-reveal>
      <WeddingPhoto :photo="wedding.hero" eager />
    </div>
    <div v-else class="hero-art" data-reveal>
      <KhmerOrnament type="wedding-frame" class="hero-arch" />
      <KhmerOrnament type="lotus" class="hero-lotus" size="47%" />
      <p class="hero-monogram" lang="en">{{ wedding.monogram }}</p>
    </div>
  </section>
</template>
