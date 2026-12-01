<script setup lang="ts">
import type { Photo } from '../../types/wedding'
defineProps<{ photo?: Photo; eager?: boolean }>()
</script>
<template>
  <img v-if="photo" class="wedding-photo" :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height"
    :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : 'auto'" decoding="async">
  <img v-else class="wedding-photo" src="/assets/images/couple/placeholder.svg" alt="" width="480" height="590">
</template>