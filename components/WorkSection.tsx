"use client";
import AnnotatedImage, { type Note } from "./AnnotatedImage";
import SFPLCover from "./SFPLCover";
import { PrepMateFlowPhone } from "./PrepMateFlowDemo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

/* The work section as an offset mosaic.

   The old version was a featured card over a two-up grid — legible, and the
   same shape as every other portfolio. Nothing here shares a baseline, so the
   eye has to travel, which is the part that sticks. The intro moved into the
   layout as a left rail rather than sitting above it as a heading block: it
   now reads as the first column of the work rather than a preamble to it.

   PrepMate gets the only portrait slab and holds the playable replica instead
   of a screenshot. The other two carry hotspot notes on the image.

   Why these cards are no longer one big <Link>: an anchor swallows the clicks
   of any button inside it, so a card-wide link and an interactive replica (or
   a hotspot) can't coexist. The heading and an explicit "Read the case study"
   carry the navigation instead — which is also the more accessible shape,
   since a whole-card anchor reads out its entire contents as link text. */

const CARD_RIPPLE = 1.4;
const CARD_SHEEN = 4;

/* Aimed at the two-phone cover on the canvas: the "Why this one" screen in
   front, "Today" behind it to the left. Percentages are of the 1240x775
   composition, measured off the exported cover — redo them if the cover's
   phone scales or overlap change.

   The numbers are from the research tables in app/nutri/page.tsx. A note that
   carries a finding earns its place; a note that restates the heading does not. */
const NUTRI_NOTES: Note[] = [
  {
    // front phone, the whole row of three reason tiles
    x: 56.8,
    y: 62,
    w: 23,
    h: 13,
    title: "Why, not just what",
    body: "67% doubted nutrition apps were effective or worth it — the top barrier in research. So a suggestion shows the three things it was picked on.",
  },
  {
    // front phone, the assumption strip and its Change control
    x: 56.5,
    y: 81.3,
    w: 22,
    h: 9,
    title: "It admits what it guessed",
    body: "It names what it assumed — and lets you change it.",
  },
  {
    // back phone, the tangerine dinner row
    x: 39.4,
    y: 63,
    w: 15.5,
    h: 11,
    title: "Nothing lands by itself",
    body: "Tangerine is a proposal — nothing moves until you add.",
  },
];

/* No coordinates: these say something true about the work without claiming a
   place on the cover. Give them boxes only once that image has been measured
   the way the NutriWise one was — and ground the copy in the write-up while
   you're there. */
/* Measured off the rendered cover, not estimated: the prototype sits at
   32.81% / 7.02% of the cover and fills 63.58% × 85.96% of it, so each box
   below is that mapping applied to the element's place in the 600×507
   export. Re-measure if the cover's padding or the screen's width changes. */
const SFPL_NOTES: Note[] = [
  {
    x: 53.9,
    y: 38.4,
    w: 16.7,
    h: 4.4,
    title: "Grouped by task",
    body: "Library Catalog, Events & Workshops, Teens & Kids — grouped by what patrons came to do, not by the department that owns it.",
  },
  {
    x: 64.6,
    y: 69.3,
    w: 38.3,
    h: 11,
    title: "What they couldn’t find",
    body: "E-books and audiobooks, surfaced under the catalogue. The four worst tasks went from under 25% success to 63–100%.",
  },
  {
    x: 67,
    y: 35.1,
    w: 5.9,
    h: 3.8,
    title: "Still unresolved",
    body: "Disability assistance went the other way — 75% down to 50%. The one result the restructure made worse.",
  },
];

type Project = {
  num: string;
  name: string;
  href: string;
  /* A cover is either an exported image or a built composition — never both. */
  image?: string;
  cover?: React.ReactNode;
  title: string;
  desc: string;
  meta: string;
  notes: Note[];
  idPrefix: string;
  fit?: "cover" | "contain";
  bgColor?: string;
};

const annotated: Project[] = [
  {
    num: "02",
    name: "NutriWise",
    href: "/nutri",
    image: "/images/nutri-cover.webp",
    title: "Personalized nutrition, on your terms",
    desc: "Solo build. Turning user research into an AI-powered nutrition experience, designing a mixed-initiative approach that builds trust through transparent insights and meaningful user involvement.",
    meta: "Solo · Research to build · Mobile · 2025",
    notes: NUTRI_NOTES,
    idPrefix: "nutri",
  },
  {
    num: "03",
    name: "SF Public Library",
    href: "/sfpl",
    cover: <SFPLCover />,
    title: "Rebuilding a library’s information architecture",
    desc: "Restructuring navigation and content to help patrons find and access library services faster and with less frustration.",
    meta: "IA · Research · Team of 3 · Website · 2024",
    notes: SFPL_NOTES,
    idPrefix: "sfpl",
    bgColor: "#F3EDE4",
  },
];

/* Whole-card click, without wrapping the card in an anchor.

   The card can't be one big <Link>: the hotspot pills on the cover are real
   buttons, and an anchor swallows their clicks. So the card stays plain markup
   and the click is delegated — anything that is itself a control (the heading
   link, "Read the case study", a hotspot pill) handles its own click and we
   stay out of the way. The headline link is still a real anchor underneath, so
   keyboard, middle-click and the crawler all see a normal link. */
function useCardNav(href: string) {
  const router = useRouter();
  return useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const hit = e.target as HTMLElement;
      if (hit.closest("a, button, input, textarea, select, [role='button']")) return;
      // a click that ends a text selection is a selection, not a navigation
      if (window.getSelection()?.toString()) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
      router.push(href);
    },
    [href, router]
  );
}

function CaseHeading({ p }: { p: Project }) {
  return (
    <Link href={p.href} className="group no-underline block">
      <h3 className="font-heading text-[1.5rem] font-medium text-[#1a1a1a] tracking-[-0.01em] leading-snug group-hover:text-[#1B2B4B] transition-colors duration-200 motion-reduce:transition-none">
        {p.title}
      </h3>
    </Link>
  );
}

function ReadLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="group mt-4 inline-flex items-center gap-1.5 font-body text-[13px] font-medium text-[#1B2B4B] no-underline"
    >
      Read the case study
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </Link>
  );
}

function AnnotatedCard({ p }: { p: Project }) {
  const navigate = useCardNav(p.href);
  return (
    <div className="proj-card" onClick={navigate}>
      {/* The note count advertised something hidden. The titles are visible
          under the image now, so the chip was just saying it twice. */}
      <div className="pb-3">
        <span className="font-body text-[11px] tracking-[0.16em] uppercase text-[#4A5565] opacity-70">
          {p.num} · {p.name}
        </span>
      </div>

      {p.cover ? (
        <AnnotatedImage notes={p.notes} idPrefix={p.idPrefix} bgColor={p.bgColor}>
          {p.cover}
        </AnnotatedImage>
      ) : (
        <AnnotatedImage
          src={p.image}
          alt={p.title}
          notes={p.notes}
          idPrefix={p.idPrefix}
          sizes="(max-width: 768px) 100vw, 50vw"
          strength={CARD_RIPPLE}
          sheen={CARD_SHEEN}
          fit={p.fit}
          bgColor={p.bgColor}
        />
      )}

      <div className="mt-[18px]">
        <CaseHeading p={p} />
        <p className="font-body text-[0.92rem] text-[#4A5565] leading-relaxed mt-2 max-w-[46ch]">
          {p.desc}
        </p>
        <p className="font-body text-[12px] text-[#4A5565] mt-3">{p.meta}</p>
        <ReadLink href={p.href} />
      </div>
    </div>
  );
}

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const navigatePrepMate = useCardNav("/sat");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const revealEls = el.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number((entry.target as HTMLElement).dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el, i) => {
      el.dataset.delay = String(i * 120);
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="work-sec" className="px-5 md:px-16 py-20">
      <div className="reveal mb-10 border-b border-[rgba(26,26,26,0.16)] pb-5">
        <h2
          className="font-body font-medium text-[#1a1a1a]"
          style={{ fontSize: "clamp(1.6rem,4vw,2.8rem)" }}
        >
          work.
        </h2>
      </div>

      {/* Row one: the intro as a left rail, PrepMate as the only portrait slab */}
      <div className="flex flex-wrap gap-10 items-start">
        <div className="reveal flex-[1_1_280px] min-w-0 border-l border-[rgba(26,26,26,0.2)] pl-6">
          <p className="font-heading text-[1.25rem] leading-[1.5] text-[#1a1a1a]">
            I design systems that have to explain themselves — why this, what it&rsquo;s based on,
            where to go next. An adaptive SAT platform, an AI nutrition app, and a public
            library&rsquo;s information architecture.
          </p>
        </div>

        <div
          className="reveal proj-card flex-[999_1_520px] min-w-0"
          onClick={navigatePrepMate}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3">
            <span className="font-body text-[11px] tracking-[0.16em] uppercase text-[#4A5565] opacity-70">
              01 · PrepMate
            </span>
            <span className="font-body text-[11px] tracking-[0.12em] uppercase text-[#7F1D1D] font-medium">
              The flow, on a loop
            </span>
          </div>

          {/* The cover is the case study's own flow demo — the prototype
              playing itself on a 24s loop. It brings its own device frame, so
              this one supplies only the ground it stands on.

              That ground is PrepMate's, not a second NutriWise: the organic
              blobs and the dashed circle were NutriWise's grammar. Here the
              coach card's own ink becomes the whole field and the screen is
              the only lit thing on the card — which is how the flow was drawn
              to be read. Every colour is SYSTEM_2026 from the case study's
              own system sheet: #0E2A33 ink, #F5C344 action amber, #F0A02E
              streak flame. */}
          <div className="relative overflow-hidden px-6 py-10 md:px-10 flex items-center justify-center bg-[#0E2A33]">
            {/* graph paper, ruled in light this time — squared paper is what
                test prep looks like, and it keeps the field from going flat */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />
            {/* The device's bezel is near-black and the ground is nearly as
                dark, so the silhouette needs something behind it: a warm cast
                first, then a cooler one tight to the phone. Without these the
                frame disappears and the screen looks like a floating card. */}
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[560px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[#F5C344]/[0.10] blur-[70px]"
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 h-[520px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-[40px] bg-[#2A6A7F]/40 blur-[40px]"
            />
            {/* The chip that used to sit top-left said "It shows its work" —
                a caption for the whole 24 seconds, parked away from anything
                it described. These four point instead, and hand over to each
                other as the loop plays — ask, compare, pick, hand back — so
                there is never a note beside a screen it does not describe.
                The last two are the case study's own margin notes, the pair
                that annotate this exact screen in the hero, so the card and
                the page it opens make one argument in one wording. Styling,
                placement and timing live in globals.css under .pm-card-note;
                the windows there are read off the loop's own keyframes. */}
            <div aria-hidden className="pm-card-note pm-card-note-ask">
              <span className="pm-card-note-rule" />
              <span className="pm-card-note-text">It asks before it tells</span>
            </div>
            <div aria-hidden className="pm-card-note pm-card-note-compare">
              <span className="pm-card-note-rule" />
              <span className="pm-card-note-text">Your pick, beside the coach&rsquo;s</span>
            </div>
            <div aria-hidden className="pm-card-note pm-card-note-why">
              <span className="pm-card-note-rule" />
              <span className="pm-card-note-text">The AI picks, and says why</span>
            </div>
            <div aria-hidden className="pm-card-note pm-card-note-act">
              <span className="pm-card-note-rule" />
              <span className="pm-card-note-text">The student takes it back</span>
            </div>

            <PrepMateFlowPhone width={240} />
          </div>

          <div className="mt-5">
            <Link href="/sat" className="group no-underline block">
              <h3
                className="font-heading font-medium text-[#1a1a1a] tracking-[-0.01em] group-hover:text-[#1B2B4B] transition-colors duration-200 motion-reduce:transition-none"
                style={{ fontSize: "clamp(1.5rem,2.6vw,1.95rem)", lineHeight: 1.15 }}
              >
                Building an adaptive SAT platform
              </h3>
            </Link>
            <p className="font-body text-[0.98rem] text-[#4A5565] leading-relaxed mt-2.5 max-w-[52ch]">
              From 0 to 1: Crafting personalized learning journeys and balancing AI autonomy with student control.
            </p>
            <p className="font-body text-[13px] text-[#4A5565] mt-4 pt-3.5 border-t border-[rgba(26,26,26,0.12)]">
              UX/UI Design, Front-End · Team of 3 · Design lead · 2025
              <span className="block mt-1 font-medium text-[#1B2B4B]">
                + 2026 AI strategy layer · solo
              </span>
            </p>
            <ReadLink href="/sat" />
          </div>
        </div>
      </div>

      {/* Row two: offset against each other, not against a grid line */}
      <div className="flex flex-wrap gap-10 items-start mt-16">
        <div className="reveal flex-[1_1_340px] min-w-0">
          <AnnotatedCard p={annotated[0]} />
        </div>
        <div className="reveal flex-[1_1_340px] min-w-0 md:mt-[140px]">
          <AnnotatedCard p={annotated[1]} />
        </div>
      </div>
    </section>
  );
}
