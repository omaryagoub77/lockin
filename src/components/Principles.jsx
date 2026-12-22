import { ArrowUpRight } from './icons.jsx';
import './Principles.css';

const principles = [
  {
    title: 'Set a daily allowance.',
    copy: 'Give three social apps 30 minutes between them. Check what’s left before the midnight reset.',
    summary: 'Limits and schedules',
    details: [
      'Search installed apps and choose an individual limit, a shared budget or a permanent lock.',
      'Use Bedtime for selected apps on specific nights. Schedule weekly routines, one-time blocks or blocks tied to calendar events.',
    ],
  },
  {
    title: 'Keep the videos, skip the feed.',
    copy: 'In the Accessibility preview, block YouTube Shorts while keeping regular videos available.',
    summary: 'Supported sites and feeds',
    details: [
      'These controls require Android Accessibility access and aren’t included in the overlay debug build. Support varies by app and browser version.',
      'Block selected sites or follow supported app locks on the web in Chrome, Samsung Internet and Firefox.',
      'Choose Home and Reels separately on Instagram and Facebook. On X, choose Home or video.',
    ],
  },
  {
    title: 'Start a focus session.',
    copy: 'Start quickly from Home or choose a preset or custom duration. Pick allowed apps and follow the countdown.',
    summary: 'Completion and accountability',
    details: [
      'Review completed sessions in Focus history. If you need to end early, send your partner a request.',
      'Check your protection streak and review interruption reports where available.',
    ],
  },
  {
    title: 'See where the time goes.',
    copy: 'Compare hourly and daily charts, your top apps and the apps you’ve limited. Open a daily or weekly report for more detail.',
    summary: 'Widget, settings and privacy',
    details: [
      'Add the Lockin Today widget to your home screen and choose which limit alerts and notifications you receive.',
      'Manage your profile and account, pick a light or dark theme and accent color, and review permissions and protection status. You can clear local data or delete your account.',
      'Detailed app usage stays on your device. Partner requests share the change you ask for. Sharing daily totals across devices is a separate choice.',
    ],
  },
];

const partnerReasons = [
  'Search for someone you trust and invite them. Agree on the rules for check-in passes together.',
  'Ask for a temporary unlock, a pause, a higher limit, removal of a permanent lock or an early end to Focus.',
  'Your partner approves or declines. You receive the decision and can look it up in your request history.',
];

export default function Principles() {
  return (
    <>
      <section className="section principles" id="how" aria-labelledby="principles-title">
        <div className="container">
          <div className="principles__grid">
            <div className="principles__intro">
              <p className="eyebrow" data-reveal="fade">
                <span className="dot" />
                Android features
              </p>
              <h2 id="principles-title" data-reveal>
                How Lockin <span className="accent-text">works.</span>
              </h2>
              <p className="principles__lede" data-reveal>
                Plan around the parts of your day you want to protect. Some controls require a different build.
              </p>
            </div>

            <ol className="principles__list">
              {principles.map((item, index) => (
                <li key={item.title} data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
                  <span className="principles__index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                    <details>
                      <summary>{item.summary}</summary>
                      {item.details.map((text) => <p key={text}>{text}</p>)}
                    </details>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <details className="principles__devices" data-reveal>
            <summary>Connected devices · Preview</summary>
            <p>
              On compatible signed-in devices, you can opt in to syncing up to 14 days of daily
              screen-time totals. Using both devices at once can count twice. Android and Windows
              track streaks separately.
            </p>
            <p>
              Automatic Focus sync has its own opt-in. Devices share an end time and keep their
              own app rules. You can also choose a shared session manually. Importing an Android
              limit makes a one-time copy.
            </p>
            <p>
              Live starts and extensions across devices are still in testing. Availability depends
              on your app version and the connected services.
            </p>
          </details>
        </div>
      </section>

      <section
        className="section partner-value"
        id="partner-value"
        aria-labelledby="partner-value-title"
      >
        <div className="container partner-value__grid">
          <div className="partner-value__copy">
            <p className="eyebrow" data-reveal="fade">
              <span className="dot" />
              Partner preview
            </p>
            <h2 id="partner-value-title" data-reveal>
              Why a partner <span className="accent-text">matters.</span>
            </h2>
            <p className="partner-value__lede" data-reveal>
              Sometimes you need a few more minutes. A one-time pass leaves tomorrow’s limit alone.
            </p>
            <ul className="partner-value__reasons">
              {partnerReasons.map((reason, index) => (
                <li key={reason} data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p>{reason}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="partner-card" data-reveal role="group" aria-label="Example partner inbox">
            <div className="partner-card__topline">
              <span className="partner-card__indicator" />
              Your inbox · One-time pass
            </div>
            <p className="partner-card__label">15 more minutes on Instagram</p>
            <div className="partner-card__request">
              <span className="partner-card__icon" aria-hidden="true">
                <ArrowUpRight size={18} />
              </span>
              <div>
                <span className="partner-card__request-title">Instagram</span>
                <span className="partner-card__request-copy">One-time pass</span>
              </div>
              <span className="partner-card__status">Pending</span>
            </div>
            <div className="partner-card__reply">
              <span className="partner-card__avatar" aria-hidden="true">
                MC
              </span>
              <p>
                <strong>Maya Chen</strong>
                <span>Waiting for your decision.</span>
              </p>
            </div>
            <p className="partner-card__note">If you approve, Maya’s daily limit stays the same.</p>
          </div>
        </div>
      </section>
    </>
  );
}
