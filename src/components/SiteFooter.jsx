import BrandLogo from './BrandLogo.jsx';
import { ArrowUp } from './icons.jsx';
import PlatformActions from './PlatformActions.jsx';
import { platforms } from '../config/downloads.js';
import './SiteFooter.css';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__cta" id="download">
        <h2 data-reveal>Take back your time.</h2>
        <div className="site-footer__downloads" data-reveal>
          <PlatformActions />
        </div>
      </div>

      <div className="container site-footer__top" data-reveal>
        <div className="site-footer__brand">
          <a href="#top" aria-label="Lockin — back to top">
            <BrandLogo />
          </a>
          <p>Set limits on your phone and PC. Make room for work, sleep and the apps you need.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <div>
            <p className="site-footer__heading">Explore</p>
            <ul>
              <li>
                <a href="#product">Product</a>
              </li>
              <li>
                <a href="#windows">Windows</a>
              </li>
              <li>
                <a href="#how">How it works</a>
              </li>
              <li>
                <a href="#partner-value">Why a partner</a>
              </li>
              <li>
                <a href="#download">Downloads</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="site-footer__heading">Screens</p>
            <ul>
              <li>
                <a href="#dashboard">Home</a>
              </li>
              <li>
                <a href="#limits">Limits</a>
              </li>
              <li>
                <a href="#focus">Focus</a>
              </li>
              <li>
                <a href="#partner">Partner</a>
              </li>
              <li>
                <a href="#stats">Stats</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <p>© 2026 Lockin</p>
        <p>{platforms}</p>
        <a href="#top">
          Back to top
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
