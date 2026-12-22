import SideRays from './SideRays.jsx';
import { ArrowRight } from './icons.jsx';
import PlatformActions from './PlatformActions.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__stage" aria-hidden="true">
        <SideRays
          rayColor1="#10b930"
          rayColor2="#8effa7"
          origin="top-right"
          speed={2.5}
          intensity={2}
          spread={2}
          density={5}
          followMouse
          blend={0.6}
          sharpness={0.5}
          tilt={0}
          falloff={1.6}
          glow={1}
          saturation={1}
          dust={0}
          mouseInfluence={0.5}
          intro
          lightMode={false}
          opacity={1}
        />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1
            className="hero__title"
            id="hero-title"
            aria-label="Your goals need more than willpower."
          >
            <span className="hero__line">
              <span>Your goals need more</span>
            </span>
            <span className="hero__line">
              <span className="hero__accent">than willpower.</span>
            </span>
          </h1>

          <p className="hero__lede">
            Set limits on your phone and PC. Keep the apps you need open during focus time,
            and ask a trusted partner when you need an exception.
          </p>

          <PlatformActions hero />
          <a className="text-link hero__explore" href="#product">
            Explore the app <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );
}
