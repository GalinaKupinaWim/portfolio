/* The PrepMate design systems, as markup — one per part of the case study.

   PrepMate has two, and they are genuinely different: the 2025 build is set
   in Poppins throughout, and the 2026 AI layer pairs Fraunces display with
   Lexend interface type. Each part documents its own, so the page no longer
   contradicts itself.

   The 2025 values come from the Figma sheet, with swatch colours sampled out
   of the exported image rather than read off its captions — which is how the
   amber below turned out to be labelled #C9C8D3 there.

   The 2026 values are read from the built screens themselves. A system
   documenting something other than what ships is worse than no system. */

type Swatch = { hex: string; role: string };
type ColourGroup = { label: string; swatches: Swatch[] };
type TypeRow = { name: string; weight: string; size: number; face: "display" | "ui" };
type ButtonRow = { name: string; size: number; line: number };

export type System = {
  eyebrow: string;
  displayFace: { name: string; css: string; note: string };
  uiFace?: { name: string; css: string; note: string };
  colours: ColourGroup[];
  type: TypeRow[];
  buttons: ButtonRow[];
  buttonNote: string;
};

const POPPINS = "var(--font-poppins), system-ui, sans-serif";
const FRAUNCES = "var(--font-fraunces), Georgia, serif";
const LEXEND = "var(--font-lexend), system-ui, sans-serif";

export const SYSTEM_2025: System = {
  eyebrow: "2025 build",
  displayFace: { name: "Poppins", css: POPPINS, note: "One family, headlines through captions" },
  colours: [
    {
      label: "Background",
      swatches: [
        { hex: "#FFFFFF", role: "BG / White" },
        { hex: "#F8F8F8", role: "BG / Light grey" },
      ],
    },
    {
      label: "Text",
      swatches: [
        { hex: "#212121", role: "Text / Black" },
        { hex: "#FFFFFF", role: "Text / White" },
        { hex: "#004A61", role: "Text / Deep teal" },
        { hex: "#F0C04A", role: "Accent / Amber" },
      ],
    },
    {
      label: "Button",
      swatches: [
        { hex: "#004A61", role: "Primary / BG" },
        { hex: "#B3B3B3", role: "Primary / BG active" },
        { hex: "#336E81", role: "Secondary / BG · 80%" },
        { hex: "#FFFFFF", role: "Button / Text" },
      ],
    },
  ],
  type: [
    { name: "H1 · Headline", weight: "Semi Bold", size: 25, face: "display" },
    { name: "H2 · Headline", weight: "Semi Bold", size: 18, face: "display" },
    { name: "S1 · Subtitle", weight: "Medium", size: 18, face: "display" },
    { name: "B1 · Body", weight: "Regular", size: 15, face: "display" },
    { name: "B2 · Body", weight: "Regular", size: 14, face: "display" },
    { name: "List options", weight: "Regular", size: 12, face: "display" },
    { name: "Icon labels", weight: "Medium", size: 10, face: "display" },
  ],
  buttons: [
    { name: "Large", size: 16, line: 20 },
    { name: "Medium", size: 15, line: 16 },
    { name: "Small", size: 12, line: 16 },
  ],
  buttonNote: "Button type · Poppins Semi Bold",
};

export const SYSTEM_2026: System = {
  eyebrow: "2026 AI layer",
  displayFace: { name: "Fraunces", css: FRAUNCES, note: "Display — the screen's own voice" },
  uiFace: { name: "Lexend", css: LEXEND, note: "Interface — built for reading proficiency" },
  colours: [
    {
      label: "Ink",
      swatches: [
        { hex: "#0E2A33", role: "Text / Primary" },
        { hex: "#5B6670", role: "Text / Secondary" },
        { hex: "#93A1A9", role: "Text / Muted" },
      ],
    },
    {
      label: "Surface",
      swatches: [
        { hex: "#114B5F", role: "Coach card" },
        { hex: "#F4F6F7", role: "Screen" },
        { hex: "#FFFFFF", role: "Cards" },
        { hex: "#D5DCE1", role: "Border" },
      ],
    },
    {
      label: "Accent",
      swatches: [
        { hex: "#F5C344", role: "Primary action" },
        { hex: "#F0C04A", role: "Progress · emphasis" },
        { hex: "#FDF0D0", role: "Streak / BG" },
        { hex: "#F0A02E", role: "Streak / flame" },
      ],
    },
  ],
  type: [
    { name: "Display · Up next", weight: "Semi Bold", size: 25, face: "display" },
    { name: "Display · Greeting", weight: "Medium", size: 24, face: "display" },
    { name: "Heading", weight: "Semi Bold", size: 18, face: "ui" },
    { name: "Label", weight: "Semi Bold", size: 16, face: "ui" },
    { name: "Body", weight: "Regular", size: 15, face: "ui" },
    { name: "Body · small", weight: "Regular", size: 14, face: "ui" },
    { name: "Emphasis", weight: "Semi Bold", size: 14, face: "ui" },
    { name: "Eyebrow", weight: "Semi Bold", size: 12, face: "ui" },
    { name: "Caption", weight: "Regular", size: 12, face: "ui" },
  ],
  buttons: [
    { name: "Large", size: 16, line: 20 },
    { name: "Medium", size: 15, line: 16 },
    { name: "Small", size: 12, line: 16 },
  ],
  buttonNote: "Button type · Lexend Semi Bold",
};

const WEIGHT: Record<string, number> = { "Semi Bold": 600, Medium: 500, Regular: 400 };

function Panel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-6" style={{ border: "1px solid #E2E8F0" }}>
      <div
        className="font-body text-[0.6875rem] uppercase tracking-[0.14em] font-semibold mb-5"
        style={{ color: "#1E40AF" }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

function FaceName({ name, css, note }: { name: string; css: string; note: string }) {
  return (
    <div className="mb-4">
      <div style={{ fontFamily: css, fontWeight: 600, fontSize: "1.6rem", color: "#0F172A" }}>
        {name}
      </div>
      <div className="font-body" style={{ fontSize: "0.75rem", color: "#64748B", marginTop: "2px" }}>
        {note}
      </div>
    </div>
  );
}

export default function PrepMateDesignSystem({ system }: { system: System }) {
  const faceCss = (f: TypeRow["face"]) =>
    f === "display" ? system.displayFace.css : (system.uiFace ?? system.displayFace).css;

  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Panel label={`Colour · ${system.eyebrow}`}>
          <div className="flex flex-col gap-5">
            {system.colours.map((g) => (
              <div key={g.label}>
                <div className="font-body text-[0.75rem] font-medium mb-3" style={{ color: "#64748B" }}>
                  {g.label}
                </div>
                <div className="flex flex-wrap gap-3">
                  {g.swatches.map((sw, i) => (
                    <div key={g.label + i} style={{ width: "88px" }}>
                      <div
                        className="rounded-lg"
                        style={{
                          height: "44px",
                          background: sw.hex,
                          border: "1px solid rgba(15,23,42,0.12)",
                        }}
                      />
                      <div
                        className="font-body mt-2"
                        style={{ fontSize: "0.6875rem", color: "#0F172A", letterSpacing: "0.02em" }}
                      >
                        {sw.hex}
                      </div>
                      <div
                        className="font-body"
                        style={{ fontSize: "0.6875rem", color: "#64748B", lineHeight: 1.4 }}
                      >
                        {sw.role}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel label={`Typography · ${system.eyebrow}`}>
          <div className={system.uiFace ? "flex flex-wrap gap-x-10 gap-y-2" : ""}>
            <FaceName {...system.displayFace} />
            {system.uiFace && <FaceName {...system.uiFace} />}
          </div>

          <div className="flex flex-col">
            {system.type.map((t, i) => (
              <div
                key={t.name}
                className="flex items-baseline justify-between gap-4 py-2"
                style={{ borderTop: i === 0 ? "none" : "1px solid #EEF2F6" }}
              >
                <span
                  style={{
                    fontFamily: faceCss(t.face),
                    fontSize: `${t.size}px`,
                    fontWeight: WEIGHT[t.weight] ?? 400,
                    color: "#0F172A",
                    lineHeight: 1.3,
                  }}
                >
                  {t.name}
                </span>
                <span className="flex items-baseline gap-4 flex-shrink-0">
                  <span className="font-body" style={{ fontSize: "0.8125rem", color: "#64748B" }}>
                    {t.weight}
                  </span>
                  <span
                    className="font-body text-right"
                    style={{ fontSize: "0.8125rem", color: "#0F172A", width: "38px" }}
                  >
                    {t.size}px
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="font-body text-[0.75rem] font-medium mt-6 mb-3" style={{ color: "#64748B" }}>
            {system.buttonNote}
          </div>
          <div className="flex flex-wrap gap-2">
            {system.buttons.map((b) => (
              <span
                key={b.name}
                className="font-body rounded-md px-3 py-1.5"
                style={{
                  fontSize: "0.75rem",
                  color: "#1E40AF",
                  background: "#EFF6FF",
                  border: "1px solid #BFDBFE",
                }}
              >
                {b.name} · {b.size}/{b.line}
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
