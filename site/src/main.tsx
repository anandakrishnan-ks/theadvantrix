import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './styles/index.css';
import './lib/gsap';
import App from './App';
import { BASENAME, appPath } from './lib/base';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={BASENAME || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages hydrate. If the host served HTML for a different route
// (SPA fallback) or there is no prerendered markup (dev), render from scratch.
const normalise = (p: string) => p.replace(/\/+$/, '').replace(/\.html$/, '').replace(/\/index$/, '') || '/';
const prerendered = container.dataset.route;
if (container.firstElementChild && prerendered && normalise(prerendered) === normalise(appPath(location.pathname))) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}
