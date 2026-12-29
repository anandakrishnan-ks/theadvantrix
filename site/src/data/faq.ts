import { site } from './site';

/**
 * Home-page FAQ. Written around what people search for ("digital marketing
 * agency in Thiruvananthapuram / Trivandrum", "SEO services in Kerala", …) and
 * limited to facts stated elsewhere on the site. The same list feeds the
 * visible section and the FAQPage structured data, so they never drift apart.
 */
export const faq = [
  {
    q: 'What does The Advantrix do?',
    a: `The Advantrix is a digital marketing agency in ${site.location.city} (Trivandrum), Kerala. One team handles logo and brand identity, video production, digital marketing, performance marketing, SEO, social media marketing, AI integration and website development — so your brand looks, sounds and performs the same everywhere a customer meets it.`,
  },
  {
    q: 'Where are you based, and do you work with businesses outside Trivandrum?',
    a: `We are based in ${site.location.city}, ${site.location.region}, and work with businesses across Kerala and beyond.`,
  },
  {
    q: 'Do you offer SEO services for businesses in Kerala?',
    a: 'Yes. Our SEO work covers technical audits and fixes, local SEO and your Google Business Profile, a keyword and content plan, on-page optimisation, and regular ranking and traffic reports — so customers searching in your area find you first.',
  },
  {
    q: 'Can you run our social media and paid ads?',
    a: 'Yes. For social media we plan a monthly content calendar, design posts and reels, write captions, schedule and manage your community on Instagram, LinkedIn and YouTube. For performance marketing we set up and optimise Meta Ads and Google Ads, test creatives, build retargeting funnels and tune landing pages for leads and sales.',
  },
  {
    q: 'Do you produce ad films and reels?',
    a: `Yes. With our production partner ${site.partner.name} we take films from concept and script through direction, cinematography, edit, colour and sound — ad films, brand films, product and food films, and reels cut for every platform.`,
  },
  {
    q: 'Do you design and build websites?',
    a: 'Yes — fast, mobile-friendly websites and e-commerce stores, from UX and visual design to development and a CMS your team can update. We can also set up your domain, hosting and business email, and look after the site once it is live.',
  },
  {
    q: 'How does a project with The Advantrix work?',
    a: 'Every project follows four steps: Discover (we study your business, customers and competitors), Strategise (one plan for channels, content and budget), Create (identity, website, films and content made by one team) and Launch & scale (we launch, measure and keep improving, with monthly reporting).',
  },
  {
    q: 'How much does digital marketing cost?',
    a: 'It depends on which services you need and the scope of the work. Tell us about your business and goals through the contact form and we will come back with a proposal for the work you need.',
  },
  {
    q: 'How do I get started?',
    a: `Send us a message through the contact page, email ${site.email}, or call or WhatsApp ${site.phone.display}. ${site.replyPromise}`,
  },
] as const;

/** schema.org FAQPage for the same questions. */
export const faqJsonLd = {
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};
