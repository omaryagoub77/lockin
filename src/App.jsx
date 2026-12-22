import { Suspense, lazy, useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import useMediaQuery, { useReducedMotion } from './hooks/useMediaQuery.js';
import './App.css';

const ProductTour = lazy(() => import('./components/ProductTour.jsx'));
const Windows = lazy(() => import('./components/Windows.jsx'));
const Principles = lazy(() => import('./components/Principles.jsx'));
const SiteFooter = lazy(() => import('./components/SiteFooter.jsx'));
const GlowCursor = lazy(() => import('./components/GlowCursor.jsx'));

function BottomBlur() {
  return (
    <div className="bottom-blur" aria-hidden="true">
      <svg width="0" height="0" focusable="false">
        <defs>
          <filter id="edge-spread" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="15 8" edgeMode="duplicate" />
          </filter>
        </defs>
      </svg>
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const hasCursor = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1001px)');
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
    const canObserve = !reduceMotion && 'IntersectionObserver' in window;
    const observer = canObserve
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const { target, boundingClientRect, intersectionRatio } = entry;
              if (intersectionRatio >= 0.12 || (entry.isIntersecting && boundingClientRect.height > window.innerHeight)) {
                target.classList.add('is-revealed');
              } else if (boundingClientRect.top >= window.innerHeight && target.classList.contains('is-revealed')) {
                // The entrance itself can move a newly visible heading below
                // the fold. Don't restart it on its own intersection event.
                const entering = target.getAnimations().some(animation => animation.animationName === 'section-rise');
                if (!entering) target.classList.remove('is-revealed');
              }
            });
          },
          { threshold: [0, 0.12] },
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
    const content = document.getElementById('root');
    observeReveals(content);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeReveals));
    });
    mutationObserver.observe(content, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer?.disconnect();
    };
  }, [reduceMotion]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {/* Decorative full-page cursor glow. Fixed, non-interactive, no layout impact. */}
      {cursorReady && hasCursor && !reduceMotion && (
        <Suspense fallback={null}>
          <GlowCursor
            color="#10ff30"
            secondaryColor="#05f64d"
            intensity={1.7}
            trailWidth={4}
            linger={1.6}
            glow={1.8}
            hotspot={1.6}
            followSpeed={0.2}
            clickBurst
            theme="dark"
            maxDevicePixelRatio={1.5}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 82,
              opacity: 0.84,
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
      <BottomBlur />
    </>
  );
}
