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

export const BUSINESS_TYPES = [
  'Cafés', 'Bakeries', 'Barbers', 'Hair salons', 'Nail studios', 'Gyms',
  'Ice cream parlours', 'Juice bars', 'Florists', 'Pizzerias', 'Lunchrooms', 'Beauty clinics',
]

export const STORY_STEPS = [
  {
    eyebrow: '01 · Scan',
    title: 'They scan your QR at the counter.',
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

export const CARD_IMAGES = [
  { src: '/01-cafe.png', alt: 'Café Bloom stamp card' },
  { src: '/02-barber.png', alt: 'Barber stamp card' },
  { src: '/03-bakery.png', alt: 'Bakery stamp card' },
  { src: '/04-gym.png', alt: 'Gym stamp card' },
  { src: '/05-salon.png', alt: 'Salon stamp card' },
  { src: '/06-pizza.png', alt: 'Pizzeria stamp card' },
  { src: '/07-juice.png', alt: 'Juice bar stamp card' },
  { src: '/08-florist.png', alt: 'Florist stamp card' },
  { src: '/09-nails.png', alt: 'Nail studio stamp card' },
  { src: '/10-gelato.png', alt: 'Gelato stamp card' },
]

// "What people collect" carousel. `design` mirrors the product's card
// template for that trade; `tint` is the panel behind each card, chosen to
// contrast with the card's own background colour; `light` marks
// panels that need dark text. Copy is illustrative of how each kind of
// business would use a card, not a quote from a customer.
export const COLLECT_SLIDES = [
  { label: 'Cafés', design: { bg: '#14271C', fg: '#FFFFFF', filled: '#C8A24A', icon: 'cup' } as PassDesign, total: 6, filled: 4, strip: '/strips/cafe-bloom.jpg', tint: '#C9B48E', light: true, title: 'The morning regular', body: 'Six coffees in, the next one’s on you. The card fills itself every time they order.', pill: 'Café Bloom · 4 of 6', reward: 'Free coffee' },
  { label: 'Barbers', design: { bg: '#1C1C1E', fg: '#F2F2F2', filled: '#B0B5BD', icon: 'scissors', badge: 'outline' } as PassDesign, total: 5, filled: 3, tint: '#8C7A66', light: false, title: 'Every fresh cut', body: 'Five visits, the sixth is on the house. A reason to book with you again instead of the shop next door.', pill: 'The Barbers · 3 of 5', reward: 'Free cut' },
  { label: 'Bakeries', design: { bg: '#7A4A24', fg: '#FFF6E8', filled: '#F0C987', icon: 'sparkle' } as PassDesign, total: 5, filled: 2, tint: '#2F4A3A', light: false, title: 'Saturday pastries', body: 'Croissants on the way to the market, a free one on the sixth visit.', pill: 'Bake Haus · 2 of 5', reward: 'Free pastry' },
  { label: 'Gyms', design: { bg: '#141619', fg: '#FFFFFF', filled: '#FF5C28', icon: 'dumbbell' } as PassDesign, total: 5, filled: 4, tint: '#9DB0BF', light: true, title: 'Keep the streak', body: 'Reward the sessions, not just the sign-up. Members see their progress every time they open their wallet.', pill: 'Verve Gym · 4 of 5', reward: 'Free PT session' },
  { label: 'Salons', design: { bg: '#3B2436', fg: '#FBF2F7', filled: '#D9A3B8', icon: 'scissors' } as PassDesign, total: 5, filled: 3, tint: '#C7A9B8', light: true, title: 'Treat yourself, again', body: 'A little extra on their sixth visit keeps them in your chair, not someone else’s.', pill: 'Lumière Salon · 3 of 5', reward: 'Free add-on' },
  { label: 'Pizzerias', design: { bg: '#1B1D2A', fg: '#F4F1EA', filled: '#D4AF6A', icon: 'star', badge: 'outline' } as PassDesign, total: 5, filled: 3, tint: '#D8A47F', light: true, title: 'Friday night slices', body: 'Every pizza earns a stamp. Five in, and the next slice is on you.', pill: 'Forno · 3 of 5', reward: 'Free margherita' },
  { label: 'Juice bars', design: { bg: '#0E5C4A', fg: '#F2FFF9', filled: '#7BE495', icon: 'droplet' } as PassDesign, total: 5, filled: 3, tint: '#A9C7A0', light: true, title: 'After the workout', body: 'A stamp with every cold-press. The card lives right next to their gym pass.', pill: 'Press Juicery · 3 of 5', reward: 'Free blend' },
  { label: 'Florists', design: { bg: '#1E3A2B', fg: '#F6FFF9', filled: '#F2789F', icon: 'flower' } as PassDesign, total: 6, filled: 4, tint: '#5B3A44', light: false, title: 'Flowers on Fridays', body: 'Weekly bouquet buyers become your best regulars. Thank them on their sixth bunch.', pill: 'Wild Stem · 4 of 6', reward: 'Free bouquet' },
  { label: 'Nail studios', design: { bg: '#F6E7EC', fg: '#4A2638', filled: '#C2185B', icon: 'sparkle' } as PassDesign, total: 5, filled: 2, tint: '#B8C4CF', light: true, title: 'Fresh set, fresh stamp', body: 'Every appointment counts towards a treat they’ll actually come back for.', pill: 'The Nail Room · 2 of 5', reward: 'Free nail art' },
  { label: 'Gelato', design: { bg: '#F3D9E3', fg: '#4A2B38', filled: '#E36588', icon: 'heart' } as PassDesign, total: 5, filled: 4, tint: '#2E4B3E', light: false, title: 'Summer, scoop by scoop', body: 'A stamp per cone all season long. Collect five and a scoop is on the house.', pill: 'Gelato Bianco · 4 of 5', reward: 'Free scoop' },
]
