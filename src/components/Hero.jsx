import SideRays from './SideRays.jsx';
import apk from '../assets/apk/lockin.apk';
import { ArrowRight, DownloadIcon } from './icons.jsx';
import SpecularButton from './SpecularButton.jsx';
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
              <span>Your goals</span>
            </span>
            <span className="hero__line">
              <span>need more</span>
            </span>
            <span className="hero__line">
              <span className="hero__accent">than willpower.</span>
            </span>
          </h1>

          <p className="hero__lede">
            Stop fighting your habits alone, build stronger habits with someone
            who keeps you accountable.
          </p>

          <div className="hero__actions">
            <SpecularButton
              className="hero__button hero__button--download"
              href={apk}
              download="lockin.apk"
              size="lg"
              radius={40}
              tint="#10b91c"
              tintOpacity={0.04}
              textColor="#f5f5f5"
              lineColor="#10b930"
              baseColor="#525252"
              intensity={2}
              idleIntensity={0.35}
              shineSize={10}
              shineFade={34}
              thickness={1.2}
              glow={1.5}
              followMouse
              proximity={250}
            >
              <DownloadIcon size={17} />
              Download for Android
            </SpecularButton>
            <SpecularButton
              className="hero__button"
              href="#product"
              size="lg"
              radius={40}
              tint="#10b91c"
              tintOpacity={0.04}
              textColor="#f5f5f5"
              lineColor="#10b930"
              baseColor="#525252"
              intensity={2}
              idleIntensity={0.35}
              shineSize={10}
              shineFade={34}
              thickness={1.2}
              glow={1.5}
              followMouse
              proximity={250}
            >
              Explore the app
              <ArrowRight />
            </SpecularButton>
          </div>
        </div>
      </div>
    </section>
  );
}
