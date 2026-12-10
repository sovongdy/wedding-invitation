<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue'
import { CircleCheck, LoaderCircle } from 'lucide-vue-next'
import { wedding } from '../../data/wedding'
import SectionTitle from '../common/SectionTitle.vue'
const props = defineProps<{ guest: string }>()
const endpoint = import.meta.env.VITE_RSVP_ENDPOINT?.trim() || wedding.rsvp.endpoint?.trim()
const guestName = ref(props.guest)
const attendance = ref('')
const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
const dialog = ref<HTMLDialogElement>()
const doneButton = ref<HTMLButtonElement>()
const confirmation = ref<HTMLElement>()
const attending = computed(() => attendance.value === 'yes')
let controller: AbortController | undefined

async function submit(event: SubmitEvent) {
  if (status.value === 'loading' || status.value === 'success' || !endpoint) return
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
  await nextTick()
  dialog.value?.showModal()
  const shownAt = performance.now()
  const timeout = setTimeout(() => controller?.abort(), 15000)
  let result: 'success' | 'error' = 'error'
  try {
    const response = await fetch(endpoint, {
      method: 'POST', body: payload, headers: { Accept: 'application/json' }, signal: controller.signal,
    })
    const receipt = await response.json()
    if (response.ok && receipt?.ok === true) result = 'success'
  } catch {
    // Keep the error outcome if the request fails or times out.
  } finally {
    clearTimeout(timeout)
  }
  const remaining = 450 - (performance.now() - shownAt)
  if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining))
  if (result === 'success') {
    form.reset()
    guestName.value = ''
    attendance.value = ''
  }
  status.value = result
  await nextTick()
  doneButton.value?.focus()
}
onUnmounted(() => controller?.abort())
</script>
<template>
  <section v-if="endpoint || wedding.contact" class="guest-panel rsvp" aria-labelledby="rsvp-title" data-reveal>
    <SectionTitle id="rsvp-title" title="បញ្ជាក់ការចូលរួម"/>
    <form v-if="endpoint" @submit.prevent="submit" :aria-busy="status === 'loading'">
      <fieldset :disabled="status === 'loading' || status === 'success'">
        <label for="rsvp-name">ឈ្មោះភ្ញៀវ</label>
        <input id="rsvp-name" name="name" v-model="guestName" required maxlength="120" autocomplete="name" @input="($event.target as HTMLInputElement).setCustomValidity('')">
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
      <p v-if="status === 'success'" ref="confirmation" tabindex="-1">យើងខ្ញុំបានទទួលការបញ្ជាក់របស់អ្នក។ សូមអរគុណ!</p>
      <template v-if="status === 'error'">
        <p role="alert">មិនអាចបញ្ជាក់ថាបានទទួលសារ។ សូមព្យាយាមម្តងទៀត។</p>
        <a v-if="wedding.contact" class="button outline" :href="wedding.contact.url">{{ wedding.contact.label }}</a>
      </template>
    </form>
    <a v-else-if="wedding.contact" class="button outline" :href="wedding.contact.url">{{ wedding.contact.label }}</a>
    <Teleport to="body">
    <dialog v-if="endpoint" ref="dialog" class="rsvp-dialog" aria-labelledby="rsvp-dialog-title"
      @cancel="status === 'loading' && $event.preventDefault()" @close="confirmation?.focus()">
      <div class="rsvp-dialog-content" tabindex="-1" autofocus>
        <LoaderCircle v-if="status === 'loading'" class="rsvp-spinner" :size="32" aria-hidden="true" />
        <CircleCheck v-else-if="status === 'success'" :size="32" aria-hidden="true" />
        <h3 id="rsvp-dialog-title" role="status">
          {{ status === 'loading' ? 'កំពុងផ្ញើការបញ្ជាក់…' : status === 'success' ? 'បានទទួលការបញ្ជាក់' : 'មិនអាចបញ្ជាក់ថាបានទទួលសារ។' }}
        </h3>
        <p v-if="status === 'success'">យើងខ្ញុំបានទទួលការបញ្ជាក់របស់អ្នក។ សូមអរគុណ!</p>
        <p v-if="status === 'error'">សូមព្យាយាមម្តងទៀត។</p>
        <button v-if="status !== 'loading'" ref="doneButton" class="button" type="button" @click="dialog?.close()">បិទ</button>
      </div>
    </dialog>
    </Teleport>
  </section>
</template>

<style scoped>
.rsvp-dialog {
  position: fixed; inset: 0; margin: auto; width: min(100% - 2rem, 24rem);
  padding: 1.5rem; border: 1px solid var(--gold); background: var(--ivory); color: var(--wine);
}
.rsvp-dialog::backdrop { background: #210e15b8; }
.rsvp-dialog[open] { display: block; }
.rsvp-dialog-content { display: grid; justify-items: center; gap: .7rem; text-align: center; }
@media (prefers-reduced-motion: no-preference) {
  .rsvp-spinner { animation: rsvp-spin 1s linear infinite; }
}
@keyframes rsvp-spin { to { transform: rotate(360deg); } }
</style>
