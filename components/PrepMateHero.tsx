/* PrepMate case-study hero — Direction A, "one decision, one beat".

   Built from the design reference rather than copied from it: the values below
   are the mockup's, expressed in this codebase's own components and classes.

   The argument the hero makes: one frame where the AI makes a call AND shows
   its reasoning, with a control right beside it that hands the call back. The
   two tags do the explaining a caption used to do below the fold.

   Motion is one beat, 3.2s, played once — not a loop. A cold visitor should be
   able to read a still frame. The 24s flow loop now lives at the top of
   Phase 06, where the reader has the context for it.

     0.0s  card fades up 12px, tags hidden
     0.8s  the two tags fade in with their rules
     1.6s  Swap takes a soft ring, 0.5s, once
     2.4s  the scale strip draws left to right, then everything rests  */

import { HomeScreen } from "./PrepMateHomeScreen";

const SCALE_STOPS = [
  { label: "Settings", lit: false },
  { label: "Self-check", lit: false },
  { label: "Score report", lit: false },
  { label: "Progress", lit: false },
  { label: "Quiz", lit: true },
  { label: "Home", lit: true },
];

/* How the two tags are drawn. "chip" is the pale-blue pill; "note" is a quiet
   grey margin note; "rule" is uppercase heading type under a short solid rule.
   Only the class changes — the markup below is the same for all three. */
export type HeroLabels = "chip" | "note" | "rule";

export default function PrepMateHero({ labels = "chip" }: { labels?: HeroLabels }) {
  return (
    <div id="overview" className={`pm-hero pm-labels-${labels} scroll-mt-24`}>
      <div className="pm-hero-band">
        {/* ── words ── */}
        <div className="pm-words">
          <span className="pm-pill">Product Design · Front-End (HTML/CSS)</span>

          <h1 className="pm-h1">SAT prep that fits the student</h1>

          <p className="pm-sub">
            PrepMate started as a team 0→1 project in 2025. In 2026, I came back alone to build an
            AI coach that guides students on what to do next while keeping them in control of their
            learning.
          </p>
        </div>

        {/* ── the whole screen, so it reads as a phone and not as a fragment ── */}
        <div className="pm-stage">
          {/* The tags sit in the gutter rather than inside the rows they
              annotate: the screen is scaled by the device frame and clipped by
              it, so anything nested would be shrunk and then cut off. Their
              offsets are percentages of the frame, measured against the
              rendered screen — if the Home layout changes, re-check them. */}
          <div className="pm-tag pm-tag-why">
            <span className="pm-tag-chip">The AI picks, and says why</span>
            <span className="pm-tag-rule" />
          </div>
          <div className="pm-tag pm-tag-act">
            <span className="pm-tag-rule" />
            <span className="pm-tag-chip">The student takes it back</span>
          </div>

          <div className="cs-phone cs-phone-static cs-phone-still" aria-hidden="true">
            <div className="cs-phone-screen">
              <HomeScreen />
            </div>
          </div>
        </div>
      </div>

      {/* ── the control model, a strip that still clears the fold ── */}
      <div className="pm-scale">
        <div className="pm-scale-ends">
          <span>Student controls</span>
          <span>AI acts</span>
        </div>
        <div className="pm-scale-bar" />
        <div className="pm-scale-stops">
          {SCALE_STOPS.map((s) => (
            <span key={s.label} className={s.lit ? "pm-stop pm-stop-lit" : "pm-stop"}>
              {s.label}
            </span>
          ))}
        </div>
        <p className="pm-scale-caption">
          For every screen I decided how much the AI does on its own, and how the student takes
          control back.{" "}
          <a href="#ai-layer" className="pm-scale-link">
            See all six →
          </a>
        </p>
      </div>
    </div>
  );
}
