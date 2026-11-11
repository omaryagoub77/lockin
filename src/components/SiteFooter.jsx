import BrandLogo from './BrandLogo.jsx';
import { ArrowUp, DownloadIcon } from './icons.jsx';
import apk from '../assets/apk/lockin.apk';
import SiteActionButton from './SiteActionButton.jsx';
import './SiteFooter.css';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__cta" id="download">
        <h2>Take back your time.</h2>
        <SiteActionButton className="btn btn--primary" href={apk} download="lockin.apk">
          <DownloadIcon size={17} />
          Download for Android
        </SiteActionButton>
      </div>

      <div className="container site-footer__top">
        <div className="site-footer__brand">
          <a href="#top" aria-label="Lockin — back to top">
            <BrandLogo />
          </a>
          <p>Screen time and focus, built for Android.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <div>
            <p className="site-footer__heading">Explore</p>
            <ul>
              <li>
                <a href="#product">Product</a>
              </li>
              <li>
                <a href="#how">How it works</a>
              </li>
              <li>
                <a href="#partner-value">Why a partner</a>
              </li>
              <li>
                <a href="#download">Lock in</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="site-footer__heading">Screens</p>
            <ul>
              <li>
                <a href="#dashboard">Dashboard</a>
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
        <p>Built for Android.</p>
        <a href="#top">
          Back to top
          <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
