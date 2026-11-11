import './Principles.css';

const principles = [
  {
    title: 'Set your rules.',
    copy: 'Choose your protection preferences before distractions take over.',
  },
  {
    title: 'Choose what to block.',
    copy: 'Pick the websites and content that pull you away from your priorities.',
  },
  {
    title: 'Let Lockin hold the line.',
    copy: 'Your limits stay in place when motivation starts to fade.',
  },
  {
    title: 'See your progress.',
    copy: 'Track your focus over time and build on the days you show up.',
  },
];

const partnerReasons = [
  'A real person helps you stay committed when it gets difficult.',
  'Important protection changes need your partner’s approval.',
  'Steady check-ins turn good intentions into lasting habits.',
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
                A steadier way to focus
              </p>
              <h2 id="principles-title" data-reveal>
                How Lockin <span className="accent-text">works.</span>
              </h2>
              <p className="principles__lede" data-reveal>
                Set the boundary while it’s easy. Lockin helps you keep it when it matters.
              </p>
            </div>

            <ol className="principles__list">
              {principles.map((item, index) => (
                <li key={item.title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
                  <span className="principles__index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="principles__statement" data-reveal>
            <p className="principles__statement-text">
              Decide before the urge. Build the habit one day at a time.
            </p>
          </div>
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
              Better, together
            </p>
            <h2 id="partner-value-title" data-reveal>
              Why a partner <span className="accent-text">matters.</span>
            </h2>
            <p className="partner-value__lede" data-reveal>
              When your resolve dips, someone who believes in your goal helps you stay with it.
            </p>
            <ul className="partner-value__reasons">
              {partnerReasons.map((reason, index) => (
                <li key={reason} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <p>{reason}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="partner-card" data-reveal aria-label="Example partner approval">
            <div className="partner-card__topline">
              <span className="partner-card__indicator" />
              Protection stays yours
            </div>
            <p className="partner-card__label">A change needs a second thought.</p>
            <div className="partner-card__request">
              <span className="partner-card__icon" aria-hidden="true">
                ↗
              </span>
              <div>
                <span className="partner-card__request-title">Limit change request</span>
                <span className="partner-card__request-copy">Sent to your partner</span>
              </div>
              <span className="partner-card__status">Review</span>
            </div>
            <div className="partner-card__reply">
              <span className="partner-card__avatar" aria-hidden="true">
                J
              </span>
              <p>
                <strong>Your partner</strong>
                <span>Here to help you keep your goal.</span>
              </p>
              <span className="partner-card__check" aria-hidden="true">
                ✓
              </span>
            </div>
            <p className="partner-card__note">A pause between impulse and action.</p>
          </div>
        </div>
      </section>
    </>
  );
}
