<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { Copy } from 'lucide-vue-next'
import { copyText } from '../../utils/clipboard'
const props = defineProps<{ value: string; label: string }>()
const message = ref('')
let hideTimer: ReturnType<typeof setTimeout> | undefined
let attempt = 0
async function copy() {
  const currentAttempt = ++attempt
  const copied = await copyText(props.value)
  if (currentAttempt !== attempt) return
  clearTimeout(hideTimer)
  message.value = copied ? 'បានចម្លង' : 'មិនអាចចម្លងបាន សូមជ្រើសអត្ថបទដើម្បីចម្លង។'
  if (copied) hideTimer = setTimeout(() => { message.value = '' }, 10_000)
}
onUnmounted(() => {
  attempt++
  clearTimeout(hideTimer)
})
</script>
<template>
  <div class="copy-control"><button class="button outline" @click="copy"><Copy :size="17" />{{ label }}</button><span v-if="message" role="status">{{ message }}</span></div>
</template>
