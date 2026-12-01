<script setup lang="ts">
import { ref } from 'vue'
import { Copy } from 'lucide-vue-next'
import { copyText } from '../../utils/clipboard'
const props = defineProps<{ value: string; label: string }>()
const message = ref('')
async function copy() {
  message.value = await copyText(props.value) ? 'បានចម្លង' : 'មិនអាចចម្លងបាន សូមជ្រើសអត្ថបទដើម្បីចម្លង។'
}
</script>
<template>
  <div class="copy-control"><button class="button outline" @click="copy"><Copy :size="17" />{{ label }}</button><span v-if="message" role="status">{{ message }}</span></div>
</template>