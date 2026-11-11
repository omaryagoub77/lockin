import { memo, useEffect, useRef, useState } from 'react';
import PhoneFrame from './PhoneFrame.jsx';
import LaserFlow from './LaserFlow.jsx';
import todayScreen from '../assets/screens/today.jpg';
import limitsScreen from '../assets/screens/limits.jpg';
import focusScreen from '../assets/screens/focus.jpg';
import approvalsScreen from '../assets/screens/approvals.jpg';
import statsScreen from '../assets/screens/stats.jpg';
import './ProductTour.css';

const steps = [
  {
    id: 'dashboard',
    title: 'Know where today stands.',
    copy: 'See your screen time, remaining allowance, and app-by-app usage at a glance.',
    screen: todayScreen,
    alt: 'Lockin dashboard showing daily screen time, a seven hour goal, and remaining time for YouTube, Instagram and TikTok.',
  },
  {
    id: 'limits',
    title: 'Your apps. Your limits.',
    copy: 'Set a daily allowance for each app. Lockin keeps the clock.',
    screen: limitsScreen,
    alt: 'Lockin App Limits screen showing YouTube with a 3 hour 30 minute daily limit, Instagram at 1 hour 30 minutes, and TikTok at 2 hours.',
  },
  {
    id: 'focus',
    title: 'One timer. No exits.',
    copy: 'Start a session. Locked apps stay closed until time is up.',
    screen: focusScreen,
    alt: 'Lockin Focus screen with a 25 minute timer and a Start Focus button.',
  },
  {
    id: 'partner',
    title: 'A partner holds the key.',
    copy: 'Every exception becomes a request. They approve it — or leave it locked.',
    screen: approvalsScreen,
    alt: 'Lockin Approvals screen showing an accountability partner and a list of incoming requests with Approved and Cancelled statuses.',
  },
  {
    id: 'stats',
    title: 'See where it went.',
    copy: 'Today, 7 days, 30 days. Honest numbers, no judgment.',
    screen: statsScreen,
    alt: 'Lockin Stats screen showing screen time, limited app usage, focus time, active limits, and an hourly usage chart.',
  },
];

const laserFlowConfig = {
  color: '#5bff89',
  intensity: 1.2,
  beamWidth: 1,
  flare: 1.1,
  spread: 0.9,
  spill: 0.7,
  fog: 0.12,
  dust: 0.8,
  streaks: 1,
  dots: 0.6,
  pulse: 0.8,
  speed: 1.2,
};

function ProductTour({ activeStep, onActiveStepChange, onPresentationChange }) {
  const active = Math.max(0, steps.findIndex((step) => step.id === activeStep));
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 980px)').matches);
  const stepRefs = useRef([]);
  const desktopSurfaceRef = useRef(null);
  const mobileSurfaceRef = useRef(null);
  const activeRef = useRef(0);
  const presentingRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 980px)');
    const updateLayout = () => setCompact(media.matches);
    media.addEventListener('change', updateLayout);
    return () => media.removeEventListener('change', updateLayout);
  }, []);

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const viewportLine = window.innerHeight * 0.48;
      let bestIndex = activeRef.current;
      let bestDistance = Number.POSITIVE_INFINITY;

      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - viewportLine);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index;
        }
      });

      if (bestIndex !== activeRef.current) {
        activeRef.current = bestIndex;
        onActiveStepChange(steps[bestIndex].id);
      }

      const product = document.getElementById('product');
      const productRect = product?.getBoundingClientRect();
      const headerBottom =
        document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 72;
      const productLine = Math.min(
        Math.round(headerBottom + 8),
        Math.round(window.innerHeight * 0.3),
      );
      const isPresentingProduct =
        productRect &&
        productRect.top < window.innerHeight &&
        productRect.bottom > productLine;
      if (Boolean(isPresentingProduct) !== presentingRef.current) {
        presentingRef.current = Boolean(isPresentingProduct);
        onPresentationChange(presentingRef.current);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [onActiveStepChange, onPresentationChange]);

  return (
    <section className="section tour" id="product" aria-labelledby="tour-title">
      <div className="container tour-intro">
        <p className="eyebrow" data-reveal="fade">
          <span className="dot" />
          The system
        </p>
        <div className="tour-intro__grid">
          <h2 id="tour-title" data-reveal>
            One system.
            <br />
            Five <span className="accent-text">screens.</span>
          </h2>
          <p className="tour-intro__aside" data-reveal style={{ '--reveal-delay': '120ms' }}>
            Dashboard, limits, focus, approvals, and history.
          </p>
        </div>
      </div>

      <div className="container tour-grid">
        <div className="tour-visual" aria-hidden="true">
          <div className="tour-stage">
            <div className="tour-stage__glow" />
            {steps.map((step, index) => (
              <div
                className={`tour-screen${index === active ? ' is-active' : ''}`}
                key={step.id}
              >
                <PhoneFrame
                  src={step.screen}
                  alt=""
                  surfaceRef={index === active ? desktopSurfaceRef : undefined}
                />
              </div>
            ))}
            {!compact && (
              <LaserFlow
                {...laserFlowConfig}
                className="tour-stage__laser"
                surfaceRef={desktopSurfaceRef}
              />
            )}
          </div>
        </div>

        <div className="tour-steps">
          {steps.map((step, index) => (
            <article
              className={`tour-step${index === active ? ' is-active' : ''}`}
              id={step.id}
              key={step.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              aria-labelledby={`${step.id}-title`}
            >
              <div className="tour-step__meta">
                <span className="tour-step__index">{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="tour-step__body">
                <div className="tour-step__copy">
                  <h3 id={`${step.id}-title`}>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>

                <div className="tour-step__mobile-screen">
                  {compact && index === active && (
                    <LaserFlow
                      {...laserFlowConfig}
                      className="tour-mobile-laser"
                      surfaceRef={mobileSurfaceRef}
                    />
                  )}
                  <PhoneFrame
                    src={step.screen}
                    alt={step.alt}
                    surfaceRef={index === active ? mobileSurfaceRef : undefined}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(ProductTour);
