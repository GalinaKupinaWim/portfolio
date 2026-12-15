/* The prototype playing its own flow, 24s on a loop.
   Lifted out of the old hero: per the Direction A spec this belongs at the top
   of Phase 06, where the reader already has the context to read it, rather than
   as the first thing a cold visitor meets.

   Device proportions come from the Phase 06 screens (780x1688), and the screen
   is laid out at a real iPhone's logical width (390pt) then scaled, so the
   proportions are correct by construction.

   The flow and its copy come from the real prototype, not invented:

     0-3s    Self-check: weekly check-in, nothing picked
     3-7s    Algebra picked, shown against the coach's suggestion
     7-10s   "Coach's pick" taken
     10-14s  Home: the coach's set is up next
     14-20s  Swap sheet open (6s, long enough to read all three options)
     20-24s  Sheet dismissed, Home again  */

import { HomeScreen, PhoneChrome } from "./PrepMateHomeScreen";

const TOPICS = ["Reading", "Grammar", "Algebra", "Geometry", "Pacing"];

/* Screen 1 — the weekly check-in (states A–C) */
function SelfCheckScreen() {
  return (
    <div className="cs-screen cs-screen-check">
      <PhoneChrome />
      <div className="cs-eyebrow">Weekly check-in</div>
      <div className="cs-title">What do you think you should practise today?</div>
      <div className="cs-sub">Pick one. Then we&rsquo;ll show the coach&rsquo;s suggestion.</div>

      <div className="cs-chips">
        {TOPICS.map((t) => (
          <span
            key={t}
            className={`cs-chip${t === "Algebra" ? " cs-chip-picked" : ""}`}
          >
            {t}
            {t === "Algebra" && <span className="cs-tap cs-tap-algebra" />}
          </span>
        ))}
      </div>

      <div className="cs-compare">
        <div className="cs-compare-col">
          <span className="cs-compare-label">Your pick</span>
          <span className="cs-compare-value">Algebra</span>
        </div>
        <div className="cs-compare-col cs-compare-coach">
          <span className="cs-compare-label">Coach&rsquo;s pick</span>
          <span className="cs-compare-value">Geometry</span>
        </div>
      </div>

      <div className="cs-explain">
        <div className="cs-explain-title">Different from the coach&rsquo;s pick</div>
        <div className="cs-explain-body">
          Practising Algebra helps too. The coach picked Geometry because you missed 2 of 7
          there last test, both about circles.
        </div>
      </div>

      <div className="cs-choice">
        <span className="cs-btn-coach">
          Coach&rsquo;s pick
          <span className="cs-tap cs-tap-coach" />
        </span>
        <span className="cs-btn-mine">My pick</span>
      </div>

      <div className="cs-foot">Shown once a week, not every session.</div>
    </div>
  );
}

/* Screen 2 — Home (states D–F) */
/* The phone on its own, for places that supply their own surroundings — the
   work-section cover, say, which has no caption and no screens documented
   below it. Width drives the other two variables, so the proportions stay
   correct by construction at any size. */
export function PrepMateFlowPhone({ width = 236 }: { width?: number }) {
  return (
    <div
      className="cs-phone cs-phone-static"
      aria-hidden="true"
      style={
        {
          "--phone-w": `${width}px`,
          "--phone-h": `${Math.round(width * 2.164)}px`,
          "--s": (width - 12) / 390,
        } as React.CSSProperties
      }
    >
      <div className="cs-phone-screen">
        <SelfCheckScreen />
        <HomeScreen withSheet withTaps />
      </div>
    </div>
  );
}

export default function PrepMateFlowDemo() {
  return (
    <figure className="cs-flow mt-7 mb-0 mx-0">
      {/* Decorative: every screen here is documented in full below. */}
      <PrepMateFlowPhone />
      <figcaption className="cs-flow-caption font-body text-[0.875rem]">
        The weekly check-in and Home, playing the path a student actually takes: pick a topic, see
        it against the coach&rsquo;s, take either, then swap the set if it still isn&rsquo;t right.
      </figcaption>
    </figure>
  );
}
