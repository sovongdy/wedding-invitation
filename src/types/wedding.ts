export interface Photo {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}
export interface Person {
  name: string
  latin: string
  parent: string[]
  title: string[]
  portrait?: Photo
}
export type CeremonyIcon = 'procession' | 'breakfast' | 'rings' | 'blessing' | 'haircut' | 'wrist-tying' | 'lunch' | 'reception'

export interface Ceremony {
  time: string
  icon?: CeremonyIcon
  period?: string
  name: string
  description?: string
}
export interface Gift {
  bank: 'ABA Bank' | 'ACLEDA Bank' | 'KHQR'
  holder: string
  account?: string
  qr?: string
}
export interface Wedding {
  groom: Person
  bride: Person
  title: string
  date: string
  time: string
  timeZone: string
  monogram: string
  subtitle: string
  invitation: string
  invitationClosing: string
  thankYou: string
  closingApology: string
  hero?: Photo
  closingPhoto?: Photo
  venue: { name: string; address: string; mapsUrl?: string; embedUrl?: string; photo?: Photo }
  agenda: Ceremony[]
  gallery: Photo[]
  contact?: { label: string; url: string }
  gifts: Gift[]
  music: { src?: string; volume: number; playOnOpen: boolean }
  rsvp: { endpoint?: string }
  social: { domain: string; description: string; image: string; imageAlt: string; index: boolean }
}
