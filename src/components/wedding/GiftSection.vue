<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { QrCode, X } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import CopyButton from '../common/CopyButton.vue'
const gifts = wedding.gifts.filter(gift => gift.holder.trim() && (gift.account?.trim() || gift.qr?.trim()))
const dialog = ref<HTMLDialogElement>()
const qr = ref('')
const canDownloadQr = ref(false)
const shareFile = ref<File>()
const loadingShare = ref(false)
let qrRequest: AbortController | undefined
let opener: HTMLElement | undefined
function openQr(src: string, event: MouseEvent) {
  opener = event.currentTarget as HTMLElement
  qr.value = src
  canDownloadQr.value = new URL(src, window.location.href).origin === window.location.origin
  shareFile.value = undefined
  dialog.value?.showModal()
  if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function') void prepareShare(src)
}

async function prepareShare(src: string) {
  qrRequest?.abort()
  const request = new AbortController()
  qrRequest = request
  loadingShare.value = true
  try {
    const response = await fetch(src, { signal: request.signal })
    if (!response.ok) return
    const image = await response.blob()
    if (request.signal.aborted || !image.type.startsWith('image/')) return
    const extension = image.type === 'image/jpeg' ? 'jpg' : image.type.split('/')[1]
    const file = new File([image], `wedding-khqr.${extension}`, { type: image.type })
    if (navigator.canShare({ files: [file] })) shareFile.value = file
  } catch {
    // The download or original image remains available.
  } finally {
    if (qrRequest === request) loadingShare.value = false
  }
}

async function saveQr() {
  const file = shareFile.value
  if (!file) return
  try {
    await navigator.share({ files: [file] })
  } catch (error) {
    if (!(error instanceof DOMException && error.name === 'AbortError') && shareFile.value === file) shareFile.value = undefined
  }
}

function closeQr() {
  qrRequest?.abort()
  loadingShare.value = false
  opener?.focus()
}
onUnmounted(() => qrRequest?.abort())
</script>
<template>
  <section v-if="gifts.length" class="guest-panel gift-panel" aria-labelledby="gift-title" data-reveal>
    <SectionTitle id="gift-title" title="ចំណងដៃអាពាហ៍ពិពាហ៍"/>
    <div class="gift-grid">
      <article v-for="(gift, index) in gifts" :key="index">
        <p class="quotation">វត្តមានរបស់លោកអ្នកជាកិត្តិយសដ៏ឧត្តុង្គឧត្តមចំពោះយើងខ្ញុំ។ សូមជូនពរលោកអ្នក និងក្រុមគ្រួសារ ឱ្យជួបប្រទះតែសេចក្តីសុខ សុភមង្គល និងសំណាងល្អជានិច្ច។</p>
        <br>
        <div class="actions">
          <CopyButton v-if="gift.account" :value="gift.account" label="ចម្លងគណនី" />
          <button v-if="gift.qr" class="button outline" @click="openQr(gift.qr, $event)"><QrCode :size="18" />បង្ហាញ QR</button>
        </div>
      </article>
    </div>
    <dialog ref="dialog" class="lightbox qr-dialog" aria-label="KHQR" @close="closeQr" @click.self="dialog?.close()">
      <button class="dialog-close" autofocus aria-label="បិទ" @click="dialog?.close()"><X /></button>
      <img v-if="qr" :src="qr" alt="កូដ KHQR សម្រាប់ចំណងដៃអាពាហ៍ពិពាហ៍">
      <button v-if="shareFile || loadingShare" type="button" class="button" :disabled="loadingShare" @click="saveQr">រក្សាទុករូប QR</button>
      <a v-else-if="canDownloadQr" class="button" :href="qr" download>ទាញយករូប QR</a>
      <a v-else-if="qr" class="button" :href="qr" target="_blank" rel="noopener noreferrer">បើករូប QR</a>
    </dialog>
  </section>
</template>
