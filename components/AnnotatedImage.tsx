"use client";
import WaterImage from "./WaterImage";
import { useEffect, useState } from "react";

/* A case-study image that explains itself on hover.

   Everything lives on the image now: the titles sit along the top as quiet
   pills, and pointing at one dims the picture, boxes the place it refers to,
   and writes the note underneath. At rest the cover is completely clean —
   which is the whole reason the earlier numbered discs came off it.

   Pills along the top, the note along the bottom: it reads as a caption under
   the work rather than a label floating over it, and the two never compete
   for the same corner.

   Why the pills and the note carry their own dark panels instead of sitting
   on the dim: the dim is deliberately light so the work stays visible, and
   white text on it measures about 2:1. On the panels it is 11:1.

   The overlay reveals on hover and on focus-within, so it is reachable by
   keyboard; each button also carries its note in full for screen readers,
   which is why the box and the visible note are aria-hidden. */

export type Note = {
  /* Centre of the highlight as a percentage of the image box, with the size
     of the thing being pointed at. Percentages rather than pixels so the box
     travels with the image as the column reflows; re-measure whenever the
     image changes. Omit w/h and it falls back to a small square.

     Leave x/y off entirely for a note that isn't about one place on the
     image — it then just reads, with no box and no dim. A highlight aimed at
     roughly the right area is worse than none: it tells the reader to look
     somewhere, and the thing isn't there. */
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  title: string;
  body: string;
};

type Props = {
  /* Either an image to annotate, or a composition to annotate. A cover that
     is built rather than exported — the SFPL one, which lays a result card
     over the prototype — comes in as children; the pills, the dim, the box
     and the note panel work the same either way, because they only ever
     measured the stage, never the picture. */
  src?: string;
  alt?: string;
  children?: React.ReactNode;
  notes: Note[];
  idPrefix: string;
  sizes?: string;
  strength?: number;
  sheen?: number;
  fit?: "cover" | "contain";
  bgColor?: string;
  aspect?: string;
};

const PANEL = "rounded-xl bg-[#1B2B4B]/[0.92] text-white";

export default function AnnotatedImage({
  src,
  alt,
  children,
  notes,
  idPrefix,
  sizes,
  strength,
  sheen,
  fit = "cover",
  bgColor,
  aspect = "16 / 10",
}: Props) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const lit = active === null ? null : notes[active];
  const spot = lit && lit.x !== undefined && lit.y !== undefined ? lit : null;
  const note = lit && (
    <p
      aria-hidden
      className={`${PANEL} w-full px-3.5 py-2.5 font-body text-[12.5px] leading-relaxed`}
    >
      {lit.body}
    </p>
  );

  return (
    <div
      className="group relative overflow-hidden"
      style={{ aspectRatio: aspect, background: bgColor || "#e0ddd7" }}
      onMouseLeave={() => setActive(null)}
    >
      {children ?? (
        <WaterImage
          src={src!}
          alt={alt!}
          fill
          sizes={sizes!}
          strength={strength!}
          sheen={sheen!}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      )}

      {/* A box traced round the element plus an enormous spread shadow: one
          element does both the highlight and the dim, so they can never drift
          apart. A rectangle rather than a circle because everything being
          pointed at is a row or a tile — a circle either clips the ends of a
          line or swallows its neighbours. */}
      {spot && (
        <span
          aria-hidden
          className="absolute rounded-lg border-2 border-white/90"
          style={{
            left: `${spot.x! - (spot.w ?? 9) / 2}%`,
            top: `${spot.y! - (spot.h ?? 9) / 2}%`,
            width: `${spot.w ?? 9}%`,
            height: `${spot.h ?? 9}%`,
            boxShadow: "0 0 0 9999px rgba(27,43,75,0.32), 0 2px 10px rgba(26,26,26,0.25)",
          }}
        />
      )}

      <div className="absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-200 motion-reduce:transition-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto">
        <div className="absolute left-3 right-3 top-3 flex flex-col items-start gap-2">
          <div className="flex flex-wrap gap-2">
            {notes.map((n, i) => (
              <button
                key={n.title}
                type="button"
                aria-expanded={active === i}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive((a) => (a === i ? null : a))}
                onClick={() => setActive((a) => (a === i ? null : i))}
                className={`${PANEL} min-h-[32px] px-3 font-body text-[11.5px] leading-none transition-colors duration-150 motion-reduce:transition-none ${
                  active === i ? "bg-[#7F1D1D]/[0.95] font-medium" : "hover:bg-[#1B2B4B]"
                }`}
              >
                {n.title}
                <span className="sr-only">. {n.body}</span>
              </button>
            ))}
          </div>
        </div>

        {lit && <div className="absolute left-3 right-3 bottom-3 flex">{note}</div>}
      </div>
    </div>
  );
}
