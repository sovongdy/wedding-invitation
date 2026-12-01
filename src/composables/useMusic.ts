import { onUnmounted, ref } from 'vue'

export function useMusic(src: string | undefined, volume: number) {
  const playing = ref(false)
  const error = ref(false)
  let audio: HTMLAudioElement | undefined
  let pending = false
  function savePreference(value: string) {
    try { sessionStorage.setItem('wedding-music', value) } catch { /* Storage can be unavailable. */ }
  }
  function preference() {
    try { return sessionStorage.getItem('wedding-music') } catch { return null }
  }
  async function play() {
    if (!src || pending) return
    pending = true
    error.value = false
    if (!audio) {
      audio = new Audio(src)
      audio.loop = true
      audio.volume = Math.min(1, Math.max(0, volume))
      audio.onplaying = () => { playing.value = true }
      audio.onpause = () => { playing.value = false }
      audio.onerror = () => { error.value = true; playing.value = false }
    }
    try { await audio.play(); savePreference('on') }
    catch { error.value = true }
    finally { pending = false }
  }
  function toggle() {
    if (playing.value) { audio?.pause(); savePreference('off') }
    else void play()
  }
  onUnmounted(() => {
    if (!audio) return
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  })
  return { playing, error, play, toggle, preference }
}