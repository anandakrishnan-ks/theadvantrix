/**
 * Business facts. Everything here comes from the existing Advantrix site,
 * except values flagged `sample: true`, which are placeholders to replace
 * before launch (they render with a visible "Sample" badge while
 * SHOW_SAMPLE_BADGES is true).
 */
export const SHOW_SAMPLE_BADGES = true;

export const site = {
  name: 'The Advantrix',
  shortName: 'Advantrix',
  url: 'https://www.theadvantrix.com',
  tagline: 'We make every second count.',
  description:
    'The Advantrix is a digital marketing agency in Thiruvananthapuram — branding, video production, performance marketing, SEO, social media, AI integration and website development, engineered by one team.',
  email: 'hello@theadvantrix.com',
  phone: { display: '+91 94966 98703', href: 'tel:+919496698703', e164: '+919496698703', sample: false },
  whatsapp: { href: 'https://wa.me/919496698703', sample: false },
  location: {
    city: 'Thiruvananthapuram',
    region: 'Kerala',
    country: 'India',
    coords: '8.5241° N, 76.9366° E',
    timezone: 'IST · UTC+05:30',
  },
  founded: 'Est. 2025',
  replyPromise: 'We reply within one working day.',
  partner: { name: 'SAN Media Company', url: 'https://sanmediacompany.in/', city: 'Thiruvananthapuram' },
  socials: [
    { label: 'Instagram', short: 'IG', url: '', sample: true },
    { label: 'LinkedIn', short: 'IN', url: '', sample: true },
    { label: 'YouTube', short: 'YT', url: '', sample: true },
    { label: 'WhatsApp', short: 'WA', url: 'https://wa.me/919496698703', sample: false },
  ],
  /** Optional form endpoint (Formspree, Getform, your API). Empty = compose an email instead. */
  contactEndpoint: '',
} as const;

export const founders = [
  { name: 'Abishek', role: 'Co-Founder & CEO', initials: 'AB' },
  { name: 'Anandakrishnan', role: 'Co-Founder & Operations Manager', initials: 'AK' },
  { name: 'Jino Joy', role: 'Co-Founder & Creative Head', initials: 'JJ' },
  { name: 'Sajini', role: 'Co-Founder & HR', initials: 'SJ' },
] as const;

export const values = [
  { title: 'Craft first', body: 'Every pixel and every frame is considered. Nothing ships because it is “good enough”.' },
  { title: 'Honest numbers', body: 'We report what moves your business — enquiries, sales, reach that converts — not vanity metrics.' },
  { title: 'One team', body: 'Strategy, design, film and code in the same room. From idea to launch, no hand-offs.' },
] as const;

export const navigation = [
  { label: 'Home', to: '/', media: 'site/hero-loop' },
  { label: 'Services', to: '/services', media: 'services/brand-identity' },
  { label: 'Work', to: '/work', media: 'projects/starglass/sg-hero' },
  { label: 'Production', to: '/production', media: 'production/sm-production' },
  { label: 'About', to: '/about', media: 'generated/slabs-wide' },
  { label: 'Contact', to: '/contact', media: 'generated/corridor' },
] as const;
