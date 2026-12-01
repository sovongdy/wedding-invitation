import { khmerNumbers } from './khmerNumbers.ts'

const months = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ']

export function khmerDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return `ថ្ងៃទី${khmerNumbers(day)} ខែ${months[month - 1]} ឆ្នាំ${khmerNumbers(year)}`
}

export function invitationTime(time: string, period?: string) {
  const [hour, minute] = time.split(':').map(Number)
  return `ម៉ោង ${khmerNumbers(hour % 12 || 12)}:${khmerNumbers(String(minute).padStart(2, '0'))} ${period ?? (hour < 12 ? 'ព្រឹក' : 'រសៀល')}`
}

export function weddingInstant(date: string, time: string, zone: string) {
  const local = Date.parse(`${date}T${time}:00Z`)
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  })
  const parts = Object.fromEntries(formatter.formatToParts(local).map(part => [part.type, part.value]))
  const zoned = Date.parse(`${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`)
  return local - (zoned - local)
}
