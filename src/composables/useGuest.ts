export function useGuest(search = window.location.search) {
  const name = new URLSearchParams(search).get('guest') ?? ''
  return Array.from(name.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim()).slice(0, 120).join('')
}