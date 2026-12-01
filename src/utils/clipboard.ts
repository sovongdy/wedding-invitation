export async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch {
      // The browser may deny clipboard permission.
    }
  }
  const active = document.activeElement
  const field = document.createElement('textarea')
  field.value = value
  field.readOnly = true
  field.style.cssText = 'position:fixed;opacity:0;inset:0 auto auto 0'
  const container = active?.closest('dialog[open]') ?? document.body
  container.append(field)
  field.select()
  let copied = false
  try { copied = document.execCommand('copy') } catch { /* Clipboard unavailable. */ }
  field.remove()
  if (active instanceof HTMLElement) active.focus()
  return copied
}