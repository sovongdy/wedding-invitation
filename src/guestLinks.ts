import { wedding } from './data/wedding'
import { copyText } from './utils/clipboard'
import './styles/main.css'
import './styles/guest-links.css'

const form = document.querySelector<HTMLFormElement>('#guest-form')!
const name = document.querySelector<HTMLInputElement>('#guest-name')!
const result = document.querySelector<HTMLElement>('#guest-result')!
const link = document.querySelector<HTMLInputElement>('#invitation-link')!
const preview = document.querySelector<HTMLAnchorElement>('#preview-link')!
const status = document.querySelector<HTMLElement>('#copy-status')!

form.addEventListener('submit', event => {
  event.preventDefault()
  const guest = name.value.trim()
  if (!guest) {
    name.setCustomValidity('Enter a guest name.')
    name.reportValidity()
    return
  }
  const url = new URL('/', wedding.social.domain)
  url.searchParams.set('guest', guest)
  link.value = url.href
  preview.href = url.href
  result.hidden = false
  link.select()
})

name.addEventListener('input', () => {
  name.setCustomValidity('')
  result.hidden = true
  status.textContent = ''
})

document.querySelector('#copy-link')?.addEventListener('click', async () => {
  if (await copyText(link.value)) status.textContent = 'Link copied.'
  else {
    link.select()
    status.textContent = 'Select and copy the invitation link.'
  }
})
