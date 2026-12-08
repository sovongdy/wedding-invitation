<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
defineProps<{ guest: string }>()
const endpoint = import.meta.env.VITE_RSVP_ENDPOINT?.trim() || wedding.rsvp.endpoint?.trim()
const attendance = ref('')
const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const attending = computed(() => attendance.value === 'yes')
let controller: AbortController | undefined

async function submit(event: SubmitEvent) {
  if (status.value === 'loading' || !endpoint) return
  const form = event.currentTarget as HTMLFormElement
  const name = form.elements.namedItem('name') as HTMLInputElement
  if (!name.value.trim()) {
    name.setCustomValidity('សូមបញ្ចូលឈ្មោះរបស់អ្នក។')
    name.reportValidity()
    return
  }
  const payload = new FormData(form)
  payload.set('name', name.value.trim())
  if (!attending.value) payload.set('guests', '0')
  controller = new AbortController()
  status.value = 'loading'
  const timeout = setTimeout(() => controller?.abort(), 15000)
  try {
    const response = await fetch(endpoint, {
      method: 'POST', body: payload, headers: { Accept: 'application/json' }, signal: controller.signal,
    })
    const receipt = await response.json()
    status.value = response.ok && receipt?.ok === true ? 'success' : 'error'
  } catch {
    status.value = 'error'
  } finally {
    clearTimeout(timeout)
  }
}
onUnmounted(() => controller?.abort())
</script>
<template>
  <section v-if="endpoint || wedding.contact" class="guest-panel rsvp" aria-labelledby="rsvp-title" data-reveal>
    <SectionTitle id="rsvp-title" title="បញ្ជាក់ការចូលរួម"/>
    <form v-if="endpoint" @submit.prevent="submit" :aria-busy="status === 'loading'">
      <fieldset :disabled="status === 'loading' || status === 'success'">
        <label for="rsvp-name">ឈ្មោះភ្ញៀវ</label>
        <input id="rsvp-name" name="name" :value="guest" required maxlength="120" autocomplete="name" @input="($event.target as HTMLInputElement).setCustomValidity('')">
        <label for="attendance">ការចូលរួម</label>
        <select id="attendance" name="attendance" v-model="attendance" required>
          <option value="" disabled>សូមជ្រើសរើស</option><option value="yes">ចូលរួម</option><option value="no">មិនអាចចូលរួមបាន</option>
        </select>
        <template v-if="attending">
          <label for="guests">ចំនួនភ្ញៀវសរុប រួមទាំងអ្នក</label>
          <input id="guests" name="guests" type="number" value="1" min="1" step="1" required>
        </template>
        <label for="phone">លេខទូរសព្ទ (មិនចាំបាច់)</label><input id="phone" name="phone" type="tel" maxlength="30" autocomplete="tel">
        <label for="message">សារ (មិនចាំបាច់)</label><textarea id="message" name="message" rows="3" maxlength="500"></textarea>
        <button class="button" type="submit">{{ status === 'loading' ? 'កំពុងផ្ញើ…' : 'បញ្ជាក់ការចូលរួម' }}</button>
      </fieldset>
      <p v-if="status === 'success'" role="status">យើងខ្ញុំបានទទួលការបញ្ជាក់របស់អ្នក។ សូមអរគុណ!</p>
      <template v-if="status === 'error'">
        <p role="alert">មិនអាចបញ្ជាក់ថាបានទទួលសារ។ សូមព្យាយាមម្តងទៀត។</p>
        <a v-if="wedding.contact" class="button outline" :href="wedding.contact.url">{{ wedding.contact.label }}</a>
      </template>
    </form>
    <a v-else-if="wedding.contact" class="button outline" :href="wedding.contact.url">{{ wedding.contact.label }}</a>
  </section>
</template>
