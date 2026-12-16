import Image from "next/image";

/* The SFPL cover: the prototype that shipped, with the tree test's result
   card lifted onto it.

   The card used to show an abstract IA render, which said "information
   architecture" but not "it worked". This says both — the library site on
   the right of the frame, the measurement on the left — and it leaves the
   hotspot notes something real to point at, which an abstract render never
   did.

   The ground is the case study's own paper rather than black, which needed
   the laptop cut out of the matte it was exported on. /images/sfpl-prototype-cut.png
   is sfpl-prototype.jpg with an alpha channel: the pure-black surround
   flood-filled from the border, the edge feathered by a pixel. The .jpg is
   still what the case study page itself shows.

   Every figure comes from app/sfpl/page.tsx and from the two tree-test
   screenshots it publishes: 51% → 78% task success, 9m 59s → 7m 26s,
   8 participants both times.

   Colours are SF from the case study — #EBD9C2 border, #92400E brand,
   #1C1917 dark, #8C7A6B muted — on a #F3EDE4 ground, which is not from
   that palette: it is a warmer, greyer paper than the case study's own
   #FEF8F0, chosen so this card does not read as pale as the NutriWise one
   beside it. */

export default function SFPLCover() {
  return (
    /* The screen is pushed right and the card sits in the space that leaves,
       because the hotspots point at things in the screen — a card centred
       over it would cover the rows the notes are about. */
    <div className="absolute inset-0 overflow-hidden bg-[#F3EDE4] py-8 pl-4 pr-5 flex items-center justify-end [container-type:inline-size]">
      {/* warm paper rather than flat cream: a tan wash behind the screen,
          a fainter brand one under the card, so the halves sit apart */}
      <div
        aria-hidden
        className="absolute right-[-6%] top-1/2 h-[86%] w-[66%] -translate-y-1/2 rounded-[50%] bg-[#EBD9C2]/70 blur-[55px]"
      />
      <div
        aria-hidden
        className="absolute left-[-10%] bottom-[-14%] h-[62%] w-[52%] rounded-[50%] bg-[#92400E]/[0.07] blur-[50px]"
      />

      <Image
        src="/images/sfpl-prototype-cut.png"
        alt="The redesigned San Francisco Public Library site, with the catalogue grouped by task"
        width={600}
        height={507}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="relative w-[68%] h-auto block drop-shadow-[0_18px_28px_rgba(28,25,23,0.22)]"
      />

      {/* Dark on the paper, so the number is the one hard stop in a soft
          frame. Sized as a share of the cover so it keeps its proportions
          in the card, on a phone, and anywhere between. */}
      <div className="absolute left-[4%] bottom-[9%] w-[33%] max-w-[195px] rounded-xl bg-[#1C1917] px-[5%] py-[4%] shadow-[0_14px_34px_rgba(28,25,23,0.28)]">
        <div className="font-body text-[clamp(8px,1.8cqw,10px)] tracking-[0.12em] uppercase text-[#C6B5A3]">
          Tree test, after
        </div>
        <div className="font-heading text-[clamp(19px,5.2cqw,30px)] leading-none font-bold text-[#FEF8F0] mt-1.5">
          78%
        </div>
        <div className="font-body text-[clamp(9.5px,2.2cqw,12px)] leading-snug text-[#E7DBCC] mt-1.5">
          task success, up from <span className="line-through">51%</span>
        </div>
        <div aria-hidden className="mt-2 h-[4px] rounded-full bg-white/15">
          <div className="h-full w-[78%] rounded-full bg-[#D97706]" />
        </div>
        <div className="font-body text-[clamp(8.5px,2cqw,11px)] text-[#C6B5A3] mt-1.5">
          9m 59s → 7m 26s
        </div>
      </div>
    </div>
  );
}
