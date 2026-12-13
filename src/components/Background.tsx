import SignalField from "./SignalField";

/**
 * Fixed page backdrop.
 *
 * Lit from the top-left and the right so the page reads as a room with a
 * light source rather than a black sheet: ambient wash, engineering grid,
 * the live telemetry mesh, then a vignette gentle enough to keep the
 * corners from going flat black.
 */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-bg" />

      {/* ambient wash -- the page's light source */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 12% -5%, rgba(45,224,138,0.17) 0%, transparent 62%)," +
            "radial-gradient(ellipse 70% 60% at 95% 22%, rgba(34,211,238,0.12) 0%, transparent 60%)," +
            "radial-gradient(ellipse 90% 50% at 50% 108%, rgba(45,224,138,0.09) 0%, transparent 65%)",
        }}
      />

      <div className="bg-grid absolute inset-0 opacity-70" />

      <SignalField />

      {/* vignette -- light touch, just enough to settle the edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 95% at 50% 40%, transparent 45%, rgba(5,9,14,0.6) 100%)",
        }}
      />
    </div>
  );
}
