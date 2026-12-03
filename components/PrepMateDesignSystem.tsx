/* The PrepMate design system, rebuilt as markup.

   It used to be one wide PNG of a Figma sheet: a dozen panels shrunk to
   thumbnail size inside a bordered box, where none of the hexes or type specs
   could actually be read. The tokens below are the same ones, lifted from that
   sheet — swatch colours verified by sampling the image rather than by reading
   its captions, which is how the amber below turned out to be mislabelled.

   The full sheet still follows, for the components, icons and pop-ups this
   does not reproduce. */

const COLOUR_GROUPS = [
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
];

const TYPE_SCALE = [
  { name: "H1 · Headline", weight: "Semi Bold", size: 25 },
  { name: "H2 · Headline", weight: "Semi Bold", size: 18 },
  { name: "S1 · Subtitle", weight: "Medium", size: 18 },
  { name: "B1 · Body", weight: "Regular", size: 15 },
  { name: "B2 · Body", weight: "Regular", size: 14 },
  { name: "List options", weight: "Regular", size: 12 },
  { name: "Icon labels", weight: "Medium", size: 10 },
];

const BUTTON_TYPE = [
  { name: "Large", size: 16, line: 20 },
  { name: "Medium", size: 15, line: 16 },
  { name: "Small", size: 12, line: 16 },
];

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

export default function PrepMateDesignSystem() {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Panel label="Colour">
          <div className="flex flex-col gap-5">
            {COLOUR_GROUPS.map((g) => (
              <div key={g.label}>
                <div
                  className="font-body text-[0.75rem] font-medium mb-3"
                  style={{ color: "#64748B" }}
                >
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
                          // Light swatches need an edge or they vanish on white.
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

        <Panel label="Typography">
          <div
            className="mb-5"
            style={{
              fontFamily: "var(--font-poppins), system-ui, sans-serif",
              fontWeight: 600, fontSize: "1.75rem", color: "#0F172A", letterSpacing: "-0.01em",
            }}
          >
            Poppins
          </div>
          <div className="flex flex-col">
            {TYPE_SCALE.map((t, i) => (
              <div
                key={t.name}
                className="flex items-baseline justify-between gap-4 py-2.5"
                style={{ borderTop: i === 0 ? "none" : "1px solid #EEF2F6" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-poppins), system-ui, sans-serif",
                    fontSize: `${t.size}px`,
                    fontWeight: t.weight === "Semi Bold" ? 600 : t.weight === "Medium" ? 500 : 400,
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

          <div
            className="font-body text-[0.75rem] font-medium mt-6 mb-3"
            style={{ color: "#64748B" }}
          >
            Button type · Semi Bold
          </div>
          <div className="flex flex-wrap gap-2">
            {BUTTON_TYPE.map((b) => (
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

      <div className="mt-4">
        <Panel label="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="font-body rounded-lg"
              style={{
                background: "#004A61", color: "#FFFFFF",
                fontSize: "16px", lineHeight: "20px", fontWeight: 600, padding: "12px 24px",
              }}
            >
              Continue
            </span>
            <span
              className="font-body rounded-lg"
              style={{
                background: "#336E81", color: "#FFFFFF",
                fontSize: "15px", lineHeight: "16px", fontWeight: 600, padding: "11px 20px",
              }}
            >
              Score details
            </span>
            <span
              className="font-body rounded-md"
              style={{
                background: "#F0C04A", color: "#0E2A33",
                fontSize: "12px", lineHeight: "16px", fontWeight: 600, padding: "7px 14px",
              }}
            >
              Pass
            </span>
            <span
              className="font-body rounded-lg"
              style={{
                background: "#B3B3B3", color: "#FFFFFF",
                fontSize: "15px", lineHeight: "16px", fontWeight: 600, padding: "11px 20px",
              }}
            >
              Practice similar
            </span>
            <span className="font-body" style={{ fontSize: "0.75rem", color: "#64748B" }}>
              primary · secondary · tertiary · inactive
            </span>
          </div>
        </Panel>
      </div>
    </div>
  );
}
