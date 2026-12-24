import { useRef } from 'react';
import { ScrollTrigger, useGSAP } from '@/lib/gsap';
import { appStore } from '@/lib/store';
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

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  slogan: site.tagline,
  areaServed: 'IN',
  address: { '@type': 'PostalAddress', addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: 'IN' },
  geo: { '@type': 'GeoCoordinates', latitude: 8.5241, longitude: 76.9366 },
  knowsAbout: ['Brand identity', 'Video production', 'Digital marketing', 'Performance marketing', 'SEO', 'Social media marketing', 'AI integration', 'Website development'],
};

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  // Feed the header's section indicator.
  useGSAP(
    () => {
      const sections = Array.from(root.current!.querySelectorAll<HTMLElement>('[data-section]'));
      const triggers = sections.map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && appStore.set({ section: { index: el.dataset.section ?? '', label: el.dataset.label ?? '' } }),
        }),
      );
      return () => {
        triggers.forEach((t) => t.kill());
        appStore.set({ section: null });
      };
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Seo title={site.name} path="/" jsonLd={jsonLd} />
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
      <FinalCta />
    </div>
  );
}
