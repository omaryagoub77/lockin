import { windowsInstaller } from '../config/downloads.js';
import { WindowsAction, WindowsIcon } from './PlatformActions.jsx';
import './Windows.css';

export default function Windows() {
  return (
    <section id="windows" className="section windows section-rule" aria-labelledby="windows-title">
      <div className="container windows__grid">
        <div data-reveal>
          <p className="eyebrow">
            <WindowsIcon size={18} />
            Windows preview · x64
          </p>
          <h2 id="windows-title">
            Keep your focus when you switch to <span className="accent-text">your PC.</span>
          </h2>
          <p className="windows__example">
            Give a distracting site and its desktop app 30 minutes between them each day.
            Float the Focus timer above your work and keep the tools you need available.
          </p>
          {windowsInstaller ? (
            <>
              <WindowsAction size="lg" warningId="windows-status" />
              <p className="windows__status" id="windows-status">
                {windowsInstaller.warning}
              </p>
            </>
          ) : (
            <p className="windows__status">The Windows installer isn’t available yet.</p>
          )}
        </div>
        <div className="windows__setup">
          <div data-reveal>
            <h3>Choose what to track</h3>
            <p>
              Turn on foreground tracking and keep Lockin running, optionally in the system tray.
              Set daily limits, permanent restrictions or Bedtime. Lockin minimizes eligible
              restricted windows and leaves the apps running.
            </p>
          </div>
          <div data-reveal>
            <h3>Connect your browser</h3>
            <p>
              Set up the add-on in each browser profile. Give it permission for each site
              you want to time. Shared allowances apply on this PC.
            </p>
          </div>
          <div data-reveal>
            <h3>Review your week</h3>
            <p>
              Compare your daily goal with usage statistics and weekly progress. Check
              your discipline streak and protection history in light or dark mode.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
