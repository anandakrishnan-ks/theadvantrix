import type { MediaKey } from '@/lib/media';
import type { ProjectCategory } from './projects';
import { services, type Service } from './services';
import { site } from './site';
import { midSentence } from '@/lib/utils';

/**
 * Per-service page content for /services/<slug>. Each page needs copy of its
 * own (search engines pass over near-duplicate pages), so every service has a
 * search-shaped title, a meta description, a "why it matters" paragraph and
 * one service-specific question. Facts come from services.ts and site.ts;
 * the "why" copy describes the customer's situation, not claims about us.
 */
interface Detail {
  /** <title> text before " — The Advantrix"; kept short enough not to be cut in results. */
  title: string;
  /** The H1, before " in Thiruvananthapuram." */
  heading: string;
  description: string;
  why: string;
  question: { q: string; a: string };
  /** Work-page category whose projects show as related work. */
  related?: ProjectCategory;
}

const details: Record<string, Detail> = {
  'brand-identity': {
    title: 'Logo Design & Branding in Trivandrum',
    heading: 'Logo design & brand identity',
    description: `Logo design, brand identity, visiting cards and brand guidelines from The Advantrix in ${site.location.city} (Trivandrum), Kerala — strategy first, then a mark that works everywhere.`,
    why: 'Customers decide in seconds whether a business looks trustworthy. A clear mark, a consistent palette and a few simple rules make every touchpoint — a visiting card, a storefront, a reel — feel like the same brand, so recognition builds every time someone sees you.',
    question: {
      q: 'Do you design only the logo, or the whole identity?',
      a: 'Either. Some businesses need a logo and visiting cards; others need the full system — brand strategy and positioning, a logo suite and monogram, colour and typography, stationery and brand guidelines that keep everything consistent.',
    },
    related: 'Branding',
  },
  'video-production': {
    title: 'Video Production & Ad Films in Trivandrum',
    heading: 'Video production & ad films',
    description: `Ad films, reels, brand and product films from concept to final cut — produced with ${site.partner.name} in ${site.location.city} (Trivandrum), Kerala.`,
    why: 'Video is how most people now meet a brand — in a feed, a story or an ad before a film. One clear idea, shot well and cut for each platform, does more than a pile of clips without one.',
    question: {
      q: 'Who produces the films?',
      a: `We produce with our partner ${site.partner.name} — directors, cinematographers, colourists and editors under one roof — so scripting, shooting, editing, colour and sound stay with one team.`,
    },
  },
  'digital-marketing': {
    title: 'Digital Marketing Agency in Trivandrum',
    heading: 'Digital marketing',
    description: `Digital marketing strategy, content and campaigns across every channel your customers use — planned, run and reported by one team in ${site.location.city} (Trivandrum), Kerala.`,
    why: 'Customers move between search, social, video and messaging before they decide. One strategy across those channels — one message, one shared calendar, one set of numbers — stops budget leaking into efforts that never connect.',
    question: {
      q: 'What does a digital marketing engagement include?',
      a: 'It starts with an audience and competitor audit and a channel strategy, followed by campaign planning, a content calendar and monthly reporting on what is working.',
    },
  },
  'performance-marketing': {
    title: 'Meta & Google Ads Agency in Trivandrum',
    heading: 'Performance marketing & paid ads',
    description: `Meta Ads and Google Ads tuned for leads and sales — pixel setup, creative testing, retargeting funnels and weekly optimisation from The Advantrix in ${site.location.city}.`,
    why: 'Paid ads buy attention quickly, but attention is not the goal. Campaigns built around tracked leads and sales — the right audiences, tested creatives and landing pages that convert — put budget where it returns the most.',
    question: {
      q: 'Which ad platforms do you manage?',
      a: 'Meta (Facebook and Instagram) and Google Ads — account and pixel setup, creative testing, audience and retargeting funnels, landing page optimisation and weekly optimisation.',
    },
  },
  seo: {
    title: 'SEO Services in Trivandrum, Kerala',
    heading: 'SEO services',
    description: 'Technical SEO, local SEO and your Google Business Profile, keyword and content plans, on-page optimisation and ranking reports — get found first on Google with The Advantrix.',
    why: 'Most customers search before they call. Ranking for the searches your customers actually type — especially local and “near me” searches — brings a steady flow of enquiries that does not stop when an ad budget does.',
    question: {
      q: 'How long does SEO take to show results?',
      a: 'SEO builds over months rather than days. Technical fixes and a complete Google Business Profile can help sooner, while rankings for competitive searches take longer. Ranking and traffic reports let you see the progress.',
    },
    related: 'SEO',
  },
  'social-media': {
    title: 'Social Media Marketing in Trivandrum',
    heading: 'Social media marketing',
    description: 'Instagram, LinkedIn and YouTube — monthly content calendars, post and reel design, captions, scheduling, community management and growth reporting from The Advantrix.',
    why: 'Social media is often where people check whether a business is active and real. A steady calendar, well-designed posts and reels, and replies that come quickly turn followers into enquiries.',
    question: {
      q: 'Do you handle posting and replies as well?',
      a: 'Yes. Beyond planning and design we write captions, schedule posts and manage your community, and report on how your accounts are growing.',
    },
    related: 'Social',
  },
  'ai-integration': {
    title: 'AI Automation for Businesses in Kerala',
    heading: 'AI integration & automation',
    description: `WhatsApp and booking automations, AI content pipelines, chatbots and assistants, plus team training — practical AI from The Advantrix in ${site.location.city}.`,
    why: 'Small teams lose hours every week to repetitive messages, bookings and content. Sensible automations and AI tools take the routine work, so people can spend their time on customers.',
    question: {
      q: 'What can AI automate for a small business?',
      a: 'Common starting points are WhatsApp replies and booking flows, AI-assisted content, and chatbots or assistants for frequent questions. We begin with a workflow audit and train your team on whatever we set up.',
    },
    related: 'AI',
  },
  'web-development': {
    title: 'Website Development in Trivandrum',
    heading: 'Website development',
    description: 'Fast, mobile-friendly websites and e-commerce stores — UX and visual design, development and CMS, domain, hosting and business email, plus care and maintenance.',
    why: 'Your website is where ads, searches and social posts lead. A fast, clear site that works on every phone — and that your team can update — turns that traffic into enquiries and sales.',
    question: {
      q: 'Can you handle the domain, hosting and email too?',
      a: 'Yes. Besides design and development we can set up your domain, hosting and business email, and look after the site afterwards with care and maintenance.',
    },
    related: 'Websites',
  },
};

export const iconFor = (slug: string) => `icons/${slug}` as MediaKey;

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getDetail = (slug: string) => details[slug];

/** The page's questions: the service-specific one, then two local/practical ones. */
export const serviceFaq = (s: Service) => [
  getDetail(s.slug).question,
  {
    q: `What is included in ${midSentence(getDetail(s.slug).heading)}?`,
    a: `${s.deliverables.join(', ')} — scoped to what your business needs.`,
  },
  {
    q: `Do you offer ${midSentence(getDetail(s.slug).heading)} in ${site.location.city}?`,
    a: `Yes. The Advantrix is based in ${site.location.city} (Trivandrum), ${site.location.region}, and works with businesses across Kerala and beyond. Call or WhatsApp ${site.phone.display}, or email ${site.email}. ${site.replyPromise}`,
  },
];
