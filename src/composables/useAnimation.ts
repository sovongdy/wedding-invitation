import { nextTick, onMounted, onUnmounted, watch, type Ref } from 'vue'

export function useAnimation(opened: Ref<boolean>) {
  let context: { revert: () => void } | undefined
  let exitTween: { kill: () => void } | undefined
  let generation = 0
  let animation: typeof import('gsap')['gsap'] | undefined

  async function reveal() {
    const run = ++generation
    await nextTick()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    try {
      const { gsap } = await import('gsap')
      const scroll = opened.value ? await import('gsap/ScrollTrigger') : undefined
      if (run !== generation) return
      animation = gsap
      context?.revert()
      if (scroll) gsap.registerPlugin(scroll.ScrollTrigger)
      context = gsap.context(() => {
        if (!opened.value) {
          gsap.from('.cover-top, .cover-eyebrow, #cover-title, .cover-names, .cover-date, .cover-guest, .cover-open', {
            opacity: 0, y: 10, duration: 0.65, stagger: 0.075, clearProps: 'all',
          })
          gsap.from('.cover-card .frame-corner', { opacity: 0, duration: 1, stagger: 0.08, clearProps: 'all' })
          return
        }
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
          if (!element.getClientRects().length) return
          gsap.from(element, {
            y: 18, opacity: 0.15, duration: 0.7, clearProps: 'all',
            scrollTrigger: { trigger: element, start: 'top 94%', once: true },
          })
        })
        gsap.to('.hero-lotus', { y: 16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      })
    } catch {
      context?.revert()
    }
  }

  function dismiss(done: () => void) {
    if (!animation || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return }
    exitTween = animation.to('.cover-card', { opacity: 0, y: -12, duration: 0.28, onComplete: done })
  }
  onMounted(reveal)
  watch(opened, reveal)
  onUnmounted(() => { generation++; exitTween?.kill(); context?.revert() })
  return { dismiss }
}
