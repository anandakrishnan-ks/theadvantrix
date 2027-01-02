import { Suspense } from 'react';
import { Route, Routes, useParams } from 'react-router';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { TransitionProvider } from '@/components/layout/Transition';
import { Layout } from '@/components/layout/Layout';
import Home from '@/pages/Home';
import { Pages } from '@/routes';

const { Services, ServicePage, Work, Project, Production, About, Contact, NotFound } = Pages;

function ServiceRoute() {
  const { slug = '' } = useParams();
  return <ServicePage key={slug} slug={slug} />;
}

function ProjectRoute() {
  const { slug = '' } = useParams();
  return <Project key={slug} slug={slug} />;
}

export default function App() {
  return (
    <SmoothScroll>
      <TransitionProvider>
        <Layout>
          <Suspense fallback={<div className="min-h-svh" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceRoute />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<ProjectRoute />} />
            <Route path="/production" element={<Production />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </Layout>
      </TransitionProvider>
    </SmoothScroll>
  );
}
