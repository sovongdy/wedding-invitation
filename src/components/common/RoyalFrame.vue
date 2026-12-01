<script setup lang="ts">
import KhmerOrnament from './KhmerOrnament.vue'
const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
</script>
<template>
  <div class="royal-frame">
    <KhmerOrnament v-for="corner in corners" :key="corner" :type="'corner-' + corner" :class="corner" class="frame-corner" />
    <slot />
  </div>
</template>