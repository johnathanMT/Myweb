/**
 * Client / real-world production sites, featured at the top of /projects.
 * Thumbnails are self-hosted WebP captures in public/projects/ (960×600).
 * Stack tags reflect what each site's production bundle actually ships.
 */
export interface ClientProject {
  id: string
  name: string
  /** Native-script name, rendered with lang="my". */
  localName?: string
  url: string
  thumb: string
  kind: string
  description: string
  highlights: string[]
  stack: string[]
  /** Slug of the /projects/:slug case study, when one exists. */
  caseStudy?: string
  /** Text for the outbound button; defaults to "Visit Live Site". */
  liveLabel?: string
  /** Text for the thumbnail badge; defaults to "Live". */
  badge?: string
}

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: 'maydarwe',
    name: 'May Dar We Dumpling Shop',
    localName: 'မေဓါဝီဖက်ထုပ်အိုးကပ်ဆိုင်',
    url: 'https://www.maydarwedumpling.com',
    thumb: 'projects/maydarwe-dumpling.webp',
    kind: 'Restaurant · Yangon',
    description:
      'Brand site for a handmade dumpling house in Yangon — pan-fried dumplings, mala xiang guo and noodles, with ordering by phone, Grab or foodpanda.',
    highlights: ['Bilingual Myanmar / English', 'Menu & story pages', 'Mobile-first ordering'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'i18n'],
    caseStudy: 'may-dar-we',
  },
  {
    id: 'seinpan',
    name: 'Sein Pan Electronic Shop',
    localName: 'ကိုဝင်းနိုင် စိန်ပန်း အီလက်ထရွန်းနစ်',
    url: 'https://www.seinpanelectronic.com',
    thumb: 'projects/sein-pan-electronic.webp',
    kind: 'Electronics repair · since 1989',
    description:
      'Site for a family electronics-repair shop serving Yangon since 1989 — a retro-TV hero, service catalogue, and one-tap calling for repair quotes.',
    highlights: ['Bilingual Myanmar / English', 'Light & dark mode', 'Click-to-call quotes'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'i18n', 'Lucide'],
    caseStudy: 'sein-pan',
  },
  {
    id: 'beanboutique',
    name: 'Bean Boutique Coffee Shop',
    url: 'https://johnathanmt.github.io/bean-boutique-coffee-shop/',
    thumb: 'projects/bean-boutique-coffee.webp',
    kind: 'Coffee shop · Caribbean café',
    description:
      'Shop site for a Caribbean-style coffee house — premium beans, brewing equipment, events and special offers, with a cart and a newsletter sign-up.',
    highlights: ['Hero image carousel', 'Shopping cart', 'Newsletter discount pop-up'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    caseStudy: 'bean-boutique',
  },
  {
    id: 'official',
    name: 'The Mysterious Odyssey of Ko Myo Thant',
    url: 'https://myothantnaing.com',
    thumb: 'projects/myothantnaing-official.webp',
    kind: 'Personal site · Photo journey',
    description:
      'My official website — a life told in photographs across four chapters: Adventure, Art, Tech and Fortune, opened from an interactive leather-bound book.',
    highlights: ['Interactive book-cover intro', 'English / Myanmar', 'Four photo chapters'],
    stack: ['Next.js', 'React', 'React Three Fiber', 'Cloudinary'],
    caseStudy: 'mysterious-odyssey',
  },
  {
    id: 'vedin',
    name: 'Vedin — Vedic Astrology Platform',
    url: 'https://bhoneminthikedin.com',
    thumb: 'projects/vedin-site.webp',
    kind: 'Full-stack product · AI · Astrology',
    description:
      'A sidereal astrology platform — precise D1–D60 charts, Vimshottari dasha and Shadbala, with AI-written Burmese readings delivered as PDF reports.',
    highlights: ['5-step Gemini reading pipeline', 'Swiss Ephemeris engine', 'Magazine-style PDF reports'],
    stack: ['React 19', 'ASP.NET Core 8', 'MySQL', 'Google Gemini', 'Docker'],
    caseStudy: 'vedin',
  },
  {
    id: 'linebot',
    name: 'Gemini AI LINE Bot',
    url: 'https://lin.ee/s72ayHD',
    thumb: 'projects/ai-line-bot.webp',
    kind: 'AI assistant · LINE · Agentic AI',
    description:
      'A multilingual AI assistant on LINE that answers questions about my background and work, and can read images — scan the QR code to chat.',
    highlights: ['Google Gemini + Vision', 'Flask webhook server', 'Replies in your language'],
    stack: ['Python', 'Flask', 'Google Gemini', 'LINE Messaging API'],
    caseStudy: 'ai-line-bot',
    liveLabel: 'Chat on LINE',
  },
  {
    id: 'live-sky-clock',
    name: 'Live Sky Clock — Tazaungdaing',
    localName: 'တန်ဆောင်တိုင် မီးထွန်းပွဲတော်',
    url: 'https://github.com/johnathanMT/-live-sky-clock-m5stack_-Tazaungdaing_version',
    thumb: 'projects/live-sky-clock.webp',
    kind: 'IoT · M5Stack · Embedded Python',
    description:
      'An animated desk clock themed on Myanmar’s Festival of Lights. Its sky follows the real sunrise, sunset, moon phase and weather, while fire balloons rise over Thatbyinnyu Temple and the Shwedagon Pagoda.',
    highlights: ['Live Open-Meteo weather', 'Real moon phase + Myanmar calendar', 'About 12 fps target on a low-memory board'],
    stack: ['MicroPython', 'UIFlow2', 'M5Stack Core', 'Open-Meteo API'],
    caseStudy: 'live-sky-clock',
    liveLabel: 'View on GitHub',
    badge: 'Open source',
  },
  {
    id: 'christmas-sky-clock',
    name: 'Christmas Sky Clock',
    url: 'https://github.com/johnathanMT/x_mas_sky_clock',
    thumb: 'projects/christmas-sky-clock.webp',
    kind: 'IoT · M5Stack · Embedded Python',
    description:
      'The December edition of the Live Sky Clock: a pixel-art Christmas town with a decorated tree, Japanese-style winter illuminations and a sleigh on Christmas Eve, all under the real sky and live weather.',
    highlights: ['Lights switch on at real sunset', 'Snow only when it really snows', 'CI with privacy scan + PC simulator'],
    stack: ['MicroPython', 'UIFlow2', 'M5Stack Core', 'Open-Meteo API', 'GitHub Actions'],
    caseStudy: 'christmas-sky-clock',
    liveLabel: 'View on GitHub',
    badge: 'Open source',
  },
]
