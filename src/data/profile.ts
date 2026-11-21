/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Riemeiereyoung V. Lumapay',
  firstName: 'Riem',
  handle: 'AI Video Ads · Sales Funnels · AI Agents & Automation',
  role: 'AI Video Creator & Marketing Strategist',
  avatarSrc: '/riem-portrait-suit.png',
  verifiedLabel: 'Portfolio profile',
  email: 'riemeiereyoung20@gmail.com',
  location: 'Cebu, Philippines',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: '1 year', label: 'Funnel Design', Icon: Briefcase },
    { value: '6 months', label: 'HighLevel CRM, Automation & AI Automation', Icon: SealCheck },
    { value: '3 years', label: 'Amazon / VA', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'More time for your vision.', line2: 'Less time on repetition.' },
  hero: {
    body: 'I combine AI video creation with marketing strategy to help your brand reach the right people and turn interest into sales. From audience-focused ads to sales funnels, AI agents, and automated follow-up, I build a clear path from the first view to the next step.',
    portraitSrc: '/riem-portrait-suit.png',
    portraitAlt: 'Riemeiereyoung V. Lumapay',
  },
  socials: [
    { label: 'Project portfolio on Google Drive', href: 'https://drive.google.com/drive/folders/17AuRvto-oqrAgaaXED7a20bb4FQP2ToT?usp=sharing', iconPath: '/icons/googleworkspace.svg' },
  ],
}
