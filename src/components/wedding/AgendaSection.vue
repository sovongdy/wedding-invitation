<script setup lang="ts">
import { Bell, Coffee, Gem, HandHeart, Scissors, Umbrella, Utensils, Wine } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import type { CeremonyIcon } from '../../types/wedding'
import KhmerOrnament from '../common/KhmerOrnament.vue'
import RoyalFrame from '../common/RoyalFrame.vue'
import SectionTitle from '../common/SectionTitle.vue'
import { invitationTime } from '../../utils/dateFormatter'
const agenda = wedding.agenda.filter(item => /^([01]\d|2[0-3]):[0-5]\d$/.test(item.time) && item.name.trim())
const icons = {
  procession: Umbrella,
  breakfast: Coffee,
  rings: Gem,
  blessing: Bell,
  haircut: Scissors,
  'wrist-tying': HandHeart,
  lunch: Utensils,
  reception: Wine,
} satisfies Record<CeremonyIcon, typeof Bell>
</script>
<template>
  <section v-if="agenda.length" class="section agenda" aria-labelledby="agenda-title">
    <RoyalFrame class="agenda-panel" data-reveal>
      <KhmerOrnament type="kbach-khmer-15" size="4.25rem" class="agenda-crest" animated />
      <SectionTitle id="agenda-title" title="កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍" english="Ceremony Schedule" />
      <ol class="agenda-list" role="list">
        <li v-for="(item, index) in agenda" :key="index" class="agenda-row">
          <div class="agenda-marker" aria-hidden="true">
            <component :is="icons[item.icon]" v-if="item.icon" :size="20" :stroke-width="1.5" />
            <KhmerOrnament v-else type="lotus" size="1.65rem" />
          </div>
          <time :datetime="item.time">{{ invitationTime(item.time, item.period) }}</time>
          <div class="agenda-event">
            <h3>{{ item.name }}</h3>
            <p v-if="item.description">{{ item.description }}</p>
          </div>
        </li>
      </ol>
      <KhmerOrnament type="divider" size="min(9rem, 55%)" class="agenda-footer" />
    </RoyalFrame>
  </section>
</template>
