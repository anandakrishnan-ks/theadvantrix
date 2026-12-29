import { site } from '@/data/site';
import { Seo } from '@/components/ui/Seo';
import { Hero } from '@/sections/home/Hero';
import { Manifesto } from '@/sections/home/Manifesto';
import { ServicesList } from '@/sections/home/ServicesList';
import { WorkGallery } from '@/sections/home/WorkGallery';
import { FilmChapter } from '@/sections/home/FilmChapter';
import { Process } from '@/sections/home/Process';
import { WhyAdvantrix } from '@/sections/home/WhyAdvantrix';
import { Impact } from '@/sections/home/Impact';
import { Testimonials } from '@/sections/home/Testimonials';
import { FinalCta } from '@/sections/home/FinalCta';
import { Faq } from '@/sections/home/Faq';
import { faqJsonLd } from '@/data/faq';

const business = {
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone.e164,
  description: site.description,
  slogan: site.tagline,
  areaServed: 'IN',
  address: { '@type': 'PostalAddress', addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: 'IN' },
  geo: { '@type': 'GeoCoordinates', latitude: 8.5241, longitude: 76.9366 },
  knowsAbout: ['Brand identity', 'Video production', 'Digital marketing', 'Performance marketing', 'SEO', 'Social media marketing', 'AI integration', 'Website development'],
};

export default function Home() {

  return (
    <div>
      <Seo title={site.name} path="/" jsonLd={{ '@context': 'https://schema.org', '@graph': [business, faqJsonLd] }} />
      <Hero />
      <div className="theme-light panel">
        <Manifesto />
        <ServicesList />
      </div>
      <WorkGallery />
      <FilmChapter />
      <div className="theme-light panel">
        <Process />
      </div>
      <WhyAdvantrix />
      <div className="theme-light panel">
        <Impact />
        <Testimonials />
      </div>
      <Faq />
      <FinalCta index="10" />
    </div>
  );
}
