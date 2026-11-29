// Copy and configuration for the 2026 redesign.
//
// Every feature listed here exists in the product today (checked against
// OnUsClub-backend/FEATURES.md and HANDOVER-SETUP.md). The previous site
// advertised nearby-location alerts, anniversary rewards and gift cards, none
// of which exist, plus uncited "5× more reviews" style statistics. Keep it that
// way: a claim goes on this page only once it ships.

import type { PassDesign } from '@/components/site/WalletPass'

export const APP_URL = 'https://app.onusclub.com'
export const SIGNUP_URL = `${APP_URL}/signup`
export const LOGIN_URL = `${APP_URL}/login`

export const NAV_LINKS = [
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

// Phone-mockup videos. Drop screen recordings (portrait, roughly 9:19.5,
// H.264 .mp4, muted, under ~4 MB) into /public/videos and set `src` here.
// While `src` is null the mockup renders an animated, code-drawn screen
// instead, so the page never shows an empty phone.
export const VIDEOS: Record<'signup' | 'wallet' | 'scanner', { src: string | null; poster?: string }> = {
  signup: { src: null },
  wallet: { src: null },
  scanner: { src: null },
}

export const STORY_STEPS = [
  {
    eyebrow: '01 · Scan',
    title: 'Customers scan your QR at the counter.',
    body: 'A short form, thirty seconds. No app to download and no account to create.',
  },
  {
    eyebrow: '02 · Save',
    title: 'The card drops into their wallet.',
    body: 'Apple Wallet or Google Wallet, right next to their boarding passes. Always on them, never lost.',
  },
  {
    eyebrow: '03 · Stamp',
    title: 'Your staff scan it. The stamp adds itself.',
    body: 'Point any phone or laptop at the QR on their wallet card. The stamp is added automatically and their card updates within seconds.',
  },
  {
    eyebrow: '04 · Reward',
    title: 'Reward earned. They’ll be back.',
    body: 'A lock-screen message tells them the reward is ready, and gives them a reason to come back.',
  },
]

export const FEATURES = [
  {
    key: 'wallet',
    title: 'Lives in Apple & Google Wallet',
    body: 'A real wallet pass with your name and reward on it. It updates itself every time they visit.',
  },
  {
    key: 'messages',
    title: 'Messages on the lock screen',
    body: 'Send an offer to every customer at once, wish them a happy birthday, or nudge the ones you haven’t seen in a month.',
  },
  {
    key: 'scan',
    title: 'Scan once, stamp added',
    body: 'Staff scan the QR on the customer’s wallet card and the stamp is added automatically. No extra hardware, no typing, no slowing down the queue.',
  },
  {
    key: 'fair',
    title: 'Nobody can game the card',
    body: 'One stamp per card per day, enforced automatically. Your staff never have to police it.',
  },
  {
    key: 'points',
    title: 'Stamps or points',
    body: '“Buy 6, get 1 free” or “1 point per euro”. Pick the card that fits how you sell.',
  },
  {
    // Shipped Day 24 (proximity notifications): up to 10 shop locations feed
    // the OS-level geofence on both wallets.
    key: 'nearby',
    title: 'A nudge when they walk past',
    body: 'Add your shop’s location and their card pops up on the lock screen when they’re nearby. Nothing for them to switch on.',
  },
  {
    key: 'team',
    title: 'Logins for your whole team',
    body: 'Every barista gets their own account, so nobody shares a password between shifts.',
  },
]

export const SETUP_STEPS = [
  { n: '1', title: 'Create your card', body: 'Pick stamps or points, set the reward, add your logo and colours.' },
  { n: '2', title: 'Put the QR on the counter', body: 'Print your signup QR. Customers scan it and join in seconds.' },
  { n: '3', title: 'Start stamping', body: 'Scan the QR on their wallet card. The stamp adds itself.' },
]

export const PRICING = {
  monthly: 30,
  yearlyPerMonth: 25,
  yearlyTotal: 300,
  included: [
    'Unlimited customers and cards',
    'Apple Wallet & Google Wallet passes',
    'Your logo, colours and reward',
    'Staff scanner on any phone or laptop',
    'Lock-screen messages and broadcasts',
    'Birthday and “we miss you” messages',
    'Nearby alerts on the lock screen',
    'Team accounts',
    'Your customer list, always yours',
  ],
}

export const FAQS = [
  {
    q: 'Do my customers need to download an app?',
    a: 'No, and that’s the point. Customers scan a QR code and the card is added straight to Apple Wallet or Google Wallet. Nothing to install, no account to create.',
  },
  {
    q: 'Which phones does it work on?',
    a: 'Any iPhone with Apple Wallet and any Android phone with Google Wallet. That covers practically every smartphone your customers carry.',
  },
  {
    q: 'How long does setup take?',
    a: 'About ten minutes. Sign up, set your reward, add your logo and print your QR code. Your first customer can join the same day.',
  },
  {
    q: 'How do I add stamps at the counter?',
    a: 'Open the OnUsClub scanner on any phone, tablet or laptop and scan the QR on the customer’s wallet card. The stamp is added automatically and their card updates on their phone within seconds.',
  },
  {
    q: 'What happens after the 3-month intro period?',
    a: 'Your first 3 months are €18/month, then your plan continues at €30/month. You can switch to yearly (€300/year) at any time. We’ll remind you before anything changes.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes. Monthly plans can be cancelled any time without a penalty. Yearly plans are billed annually; if you cancel mid-year you keep access until the period ends.',
  },
  {
    q: 'Can I use OnUsClub across multiple locations?',
    a: 'The current plan covers one location. Multi-location support is on the roadmap. Get in touch and we’ll let you know when it’s ready.',
  },
  {
    q: 'Who owns my customer data?',
    a: 'You do, always. Every customer who joins is yours. We never sell or share your data with third parties.',
  },
]

// Card-template showcase. Each design is one of the product's 24 presets
// (OnUsClub-backend/packages/shared/src/card-templates.ts), so these are
// cards a café can actually create today. Business names are examples.
// Strip photos are free Unsplash images; see public/strips/CREDITS.md.
export const TEMPLATE_SHOWCASE: { name: string; strip: string; reward: string; member: string; total: number; filled: number; design: PassDesign }[] = [
  { name: 'Koffie & Co', strip: '/strips/koffie.jpg', reward: 'Free cappuccino', member: 'Lotte', total: 6, filled: 4, design: { bg: '#2E1C12', fg: '#F5EFE6', filled: '#C8A24A', icon: 'cup' } },
  { name: 'The Barbers', strip: '/strips/barber.jpg', reward: 'Free cut', member: 'Daan', total: 5, filled: 3, design: { bg: '#1C1C1E', fg: '#F2F2F2', filled: '#B0B5BD', icon: 'scissors', badge: 'outline' } },
  { name: 'Gelato Bianco', strip: '/strips/gelato.jpg', reward: 'Free scoop', member: 'Sara', total: 5, filled: 4, design: { bg: '#F3D9E3', fg: '#4A2B38', filled: '#E36588', icon: 'heart', patternOpacity: 0.18 } },
  { name: 'Verve Gym', strip: '/strips/gym.jpg', reward: 'Free PT session', member: 'Noah', total: 5, filled: 4, design: { bg: '#141619', fg: '#FFFFFF', filled: '#FF5C28', icon: 'dumbbell' } },
  { name: 'Bake Haus', strip: '/strips/bakery.jpg', reward: 'Free pastry', member: 'Emma', total: 5, filled: 2, design: { bg: '#7A4A24', fg: '#FFF6E8', filled: '#F0C987', icon: 'sparkle' } },
  { name: 'The Nail Room', strip: '/strips/nails.jpg', reward: 'Free nail art', member: 'Fleur', total: 5, filled: 2, design: { bg: '#F6E7EC', fg: '#4A2638', filled: '#C2185B', icon: 'sparkle', patternOpacity: 0.2 } },
  { name: 'Press Juicery', strip: '/strips/juice.jpg', reward: 'Free blend', member: 'Milan', total: 5, filled: 3, design: { bg: '#0E5C4A', fg: '#F2FFF9', filled: '#7BE495', icon: 'droplet', patternOpacity: 0.16 } },
  { name: 'Wild Stem', strip: '/strips/flowers.jpg', reward: 'Free bouquet', member: 'Julia', total: 6, filled: 4, design: { bg: '#1E3A2B', fg: '#F6FFF9', filled: '#F2789F', icon: 'flower', patternOpacity: 0.15 } },
  { name: 'Pootjes', strip: '/strips/pets.jpg', reward: 'Free treat bag', member: 'Sem', total: 6, filled: 3, design: { bg: '#26384A', fg: '#F2F8FF', filled: '#F5A623', icon: 'paw' } },
  { name: 'Lumière Salon', strip: '/strips/salon.jpg', reward: 'Free add-on', member: 'Anna', total: 5, filled: 3, design: { bg: '#3B2436', fg: '#FBF2F7', filled: '#D9A3B8', icon: 'scissors' } },
  { name: 'Cadeautje', strip: '/strips/gifts.jpg', reward: '€5 off', member: 'Tess', total: 6, filled: 5, design: { bg: '#5C1A28', fg: '#FFF4F0', filled: '#E8C46A', icon: 'gift' } },
  { name: 'Forno', strip: '/strips/pizza.jpg', reward: 'Free dessert', member: 'Luuk', total: 5, filled: 3, design: { bg: '#1B1D2A', fg: '#F4F1EA', filled: '#D4AF6A', icon: 'star', badge: 'outline' } },
]

// Customer quotes for the "Don't just take our word for it" section.
//
// 🚨 Real quotes only, from real customers, with their permission to use
// their name, business and photo. Invented testimonials were removed from
// this site in Oct 2026 (EU Unfair Commercial Practices Directive, and they
// put the Google approvals at risk). While this list is empty the section
// does not render in production; the dev preview shows a labelled sample.
export const TESTIMONIALS: {
  quote: string
  name: string
  business: string
  /** Optional, public path to a square photo, e.g. /people/anna.jpg */
  photo?: string
}[] = []
