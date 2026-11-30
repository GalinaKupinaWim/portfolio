/* The control model, as an index.

   This used to sit under the hero, ~800px above the six screens it names.
   A reader met it before they knew there were six screens, before they knew
   what "lit" meant, and before the meta block they actually came for — so it
   could not be parsed where it stood.

   Its six labels ARE the six screens, so it belongs directly above them,
   where it reads as a map of what follows rather than as an abstract claim. */

const SCALE_STOPS = [
  { label: "Settings", lit: false },
  { label: "Self-check", lit: false },
  { label: "Score report", lit: false },
  { label: "Progress", lit: false },
  { label: "Quiz", lit: true },
  { label: "Home", lit: true },
];

export default function PrepMateControlScale() {
  return (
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
        control back. The two lit here are the ones where the coach acts first.
      </p>
    </div>
  );
}
