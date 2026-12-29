import type { MediaKey } from '@/lib/media';

export type ProjectCategory = 'Branding' | 'Websites' | 'SEO' | 'AI' | 'Social';

export interface Project {
  slug: string;
  index: string;
  client: string;
  sector: string;
  discipline: string;
  headline: string;
  summary: string;
  description: string;
  services: string[];
  categories: ProjectCategory[];
  live?: string;
  cover?: MediaKey;
  logo?: MediaKey;
  /** Logo artwork is light (needs a dark plate) or dark (needs a light plate). */
  logoTone?: 'light' | 'dark';
  /** Text lockup for clients without a logo file. */
  wordmark?: string;
  gallery: MediaKey[];
  /** For projects without photography: what we set up, shown as an animated flow. */
  flow?: { title: string; steps: string[] };
  accent: string;
}

export const projects: Project[] = [
  {
    slug: 'starglass',
    index: '01',
    client: 'Star Glass House',
    sector: 'Premium glass, plywood & hardware',
    discipline: 'Brand identity & web design',
    headline: 'A clear identity, carried everywhere.',
    summary: 'A new mark for a glass and interiors supplier, carried from visiting cards to the website.',
    description:
      'We designed the Star Glass House logo, their visiting cards and the website — one consistent brand from the first handshake to the first click, showcasing glass, plywood, hardware and interiors.',
    services: ['Logo creation', 'Visiting card', 'Website'],
    categories: ['Branding', 'Websites'],
    live: 'https://starglasshouse.com/',
    cover: 'projects/starglass/sg-hero',
    logo: 'projects/starglass/logo-starglass',
    gallery: [
      'projects/starglass/sg-glass',
      'projects/starglass/sg-interior',
      'projects/starglass/sg-kitchen',
      'projects/starglass/sg-plywood',
      'projects/starglass/sg-hardware',
      'projects/starglass/sg-p2',
    ],
    accent: '#8a5a34',
  },
  {
    slug: 'exotica',
    index: '02',
    client: 'Exotica Lifespace',
    sector: 'Construction & interiors, Trivandrum',
    discipline: 'Web development & SEO',
    headline: 'A new home online — and the plumbing behind it.',
    summary: 'A portfolio for a Trivandrum builder and interiors studio, with domain, email and search support.',
    description:
      'For Exotica Lifespace we built the website for their residential, villa and commercial projects, transferred their domain safely, set up and support their business mail, and run SEO to grow organic enquiries.',
    services: ['Website', 'Domain transfer', 'Mail support', 'SEO'],
    categories: ['Websites', 'SEO'],
    live: 'https://exoticalifespace.com/',
    cover: 'projects/exotica/ex-detour2',
    wordmark: 'Exotica Lifespace',
    gallery: [
      'projects/exotica/ex-rome',
      'projects/exotica/ex-detour18',
      'projects/exotica/ex-lakeview',
      'projects/exotica/ex-detour11',
      'projects/exotica/ex-rome4',
      'projects/exotica/ex-detour14',
      'projects/exotica/ex-rome2',
    ],
    accent: '#3f5a3a',
  },
  {
    slug: 'creatov',
    index: '03',
    client: 'Creatov Engineering',
    sector: 'Building, architecture & structural engineering',
    discipline: 'Website development',
    headline: 'A digital front door for engineers.',
    summary: 'A launch site built to grow into a portfolio of architecture and structural engineering projects.',
    description:
      'We developed the Creatov website — clean, fast and ready to grow from launch page to full portfolio of building, architecture and structural work.',
    services: ['Website development'],
    categories: ['Websites'],
    live: 'https://www.creatovec.com/',
    cover: 'projects/creatov/cr-architecture',
    logo: 'projects/creatov/logo-creatov',
    gallery: [],
    accent: '#6b6b6b',
  },
  {
    slug: 'fair',
    index: '04',
    client: 'Fair Salon Spa',
    sector: 'Salon & spa',
    discipline: 'AI automation',
    headline: 'AI that runs the busywork.',
    summary: 'Booking, reminder and review automations, plus an AI content workflow.',
    description:
      'We set up AI automations that handle bookings, reminders and review requests, and an AI content workflow that turns one idea into ready-to-post captions and creatives.',
    services: ['AI automation', 'AI content creation'],
    categories: ['AI'],
    logo: 'projects/fair/logo-fair',
    logoTone: 'light',
    gallery: [],
    flow: {
      title: 'What we set up',
      steps: [
        'New booking arrives',
        'AI confirms on WhatsApp',
        'Reminder before the visit',
        'Review request after the visit',
        'AI drafts this week’s posts & captions',
      ],
    },
    accent: '#7a1f4a',
  },
  {
    slug: 'seaways',
    index: '05',
    client: 'Confident Seaways',
    sector: 'Identity & social media',
    discipline: 'Logo & social media',
    headline: 'A brand that dives in with confidence.',
    summary: 'A new logo and a monthly social media engine — calendar, creatives and community.',
    description:
      'We created the Confident Seaways logo and manage their social media — a monthly content calendar, on-brand creatives and community management.',
    services: ['Logo creation', 'Social media marketing'],
    categories: ['Branding', 'Social'],
    logo: 'projects/seaways/logo-seaways',
    gallery: [],
    flow: {
      title: 'What we set up',
      steps: [
        'Monthly content calendar',
        'On-brand post & reel design',
        'Captions, hashtags & scheduling',
        'Community replies & reporting',
      ],
    },
    accent: '#1d4f7a',
  },
];

export const projectCategories: Array<'All' | ProjectCategory> = ['All', 'Branding', 'Websites', 'SEO', 'AI', 'Social'];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
