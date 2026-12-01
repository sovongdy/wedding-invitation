<script setup lang="ts">
import { Music2, Pause } from 'lucide-vue-next'
defineProps<{ playing: boolean; error: boolean }>()
defineEmits<{ toggle: [] }>()
</script>
<template>
  <aside class="music">
    <p v-if="error" role="status">មិនអាចចាក់តន្ត្រីបាន។</p>
    <button type="button" :aria-label="playing ? 'ផ្អាកតន្ត្រី' : 'ចាក់តន្ត្រី'" @click="$emit('toggle')">
      <Music2 class="music-note" :class="{ spinning: playing }" :size="21" />
      <Pause v-if="playing" class="music-pause" :size="10" />
    </button>
  </aside>
</template>