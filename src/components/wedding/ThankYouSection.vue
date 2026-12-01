<script setup lang="ts">
import { ref } from 'vue'
import { Share2 } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
import BackToTop from '../common/BackToTop.vue'
import RoyalFrame from '../common/RoyalFrame.vue'
import KhmerOrnament from '../common/KhmerOrnament.vue'
import WeddingPhoto from '../common/WeddingPhoto.vue'
import { copyText } from '../../utils/clipboard'
const message = ref('')
const showLink = ref(false)
function selectLink(event: FocusEvent) {
  if (event.target instanceof HTMLInputElement) event.target.select()
}
async function share() {
  const url = new URL('/', wedding.social.domain).href
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url })
      return
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
    }
  }
  showLink.value = !(await copyText(url))
  message.value = showLink.value ? 'សូមចម្លងតំណអញ្ជើញខាងក្រោម។' : 'បានចម្លងតំណអញ្ជើញ'
}
</script>
<template>
  <footer class="closing">
    <RoyalFrame>
      <KhmerOrnament type="lotus" size="4.8rem" />
      <SectionTitle title="សេចក្តីថ្លែងអំណរគុណ" english="With Love" />
      <p class="closing-message">{{ wedding.thankYou }}</p>
      <section class="closing-apology" aria-labelledby="closing-apology-title">
        <h3 id="closing-apology-title">លិខិតសូមអភ័យទោស</h3>
        <KhmerOrnament type="divider" size="min(9rem, 65%)" />
        <p class="closing-message">{{ wedding.closingApology }}</p>
      </section>
      <WeddingPhoto v-if="wedding.closingPhoto" :photo="wedding.closingPhoto" />
      <div class="actions"><button class="button" @click="share"><Share2 :size="18" />ចែករំលែកធៀប</button><BackToTop /></div>
      <p v-if="message" role="status">{{ message }}</p>
      <input v-if="showLink" :value="wedding.social.domain" aria-label="តំណអញ្ជើញ" readonly @focus="selectLink">
    </RoyalFrame>
  </footer>
</template>
