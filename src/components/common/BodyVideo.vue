<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { Pause, Play } from 'lucide-vue-next'

const enabled = ref(false)
const playing = ref(false)
const failed = ref(false)
const video = ref<HTMLVideoElement>()
let motion: MediaQueryList | undefined

function updatePreference() {
  enabled.value = motion?.matches === false
}

function toggle() {
  const player = video.value
  if (!player) return
  if (player.paused) void player.play().catch(() => { failed.value = true })
  else player.pause()
}

onMounted(() => {
  motion = matchMedia('(prefers-reduced-motion: reduce)')
  updatePreference()
  motion.addEventListener('change', updatePreference)
})
onUnmounted(() => motion?.removeEventListener('change', updatePreference))
</script>

<template>
  <template v-if="enabled && !failed">
    <video ref="video" class="body-video" src="/assets/video/kbach-khmer.mp4" muted autoplay loop playsinline
      aria-hidden="true" @play="playing = true" @pause="playing = false" @error="failed = true"></video>
    <button class="body-video-toggle" type="button"
      :aria-label="playing ? 'ផ្អាកចលនាផ្ទៃខាងក្រោយ' : 'ចាក់ចលនាផ្ទៃខាងក្រោយ'" @click="toggle">
      <Pause v-if="playing" :size="17" aria-hidden="true" />
      <Play v-else :size="17" aria-hidden="true" />
    </button>
  </template>
</template>
