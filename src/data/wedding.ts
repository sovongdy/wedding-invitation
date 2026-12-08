import type { Wedding } from '../types/wedding.ts'

export const wedding: Wedding = {
  groom: {
    name: 'មួន សុវ៉ង់ឌី', latin: 'Sovongdy', parent: ['ទុយ​ សុភាត់', 'ប៊ូ បូរី'], title:['លោក','លោកស្រី'],
    portrait: { src: '/assets/images/couple/groom.jpg', alt: 'រូបថតកូនប្រុស មួន សុវ៉ង់ឌី', width: 626, height: 960 },
  },
  bride: {
    name: 'ស៊ី សុគន្ធវត្តី', latin: 'Sokunvotey', parent: ['ស៊ី នួន', 'ផាត់ សុគន្ធ'],title:['លោក','លោកស្រី'],
    portrait: { src: '/assets/images/couple/bride.jpg', alt: 'រូបថតកូនស្រី ស៊ី សុគន្ធវត្តី', width: 736, height: 1104 },
  },
  title: 'សិរីមង្គលអាពាហ៍ពិពាហ៍',
  date: '2027-10-22',
  time: '07:00',
  timeZone: 'Asia/Phnom_Penh',
  monogram: 'S & V',
  subtitle: 'ដោយក្តីស្រឡាញ់ យើងខ្ញុំសូមចែករំលែកថ្ងៃដ៏ពិសេសនេះជាមួយលោកអ្នក',
  invitation: 'សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្ត អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តី ជ័យមង្គល ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ។',
  invitationClosing: 'វត្តមានរបស់លោកអ្នកជាកិត្តិយសដ៏ឧត្តុង្គឧត្តមចំពោះយើងខ្ញុំ។ សូមអរគុណ!',
  thankYou: 'យើងខ្ញុំជាមាតាបិតាទាំងសងខាង ព្រមទាំងកូនប្រុស និងកូនស្រី សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះភ្ញៀវកិត្តិយសទាំងអស់ ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃអញ្ជើញចូលរួម និងប្រសិទ្ធពរជ័យក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ។ សូមជូនពរលោកអ្នក និងក្រុមគ្រួសារ ឱ្យជួបប្រទះតែសេចក្តីសុខ សុភមង្គល និងសំណាងល្អជានិច្ច។',
  closingApology: 'យើងខ្ញុំសូមមេត្តាអភ័យទោសចំពោះរាល់កំហុសឆ្គង ឬការខ្វះខាតណាមួយក្នុងការអញ្ជើញ ការរៀបចំពិធី និងការទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស។ សូមលោកអ្នកមេត្តាយោគយល់ និងអធ្យាស្រ័យដោយក្តីអនុគ្រោះ។',
  hero: { src: '/assets/images/couple/hero.png', alt: 'គូស្វាមីភរិយាក្នុងសម្លៀកបំពាក់ប្រពៃណីនៅប្រាសាទអង្គរវត្ត', width: 474, height: 710 },
  venue: {
    mapsUrl: 'https://maps.app.goo.gl/VgHPCuMGA7nggQre8',
    name: 'PH Grand Hall (Platinum Room)',
    address: 'បុរី​​ ប៉េង​ ហួត (បឹងស្នោរ)',
    photo: { src: '/assets/images/venue/ph-grand-hall.jpg', alt: 'រូបគំនូរទិដ្ឋភាពអគារ PH Grand Hall', width: 750, height: 440 },
  },
  // Times are local to the wedding venue and stored in 24-hour format.
  agenda: [
    { time: '07:00', icon: 'procession', name: 'ពិធីហែជំនូនកំណត់ចូលរោងជ័យ' },
    { time: '07:30', icon: 'breakfast', name: 'អញ្ជីញភ្ញៀវពិសារអាហារពេលព្រឹក' },
    { time: '08:00', icon: 'rings', name: 'ពិធីរៀបរាប់ផ្លែឈើនិងបំពាក់ចិញ្ចៀន' },
    { time: '09:00', icon: 'blessing', name: 'ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត' },
    { time: '10:00', icon: 'haircut', name: 'ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស និងកូនស្រី' },
    { time: '11:00', icon: 'wrist-tying', name: 'ពិធីសំពះផ្ទឹម បង្វិលពពិល និងសែនចងដៃ' },
    { time: '12:00', icon: 'lunch', period: 'ថ្ងៃត្រង់', name: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់' },
    { time: '17:00', icon: 'reception', period: 'ល្ងាច', name: 'អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ' },
  ],
  gallery: [
    { src: '/assets/images/gallery/1.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី១', width: 474, height: 710 },
    { src: '/assets/images/gallery/2.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី២', width: 640, height: 960 },
    { src: '/assets/images/gallery/3.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី៣', width: 800, height: 1200 },
    { src: '/assets/images/gallery/1.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី១', width: 474, height: 710 },
    { src: '/assets/images/gallery/2.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី២', width: 640, height: 960 },
    { src: '/assets/images/gallery/3.jpg', alt: 'រូបថតមុនពិធីអាពាហ៍ពិពាហ៍ ទី៣', width: 800, height: 1200 },
  ],
  gifts: [
    { bank: 'KHQR', holder: 'Si Sokunvotey',account: '000 391 889', qr: '/assets/images/qr/qr.jpg' },
  ],
  music: { volume: 0.35, playOnOpen: false },
  rsvp: { endpoint: 'https://formspree.io/f/xpprwywa' },
  social: {
    domain: 'https://dyteywedding.moun.live',
    description: 'សូមគោរពអញ្ជើញចូលរួមពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ សុវ៉ង់ឌី និង វត្តី នៅ PH Grand Hall។',
    image: '/assets/images/social.png',
    imageAlt: 'ធៀបអាពាហ៍ពិពាហ៍ សុវ៉ង់ឌី និង វត្តី',
    index: false,
  },
}
