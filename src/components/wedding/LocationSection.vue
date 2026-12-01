<script setup lang="ts">
import { MapPin, Navigation } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import WeddingPhoto from '../common/WeddingPhoto.vue'
const { venue } = wedding
</script>
<template>
  <section class="section location" data-reveal>
    <SectionTitle title="ទីតាំងកម្មវិធី" english="The Venue" />
    <div class="venue-card" :class="{ 'venue-card-photo': venue.photo }">
      <WeddingPhoto v-if="venue.photo" :photo="venue.photo" />
      <MapPin class="venue-icon" :size="32" :stroke-width="1.3" aria-hidden="true" />
      <h3 lang="en">{{ venue.name }}</h3>
      <address>{{ venue.address }}</address>
      <div v-if="venue.mapsUrl" class="actions">
        <a class="button outline" :href="venue.mapsUrl" target="_blank" rel="noopener noreferrer"><Navigation :size="17" aria-hidden="true" />មើលផ្លូវទៅទីតាំង</a>
      </div>
    </div>
    <iframe v-if="venue.embedUrl" class="venue-map" :src="venue.embedUrl" title="ផែនទីទីតាំងកម្មវិធី" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
  </section>
</template>
