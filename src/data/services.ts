import type { MediaKey } from '@/lib/media';

export interface Service {
  slug: string;
  code: string;
  title: string;
  short: string;
  summary: string;
  description: string;
  tags: string[];
  deliverables: string[];
  media: MediaKey;
}

export const services: Service[] = [
  {
    slug: 'brand-identity',
    code: 'ADV—01',
    title: 'Logo & brand identity',
    short: 'Identity',
    summary: 'Marks, colours and systems that make you instantly recognisable.',
    description:
      'We build identities that hold up everywhere a customer meets you — from a visiting card handed across a counter to a billboard, a reel or a checkout page. Strategy first, then a mark, a palette, type and the rules that keep it consistent.',
    tags: ['Logo design', 'Visiting cards', 'Brand guidelines'],
    deliverables: ['Brand strategy & positioning', 'Logo suite & monogram', 'Colour & typography system', 'Stationery & visiting cards', 'Brand guidelines'],
    media: 'services/brand-identity',
  },
  {
    slug: 'video-production',
    code: 'ADV—02',
    title: 'Video production',
    short: 'Film',
    summary: 'Ad films, reels and brand stories, produced with SAN Media Company.',
    description:
      'Every film starts with one clear thought about your audience. With our production partner SAN Media Company — directors, cinematographers, colourists and editors under one roof — we take it from script to screen, cut for every format it lives on.',
    tags: ['Ad films', 'Reels', 'Brand films'],
    deliverables: ['Concept & scripting', 'Direction & cinematography', 'Product & food films', 'Reels & social cut-downs', 'Edit, colour & sound'],
    media: 'services/video-production',
  },
  {
    slug: 'digital-marketing',
    code: 'ADV—03',
    title: 'Digital marketing',
    short: 'Strategy',
    summary: 'One strategy across every channel your customers use.',
    description:
      'We map where your customers actually spend their attention, then plan content, campaigns and budget so every channel pulls in the same direction. One calendar, one voice, one set of numbers to watch.',
    tags: ['Strategy', 'Content', 'Campaigns'],
    deliverables: ['Audience & competitor audit', 'Channel strategy', 'Campaign planning', 'Content calendar', 'Monthly reporting'],
    media: 'services/digital-marketing',
  },
  {
    slug: 'performance-marketing',
    code: 'ADV—04',
    title: 'Performance marketing',
    short: 'Performance',
    summary: 'Paid campaigns tuned for leads and sales, not just likes.',
    description:
      'Meta and Google campaigns engineered around the result you need — enquiries, bookings or sales. We test creative, tighten targeting, build retargeting funnels and move budget to what works, every week.',
    tags: ['Meta Ads', 'Google Ads', 'Retargeting'],
    deliverables: ['Account & pixel setup', 'Creative testing', 'Audience & retargeting funnels', 'Landing page optimisation', 'Weekly optimisation'],
    media: 'services/performance-marketing',
  },
  {
    slug: 'seo',
    code: 'ADV—05',
    title: 'SEO',
    short: 'Search',
    summary: 'Get found first on Google — and stay there.',
    description:
      'Technical foundations, local search and content that answers what your customers are typing. We fix what slows you down, build what makes you relevant and track rankings that turn into calls.',
    tags: ['Technical SEO', 'Local SEO', 'Content'],
    deliverables: ['Technical audit & fixes', 'Google Business Profile', 'Keyword & content plan', 'On-page optimisation', 'Ranking & traffic reports'],
    media: 'services/seo',
  },
  {
    slug: 'social-media',
    code: 'ADV—06',
    title: 'Social media marketing',
    short: 'Social',
    summary: 'Content calendars, community and growth on the platforms that matter.',
    description:
      'Monthly calendars, on-brand posts and reels, captions, scheduling and replies — handled. We grow communities on Instagram, LinkedIn and YouTube with content people stop scrolling for.',
    tags: ['Instagram', 'LinkedIn', 'YouTube'],
    deliverables: ['Monthly content calendar', 'Post & reel design', 'Captions & scheduling', 'Community management', 'Growth reporting'],
    media: 'services/social-media',
  },
  {
    slug: 'ai-integration',
    code: 'ADV—07',
    title: 'AI integration',
    short: 'AI',
    summary: 'Automations and AI content that save hours every week.',
    description:
      'Bookings confirmed on WhatsApp, reminders sent, reviews requested, captions drafted — automatically. We design AI workflows around your real day so your team spends time on customers, not busywork.',
    tags: ['Automation', 'AI content', 'Chatbots'],
    deliverables: ['Workflow audit', 'WhatsApp & booking automations', 'AI content pipelines', 'Chatbots & assistants', 'Team training'],
    media: 'services/ai-integration',
  },
  {
    slug: 'web-development',
    code: 'ADV—08',
    title: 'Website development',
    short: 'Web',
    summary: 'Fast, beautiful websites — plus domains, hosting and business mail.',
    description:
      'Websites that load fast, look unmistakably like you and turn visits into enquiries. We design, build and look after them — including the plumbing: domains, hosting, business email and safe migrations.',
    tags: ['Websites', 'Domain & mail', 'E-commerce'],
    deliverables: ['UX & visual design', 'Development & CMS', 'E-commerce', 'Domain, hosting & mail', 'Care & maintenance'],
    media: 'services/web-development',
  },
];

export const process = [
  {
    step: '01',
    title: 'Discover',
    keywords: 'Audit · audience · competitors',
    body: 'We study your business, your customers and the brands you compete with — so every decision after this one has a reason.',
    outputs: ['Brand & channel audit', 'Audience map', 'Competitor teardown'],
  },
  {
    step: '02',
    title: 'Strategise',
    keywords: 'Channels · content · budget',
    body: 'One plan for where to show up, what to say and how much to spend — with the numbers we will hold ourselves to.',
    outputs: ['Channel plan', 'Content pillars', 'Budget & KPIs'],
  },
  {
    step: '03',
    title: 'Create',
    keywords: 'Brand · web · film · content',
    body: 'Identity, website, films and content made by one team, so the logo, the landing page and the reel feel like one brand.',
    outputs: ['Identity & assets', 'Website', 'Films & content'],
  },
  {
    step: '04',
    title: 'Launch & scale',
    keywords: 'Ads · SEO · reporting',
    body: 'We launch, measure and keep tuning — moving budget to what works and reporting what actually moves your business.',
    outputs: ['Campaign launch', 'SEO & optimisation', 'Monthly reporting'],
  },
] as const;
