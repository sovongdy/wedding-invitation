import { computed, onMounted, onUnmounted, ref } from 'vue'

export function useCountdown(target: number) {
  const now = ref(Date.now())
  let timer: ReturnType<typeof setInterval>
  const remaining = computed(() => Math.max(0, Math.ceil((target - now.value) / 1000)))
  const units = computed(() => {
    const seconds = remaining.value
    return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
  })
  onMounted(() => {
    timer = setInterval(() => {
      now.value = Date.now()
      if (!remaining.value) clearInterval(timer)
    }, 1000)
  })
  onUnmounted(() => clearInterval(timer))
  return { remaining, units }
}