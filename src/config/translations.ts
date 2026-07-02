export type Language = 'en' | 'ar'

export interface Translation {
  lang: Language
  dir: 'ltr' | 'rtl'
  pageTitle: string
  metaDescription: string
  heroPrelude: string
  invitationLine: string
  bibleQuote: string
  bibleReference: string
  countdownTitle: string
  countdownUnits: {
    days: string
    hours: string
    minutes: string
    seconds: string
  }
  galleryTitle: string
  photoAlts: [string, string, string]
  detailsTitle: string
  dateLabel: string
  timeLabel: string
  locationLabel: string
  openLocation: string
  closingLine: string
  withLove: string
  date: string
  time: string
  location: string
  address: string
  carouselLabel: string
  photoLabel: (n: number) => string
}

export const translations: Record<Language, Translation> = {
  en: {
    lang: 'en',
    dir: 'ltr',
    pageTitle: 'Wedding Invitation — Kerlos & Christina',
    metaDescription: 'You are cordially invited to celebrate our wedding day.',
    heroPrelude: 'The Wedding of',
    invitationLine:
      'Together with our families, we joyfully invite you to celebrate our wedding day.',
    bibleQuote:
      'So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.',
    bibleReference: '— Matthew 19:6',
    countdownTitle: 'Counting Down To Our Day',
    countdownUnits: {
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    galleryTitle: 'Our Story',
    photoAlts: ['Couple portrait', 'Engagement moment', 'Together'],
    detailsTitle: 'Event Details',
    dateLabel: 'Date',
    timeLabel: 'Time',
    locationLabel: 'Location',
    openLocation: 'Open Location',
    closingLine:
      'We would be honored by your presence as we begin this beautiful new chapter together.',
    withLove: 'With love,',
    date: '18 July 2026',
    time: '8:00 PM',
    location: 'Church of Archangel Michael in Sheraton',
    address:
      '8 Khaled Ibn Al Walid, Sheraton Al Matar, El Nozha, Cairo Governorate 4471141',
    carouselLabel: 'Photo carousel',
    photoLabel: (n) => `Photo ${n}`,
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    pageTitle: 'دعوة زفاف — كيرلس وكريستينا',
    metaDescription: 'يسعدنا دعوتكم للاحتفال بيوم زفافنا.',
    heroPrelude: 'حفل زفاف',
    invitationLine:
      'مع عائلتينا، يسعدنا أن ندعوكم لمشاركتنا فرحة يوم زفافنا.',
    bibleQuote:
      'فَلَيْسَا بَعْدُ اثْنَيْنِ بَلْ جَسَدٌ وَاحِدٌ. فَالَّذِي جَمَعَهُ اللَّهُ لَا يُفَرِّقُهُ إِنْسَانٌ.',
    bibleReference: '— متى ١٩:٦',
    countdownTitle: 'العد التنازلي ليوم زفافنا',
    countdownUnits: {
      days: 'أيام',
      hours: 'ساعات',
      minutes: 'دقائق',
      seconds: 'ثوانٍ',
    },
    galleryTitle: 'قصتنا',
    photoAlts: ['صورة العروسين', 'لحظة الخطوبة', 'معاً'],
    detailsTitle: 'تفاصيل الحفل',
    dateLabel: 'التاريخ',
    timeLabel: 'الوقت',
    locationLabel: 'المكان',
    openLocation: 'فتح الموقع',
    closingLine:
      'يشرّفنا حضوركم معنا في بداية هذا الفصل الجميل من حياتنا.',
    withLove: 'مع حبنا،',
    date: '١٨ يوليو ٢٠٢٦',
    time: '٨:٠٠ مساءً',
    location: 'كنيسة رئيس الملائكة ميخائيل — شيراتون',
    address:
      '٨ شارع خالد بن الوليد، شيراتون المطار، النزهة، محافظة القاهرة',
    carouselLabel: 'عرض الصور',
    photoLabel: (n) => `صورة ${n}`,
  },
}
