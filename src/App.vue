<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { wedding } from './data/wedding'
import { useGuest } from './composables/useGuest'
import { useMusic } from './composables/useMusic'
import { useAnimation } from './composables/useAnimation'
import MusicPlayer from './components/common/MusicPlayer.vue'
import BodyVideo from './components/common/BodyVideo.vue'
import WelcomeCover from './components/wedding/WelcomeCover.vue'
import HeroSection from './components/wedding/HeroSection.vue'
import InvitationLetter from './components/wedding/InvitationLetter.vue'
import CoupleSection from './components/wedding/CoupleSection.vue'
import CountdownSection from './components/wedding/CountdownSection.vue'
import AgendaSection from './components/wedding/AgendaSection.vue'
import GallerySection from './components/wedding/GallerySection.vue'
import LocationSection from './components/wedding/LocationSection.vue'
import GiftSection from './components/wedding/GiftSection.vue'
import RSVPSection from './components/wedding/RSVPSection.vue'
import ThankYouSection from './components/wedding/ThankYouSection.vue'

const guest = useGuest()
const opened = ref(false)
let opening = false
const music = useMusic(wedding.music.src, wedding.music.volume)
const { dismiss } = useAnimation(opened)
onMounted(() => document.documentElement.classList.add('cover-locked'))
onUnmounted(() => document.documentElement.classList.remove('cover-locked'))
function open(withMusic: boolean) {
  if (opening) return
  opening = true
  const preference = music.preference()
  if (withMusic && (preference === 'on' || (preference === null && wedding.music.playOnOpen))) void music.play()
  dismiss(async () => {
    opened.value = true
    document.documentElement.classList.remove('cover-locked')
    await nextTick()
    document.getElementById('invitation-top')?.focus({ preventScroll: true })
  })
}
</script>
<template>
  <WelcomeCover v-if="!opened" :guest="guest" @open="open" />
  <template v-else>
    <main class="invitation-body">
      <BodyVideo />
      <HeroSection />
      <InvitationLetter :guest="guest" />
      <CoupleSection />
      <AgendaSection />
      <GallerySection />
      <LocationSection />
      <CountdownSection />
      <div class="guest-actions">
        <GiftSection />
        <RSVPSection :guest="guest" />
      </div>
    </main>
    <ThankYouSection />
    <MusicPlayer v-if="wedding.music.src" :playing="music.playing.value" :error="music.error.value" @toggle="music.toggle" />
  </template>
</template>
