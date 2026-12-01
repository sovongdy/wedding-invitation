<script setup lang="ts">
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import RoyalFrame from '../common/RoyalFrame.vue'
import FamilySection from './FamilySection.vue'
import { invitationTime, khmerDate } from '../../utils/dateFormatter'
defineProps<{ guest: string }>()
</script>
<template>
  <section id="letter" class="section letter" data-reveal>
    <RoyalFrame class="invite-panel">
      <FamilySection />
      <SectionTitle title="មានកិត្តិយសសូមគោរពអញ្ជើញ" english="The Invitation" />
      <p v-if="guest" class="guest-name" dir="auto">{{ guest }}</p>
      <p>{{ wedding.invitation }}</p>
      <div class="letter-couple">
        <div><p>កូនប្រុសនាម</p><h3>{{ wedding.groom.name }}</h3></div>
        <img src="/assets/kbach/wedding-rings.svg" alt="និង" width="64" height="42">
        <div><p>កូនស្រីនាម</p><h3>{{ wedding.bride.name }}</h3></div>
      </div>
      <p class="letter-details">
        ពិធីសិរីមង្គលនឹងប្រព្រឹត្តទៅនៅ​​ 
        <time :datetime="`${wedding.date}T${wedding.time}`">{{ khmerDate(wedding.date) }} · {{ invitationTime(wedding.time) }}</time><br>
        នៅ <span lang="en">{{ wedding.venue.name }}</span> {{ wedding.venue.address }}
      </p>
      <p class="quotation">{{ wedding.invitationClosing }}</p>
    </RoyalFrame>
  </section>
</template>
