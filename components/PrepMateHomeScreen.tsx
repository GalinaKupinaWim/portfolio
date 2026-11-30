/* The PrepMate Home screen, shared by two places that must not drift apart:
   the hero, which shows it as a still, and the Phase 06 flow demo, which plays
   it as part of the 24s loop.

   The hero used to draw its own cropped card instead. Readers could not tell
   that the card was part of a phone screen, so the hero now shows the whole
   device and the annotations point into it from the gutter.

   Laid out at a real iPhone's logical width (390pt) and scaled by the frame,
   so the proportions are the design's rather than hand-picked miniatures. */

type HomeScreenProps = {
  /** The swap sheet. Only the flow demo plays it; the hero still omits it. */
  withSheet?: boolean;
  /** The tap rings keyed to the 24s loop. Meaningless on a still. */
  withTaps?: boolean;
};

/* The sheet lists the coach's options with the current one marked. Titles and
   the gain/meta format come from the prototype; the two alternatives' figures
   are illustrative. */
const SWAP_OPTIONS = [
  { title: "Geometry & Trigonometry", gain: "est. +20–40", meta: "10 questions · about 12 min" },
  { title: "Standard English Conventions", gain: "est. +15–30", meta: "12 questions · about 14 min" },
  { title: "Reading · Evidence", gain: "est. +10–25", meta: "8 questions · about 10 min" },
];

/* Icons from the Phase 06 Home design (sat-ai-home.png). Drawn inline rather
   than shipped as images: they sit inside a screen that is laid out at 390pt
   and then scaled by the device frame, so vectors stay sharp at every frame
   size the hero and the flow demo use. */
function IconFlame() {
  return (
    <svg className="cs-ico-flame" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.8 2c.3 3.1 2.4 4 3.7 5.8A6.9 6.9 0 0 1 18 12a6 6 0 0 1-12 .3c0-2.3 1-3.6 2-5 .3 1.2 1 1.9 1.7 2.1.5-2.6-.3-5.2 3.1-7.4z" />
    </svg>
  );
}
function IconHome() {
  return (
    <svg className="cs-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.4 10.6 12 3.4l8.6 7.2V20a1 1 0 0 1-1 1h-4.3v-5.6H8.7V21H4.4a1 1 0 0 1-1-1z" />
    </svg>
  );
}
function IconPractice() {
  return (
    <svg className="cs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20.2 8.1 19 20 7.1a1.6 1.6 0 0 0 0-2.3l-.8-.8a1.6 1.6 0 0 0-2.3 0L5 15.9z" />
    </svg>
  );
}
function IconProgress() {
  return (
    <svg className="cs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="M5 20V12M12 20V4M19 20v-6" />
    </svg>
  );
}
function IconProfile() {
  return (
    <svg className="cs-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="3.8" />
      <path d="M4.6 20.4c.6-3.7 3.7-5.6 7.4-5.6s6.8 1.9 7.4 5.6" />
    </svg>
  );
}
function IconReading() {
  return (
    <svg className="cs-ico-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5.6" y="3.1" width="12.8" height="15.1" rx="1.3" />
      <path d="M5.6 18.2v3.1" />
    </svg>
  );
}

function IconSignal() {
  return (
    <svg className="cs-ico-signal" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
      <rect x="0" y="8.2" width="3" height="3.8" rx="1" />
      <rect x="5" y="5.6" width="3" height="6.4" rx="1" />
      <rect x="10" y="2.9" width="3" height="9.1" rx="1" />
      <rect x="15" y="0" width="3" height="12" rx="1" />
    </svg>
  );
}
function IconWifi() {
  return (
    <svg className="cs-ico-wifi" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <path d="M1.1 4.3a10.4 10.4 0 0 1 13.8 0" />
      <path d="M3.7 7.1a6.6 6.6 0 0 1 8.6 0" />
      <path d="M6.3 9.9a2.7 2.7 0 0 1 3.4 0" />
    </svg>
  );
}
function IconBattery() {
  return (
    <svg className="cs-ico-batt" viewBox="0 0 26 12" fill="none" aria-hidden="true">
      <rect x="0.7" y="0.7" width="21.2" height="10.6" rx="3.2" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
      <rect x="2.3" y="2.3" width="18" height="7.4" rx="1.9" fill="currentColor" />
      <path d="M24 4.4a2.1 2.1 0 0 1 0 3.2z" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

export function PhoneChrome() {
  return (
    <div className="cs-status">
      <span>9:41</span>
      <span className="cs-notch" />
      <span className="cs-status-right">
        <IconSignal />
        <IconWifi />
        <IconBattery />
      </span>
    </div>
  );
}

export function HomeScreen({ withSheet = false, withTaps = false }: HomeScreenProps) {
  return (
    <div className="cs-screen cs-screen-home">
      <PhoneChrome />

      <div className="cs-home-greet">
        <div>
          <div className="cs-home-hi">Hi, Tim</div>
          <div className="cs-home-meta">SAT in 24 days · Goal 1450</div>
        </div>
        <span className="cs-streak">
          <IconFlame />
          <b>12</b> days
        </span>
      </div>

      <div className="cs-card">
        <div className="cs-card-label">◉ Study coach · Up next</div>
        <div className="cs-card-title">Geometry &amp; Trigonometry</div>
        <div className="cs-card-meta">10 questions · about 12 min</div>
        <div className="cs-card-why">
          <span className="cs-warn">!</span>
          <span>
            You missed 2 of 7 Geometry questions on your last test. Both were about circles.
            <span className="cs-card-gain">Could add an estimated 20–40 points</span>
          </span>
        </div>
        <div className="cs-card-actions">
          <span className="cs-btn-primary">Start practice</span>
          <span className="cs-btn-ghost">
            ⇄ Swap
            {withTaps && <span className="cs-tap cs-tap-swap" />}
          </span>
        </div>
      </div>

      <div className="cs-score">
        <div className="cs-score-row">
          <span className="cs-score-label">Your score</span>
          <span className="cs-score-val">
            1330
            <span className="cs-score-target"> → 1450</span>
          </span>
        </div>
        <div className="cs-score-bar">
          <span />
        </div>
        <div className="cs-score-goal">120 points to your goal</div>
      </div>

      <div className="cs-continue">
        <div className="cs-continue-label">Continue where you left off</div>
        <div className="cs-continue-row">
          <span className="cs-continue-icon">
            <IconReading />
          </span>
          <span className="cs-continue-body">
            <span className="cs-continue-name">Reading · Passage 6</span>
            <span className="cs-continue-bar"><span /></span>
          </span>
          <span className="cs-continue-pct">40%</span>
          <span className="cs-continue-chev">›</span>
        </div>
      </div>

      <div className="cs-tabs">
        <span className="cs-tab cs-tab-on">
          <IconHome />
          Home
        </span>
        <span className="cs-tab">
          <IconPractice />
          Practice
        </span>
        <span className="cs-tab">
          <IconProgress />
          Progress
        </span>
        <span className="cs-tab">
          <IconProfile />
          Profile
        </span>
      </div>

      {withSheet && (
        <>
      {/* Swap opens this sheet; the × dismisses it and Home returns. */}
      <div className="cs-sheet-scrim" />
      <div className="cs-sheet">
        <div className="cs-sheet-head">
          <div>
            <div className="cs-sheet-title">Pick a different set</div>
            <div className="cs-sheet-sub">Study coach options, ranked by likely impact</div>
          </div>
          <span className="cs-sheet-close">
            ×
            {withTaps && <span className="cs-tap cs-tap-close" />}
          </span>
        </div>

        {SWAP_OPTIONS.map((o, i) => (
          <div key={o.title} className={`cs-opt${i === 0 ? " cs-opt-current" : ""}`}>
            <div className="cs-opt-row">
              <span className="cs-opt-title">{o.title}</span>
              <span className="cs-opt-gain">{o.gain}</span>
            </div>
            <span className="cs-opt-meta">{o.meta}</span>
          </div>
        ))}

        <div className="cs-sheet-foot">Browse all topics instead</div>
      </div>
        </>
      )}


    </div>
  );
}
