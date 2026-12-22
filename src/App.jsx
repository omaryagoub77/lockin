import { Suspense, lazy, useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import './App.css';

const ProductTour = lazy(() => import('./components/ProductTour.jsx'));
const Windows = lazy(() => import('./components/Windows.jsx'));
const Principles = lazy(() => import('./components/Principles.jsx'));
const SiteFooter = lazy(() => import('./components/SiteFooter.jsx'));
const GlowCursor = lazy(() => import('./components/GlowCursor.jsx'));

export default function App() {
  const [cursorReady, setCursorReady] = useState(false);
  const [productActiveStep, setProductActiveStep] = useState('dashboard');

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(() => setCursorReady(true), { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(() => setCursorReady(true), 500);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    // A fragment can arrive before either lazy boundary has mounted.
    const restoreFragment = () => {
      if (!document.getElementById('product') || !document.getElementById('download')) return;
      const target = document.getElementById(window.location.hash.slice(1));
      fragments.disconnect();
      target?.scrollIntoView({ behavior: 'instant' });
    };
    const fragments = new MutationObserver(restoreFragment);
    fragments.observe(document.getElementById('root'), { childList: true, subtree: true });
    restoreFragment();

    return () => fragments.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canObserve = !reduceMotion && 'IntersectionObserver' in window;
    const observer = canObserve
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            });
          },
          { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
        )
      : null;
    const observeReveals = (root) => {
      if (root.nodeType !== Node.ELEMENT_NODE) return;
      if (root.matches('[data-reveal]')) {
        if (observer) observer.observe(root);
        else root.classList.add('is-revealed');
      }
      root.querySelectorAll('[data-reveal]').forEach((node) => {
        if (observer) observer.observe(node);
        else node.classList.add('is-revealed');
      });
    };
    const content = document.querySelector('main') ?? document.body;
    observeReveals(content);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeReveals));
    });
    mutationObserver.observe(content, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer?.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* Decorative full-page cursor glow. Fixed, non-interactive, no layout impact. */}
      {cursorReady && (
        <Suspense fallback={null}>
          <GlowCursor
            color="#10b930"
            intensity={1.3}
            trailWidth={3}
            linger={1.4}
            glow={1.2}
            clickBurst
            theme="dark"
            maxDevicePixelRatio={1.5}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              width: '100vw',
              height: '100dvh',
              pointerEvents: 'none',
            }}
          />
        </Suspense>
      )}
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Suspense fallback={null}>
          <ProductTour
            activeStep={productActiveStep}
            onActiveStepChange={setProductActiveStep}
          />
          <Windows />
          <Principles />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <SiteFooter />
      </Suspense>
    </>
  );
}
