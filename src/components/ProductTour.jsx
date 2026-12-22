import { memo, useEffect, useRef, useState } from 'react';
import PhoneFrame from './PhoneFrame.jsx';
import LaserFlow from './LaserFlow.jsx';
import homeScreen from '../assets/screens/home-dark.png';
import limitsScreen from '../assets/screens/limits-dark.png';
import focusScreen from '../assets/screens/focus-dark.png';
import partnerScreen from '../assets/screens/partner-dark.png';
import statsScreen from '../assets/screens/stats-dark.png';
import './ProductTour.css';

const steps = [
  {
    id: 'dashboard',
    label: 'Home',
    title: 'See how today is going.',
    copy: 'Compare screen time with yesterday, check your streak and see how much time you have left.',
    screen: homeScreen,
    alt: 'Lockin Home shows 2h 14m of screen time, 36 minutes left and a 12-day streak.',
  },
  {
    id: 'limits',
    label: 'Limits',
    title: 'Give distractions a budget.',
    copy: 'Set a daily limit for one app or share an allowance across several. Schedule Bedtime for the nights you choose.',
    screen: limitsScreen,
    alt: 'Limits shows separate TikTok, Instagram and YouTube allowances, plus Bedtime and site controls.',
  },
  {
    id: 'focus',
    label: 'Focus',
    title: 'Keep the essentials open.',
    copy: 'Choose a timer and the apps you need. Existing limits still apply. Ask your partner if you need to finish early.',
    screen: focusScreen,
    alt: 'Focus is set to 25 minutes with preset durations and an Allowed apps selector.',
  },
  {
    id: 'partner',
    label: 'Partner',
    title: 'Ask for a little extra time.',
    copy: 'Your partner can approve a one-time pass without changing tomorrow’s limit. Check sent requests and past decisions in one place.',
    screen: partnerScreen,
    alt: 'The partner inbox shows a pending request for 15 more minutes on Instagram.',
  },
  {
    id: 'stats',
    label: 'Stats',
    title: 'Find the patterns in your week.',
    copy: 'Compare today, the last 7 days or the last 14 days. See which apps took the most time and review your focus sessions.',
    screen: statsScreen,
    alt: 'Statistics shows a seven-day chart, a daily average of 2h 16m and the top apps.',
  },
];

const laserFlowConfig = {
  color: '#5bff89',
  intensity: 0.92,
  beamWidth: 1,
  flare: 0.88,
  spread: 0.9,
  spill: 0.7,
  fog: 0.12,
  dust: 0.8,
  streaks: 1,
  dots: 0.6,
  pulse: 0.8,
  speed: 1.2,
};

function ProductTour({ activeStep, onActiveStepChange }) {
  const active = Math.max(0, steps.findIndex((step) => step.id === activeStep));
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 980px)').matches);
  const stepRefs = useRef([]);
  const desktopSurfaceRef = useRef(null);
  const mobileSurfaceRef = useRef(null);
  const activeRef = useRef(0);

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
      // Keep the reading line alongside the lowered phone on tall screens.
      const viewportLine = compact ? window.innerHeight * 0.48 : Math.min(window.innerHeight * 0.54, 660);
      let bestIndex = activeRef.current;
      let bestDistance = Number.POSITIVE_INFINITY;

      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        // Skip jumps past the tour without mounting an offscreen mobile laser.
        if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;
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
  }, [compact, onActiveStepChange]);

  return (
    <section className="section tour" id="product" aria-labelledby="tour-title">
      <div className="container tour-intro">
        <p className="eyebrow" data-reveal="fade">
          <span className="dot" />
          Android tour
        </p>
        <div className="tour-intro__grid">
          <h2 id="tour-title" data-reveal>
            One system.
            <br />
            Five <span className="accent-text">screens.</span>
          </h2>
          <p className="tour-intro__aside" data-reveal>
            These screens use sample data. The download is an overlay debug build. Site and feed
            controls require the separate Accessibility version.
          </p>
        </div>
      </div>

      <div className="container tour-grid">
        {!compact && (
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
              <LaserFlow
                {...laserFlowConfig}
                className="tour-stage__laser"
                surfaceRef={desktopSurfaceRef}
              />
            </div>
          </div>
        )}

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
              <div className="tour-step__body">
                <div className="tour-step__copy" data-reveal>
                  <span className="tour-step__index">
                    {String(index + 1).padStart(2, '0')} · {step.label}
                  </span>
                  <h3 id={`${step.id}-title`}>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>

                {compact ? (
                  <div className="tour-step__mobile-screen">
                    {index === active && (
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
                ) : (
                  <span className="visually-hidden" role="img" aria-label={step.alt} />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(ProductTour);
