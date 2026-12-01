<script setup lang="ts">
import { ref } from 'vue'
import { QrCode, X } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import CopyButton from '../common/CopyButton.vue'
const gifts = wedding.gifts.filter(gift => gift.holder.trim() && (gift.account?.trim() || gift.qr?.trim()))
const dialog = ref<HTMLDialogElement>()
const qr = ref('')
let opener: HTMLElement | undefined
function openQr(src: string, event: MouseEvent) {
  opener = event.currentTarget as HTMLElement
  qr.value = src
  dialog.value?.showModal()
}
</script>
<template>
  <section v-if="gifts.length" class="section" data-reveal>
    <SectionTitle title="ចំណងដៃអាពាហ៍ពិពាហ៍" english="Wedding Gifts" />
    <div class="gift-grid">
      <article v-for="(gift, index) in gifts" :key="index">
        <h3 lang="en">{{ gift.bank }}</h3><p>{{ gift.holder }}</p>
        <p v-if="gift.account"><bdi>{{ gift.account }}</bdi></p>
        <div class="actions">
          <CopyButton v-if="gift.account" :value="gift.account" label="ចម្លងលេខគណនី" />
          <button v-if="gift.qr" class="button outline" @click="openQr(gift.qr, $event)"><QrCode :size="18" />បង្ហាញ QR</button>
        </div>
      </article>
    </div>
    <dialog ref="dialog" class="lightbox qr-dialog" aria-label="KHQR" @close="opener?.focus()" @click.self="dialog?.close()">
      <button class="dialog-close" autofocus aria-label="បិទ" @click="dialog?.close()"><X /></button>
      <img v-if="qr" :src="qr" alt="កូដ KHQR សម្រាប់ចំណងដៃអាពាហ៍ពិពាហ៍">
    </dialog>
  </section>
</template>