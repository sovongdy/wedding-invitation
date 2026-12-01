import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wedding } from '../src/data/wedding.ts'
import { khmerDate, invitationTime, weddingInstant } from '../src/utils/dateFormatter.ts'
import { useGuest } from '../src/composables/useGuest.ts'

test('the countdown targets 7 AM in Phnom Penh independently of the guest time zone', () => {
  const instant = weddingInstant(wedding.date, wedding.time, wedding.timeZone)
  assert.equal(new Date(instant).toISOString(), '2027-10-22T00:00:00.000Z')
})
test('the date and time render in Khmer', () => {
  assert.equal(khmerDate(wedding.date), 'ថ្ងៃទី២២ ខែតុលា ឆ្នាំ២០២៧')
  assert.equal(invitationTime(wedding.time), 'ម៉ោង ៧:០០ ព្រឹក')
})
test('guest names are decoded once, trimmed and kept as text', () => {
  assert.equal(useGuest('?guest=' + encodeURIComponent('  សួស្តី Guest  ')), 'សួស្តី Guest')
  assert.equal(useGuest('?guest=%253Cscript%253E'), '%3Cscript%3E')
  assert.equal(useGuest('?guest=%3Cimg%3E'), '<img>')
  assert.equal(useGuest('?guest=%00%0A'), '')
  assert.equal(useGuest('?guest=' + 'x'.repeat(130)).length, 120)
  assert.equal(useGuest(''), '')
})