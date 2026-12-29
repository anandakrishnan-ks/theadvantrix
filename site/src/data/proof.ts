/**
 * Statistics and client words.
 * Items with `sample: true` are PLACEHOLDERS. Replace them with real numbers and
 * real, approved client quotes before launch, then set `sample: false`
 * (or remove the flag). They show a "Sample" badge while SHOW_SAMPLE_BADGES is on.
 */
export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  pad?: number;
  label: string;
  note: string;
  sample?: boolean;
}

export const stats: Stat[] = [
  { value: 8, pad: 2, label: 'Disciplines', note: 'under one roof — strategy to code', sample: false },
  { value: 5, pad: 2, label: 'Brands', note: 'we are building right now', sample: false },
  { value: 4, pad: 2, label: 'Founders', note: 'working on every project, personally', sample: false },
  { value: 1, pad: 2, label: 'Working day', note: 'to reply to every enquiry', sample: false },
  { value: 120, suffix: '+', label: 'Creatives / month', note: 'posts, reels and ads shipped', sample: true },
  { value: 3.4, suffix: '×', label: 'Avg. ROAS', note: 'across paid campaigns', sample: true },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  service: string;
  sample?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'They took our logo, our website and our launch campaign and made them feel like one brand for the first time. One team, one call, no chasing three vendors.',
    name: 'Client name',
    role: 'Founder',
    company: 'Company name',
    service: 'Brand identity & website',
    sample: true,
  },
  {
    quote:
      'Bookings, reminders and review requests now run on their own. Our front desk got hours back every week, and our reviews doubled without us asking twice.',
    name: 'Client name',
    role: 'Operations lead',
    company: 'Company name',
    service: 'AI integration',
    sample: true,
  },
  {
    quote:
      'The film they produced with SAN Media is the best thing we have put out. It was planned around one idea and cut for every screen we needed.',
    name: 'Client name',
    role: 'Marketing head',
    company: 'Company name',
    service: 'Video production',
    sample: true,
  },
];
