<script setup lang="ts">
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import WeddingPhoto from '../common/WeddingPhoto.vue'
import KhmerOrnament from '../common/KhmerOrnament.vue'
const people = [
  { person: wedding.groom, role: 'កូនប្រុស' },
  { person: wedding.bride, role: 'កូនស្រី' },
]
</script>
<template>
  <section class="section couple">
    <SectionTitle title="គូស្វាមីភរិយា" english="The Bride & Groom" />
    <div class="couple-grid">
      <figure v-for="{ person, role } in people" :key="role" data-reveal>
        <div class="portrait"><WeddingPhoto :photo="person.portrait" /></div>
        <figcaption><p>{{ role }}</p><h3>{{ person.name }}</h3><p class="latin" lang="en">{{ person.latin }}</p></figcaption>
      </figure>
      <KhmerOrnament type="lotus" class="couple-lotus" size="3.4rem" />
    </div>
  </section>
</template>