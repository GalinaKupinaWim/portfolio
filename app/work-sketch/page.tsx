/* Scratch route — not linked from anywhere, not part of the site.

   Option 2 from the home-page concepts: the featured card plays the real
   PrepMate prototype instead of showing a still. The current section is
   rendered above it so the two can be judged against each other.

   Delete this directory when the decision is made. */

import Link from "next/link";
import PrepMateFlowDemo from "@/components/PrepMateFlowDemo";
import WorkSection from "@/components/WorkSection";
import CaseStudyNav from "@/components/CaseStudyNav";

function Label({ children, note }: { children: React.ReactNode; note: string }) {
  return (
    <div className="px-6 md:px-14 max-w-[1200px] mx-auto pt-16 pb-2">
      <div
        className="font-body text-[0.6875rem] uppercase tracking-[0.14em] font-semibold"
        style={{ color: "#7F1D1D" }}
      >
        {children}
      </div>
      <p className="font-body text-[0.9375rem] leading-[1.7] mt-2 max-w-[62ch]" style={{ color: "#475569" }}>
        {note}
      </p>
    </div>
  );
}

export default function WorkSketch() {
  return (
    <div className="bg-white">
      <CaseStudyNav tag="Layout sketch · not live" />

      <Label note="What the home page does today: a still product shot, with the water ripple on hover.">
        Current
      </Label>
      <WorkSection />

      <Label note="The featured card holds the real prototype. It rests on the weekly check-in and plays the full path on hover — pick a topic, see it against the coach's, take either, swap the set. The other two stay as stills, which is the point: only PrepMate has a working replica, so only PrepMate earns the treatment.">
        Sketch · live screen
      </Label>

      <div className="px-6 md:px-14 max-w-[1200px] mx-auto pb-24">
        <Link
          href="/sat"
          className="proj-card group no-underline text-inherit block overflow-hidden wk-live"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr]">
            <div
              className="relative flex items-center justify-center overflow-hidden"
              style={{ background: "#E8E3DC", minHeight: "560px" }}
            >
              <PrepMateFlowDemo />
              <span
                className="absolute font-body text-[11px] uppercase tracking-[0.14em] wk-hint"
                style={{ bottom: "18px", color: "#7F1D1D" }}
              >
                hover to play
              </span>
            </div>

            <div className="flex flex-col pt-6 md:pt-1 md:pl-10 md:pb-1">
              <div className="font-body text-[11px] tracking-[0.16em] uppercase text-[#4A5565] opacity-70 mb-4">
                01 · PrepMate
              </div>
              <h3
                className="font-heading font-medium text-[#1a1a1a] tracking-[-0.01em]"
                style={{ fontSize: "clamp(1.5rem,2.6vw,2.1rem)", lineHeight: 1.12 }}
              >
                Building an adaptive SAT platform
              </h3>
              <p className="font-body text-[0.98rem] text-[#4A5565] leading-relaxed mt-3 max-w-[42ch]">
                From 0 to 1: Crafting personalized learning journeys and balancing AI autonomy with
                student control.
              </p>
              <div className="mt-auto pt-7">
                <div className="border-t border-[rgba(26,26,26,0.12)] pt-4 font-body text-[13px] text-[#4A5565]">
                  UX/UI Design, Front-End · Team of 3 · Design lead · 2025
                  <span className="block mt-1 font-medium text-[#1B2B4B]">
                    + 2026 AI strategy layer · solo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
