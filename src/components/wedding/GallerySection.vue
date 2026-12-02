<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import WeddingPhoto from '../common/WeddingPhoto.vue'
const photos = wedding.gallery.filter(photo => photo.src.trim())
const dialog = ref<HTMLDialogElement>()
const current = ref(0)
const photo = computed(() => photos[current.value])
let touchStart: number | undefined
let opener: HTMLElement | undefined

function open(index: number, event: MouseEvent) {
  opener = event.currentTarget as HTMLElement
  current.value = index
  dialog.value?.showModal()
}
function move(step: number) {
  current.value = (current.value + step + photos.length) % photos.length
}
function swipe(event: TouchEvent) {
  const end = event.changedTouches[0]?.clientX
  if (touchStart !== undefined && end !== undefined && Math.abs(end - touchStart) > 50) move(end < touchStart ? 1 : -1)
  touchStart = undefined
}
</script>
<template>
  <section v-if="photos.length" class="section gallery" aria-labelledby="gallery-title">
    <SectionTitle id="gallery-title" title="កម្រងរូបភាពអនុស្សាវរីយ៍" english="Pre-Wedding Gallery" />
    <div class="gallery-collage" :class="{ 'gallery-collage-featured': photos.length >= 6 }" data-reveal>
      <figure v-for="(item, index) in photos" :key="index" class="gallery-tile">
        <button type="button" class="gallery-photo-button" aria-haspopup="dialog"
          :aria-label="`មើលរូបភាព៖ ${item.alt || item.caption || index + 1}`" @click="open(index, $event)">
          <WeddingPhoto :photo="item" />
          <span class="gallery-expand" aria-hidden="true"><Maximize2 :size="17" /></span>
        </button>
        <figcaption v-if="item.caption" class="gallery-caption">{{ item.caption }}</figcaption>
      </figure>
    </div>
    <dialog ref="dialog" class="lightbox" aria-labelledby="gallery-title"
      @close="opener?.focus()" @click.self="dialog?.close()" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)">
      <button class="dialog-close" autofocus aria-label="បិទ" @click="dialog?.close()"><X /></button>
      <div v-if="photo" class="lightbox-content" @touchstart.passive="touchStart = $event.touches[0]?.clientX" @touchend.passive="swipe" @touchcancel="touchStart = undefined">
        <img :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height">
        <p v-if="photo.caption" role="status">{{ photo.caption }}</p>
      </div>
      <div v-if="photos.length > 1" class="actions lightbox-nav">
        <button aria-label="រូបមុន" @click="move(-1)"><ChevronLeft /></button>
        <span aria-live="polite">{{ current + 1 }} / {{ photos.length }}</span>
        <button aria-label="រូបបន្ទាប់" @click="move(1)"><ChevronRight /></button>
      </div>
    </dialog>
  </section>
</template>
