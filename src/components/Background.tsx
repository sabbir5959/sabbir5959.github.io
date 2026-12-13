import MatrixRain from "./MatrixRain";

/**
 * Fixed page backdrop: binary rain, engineering grid, soft aurora, vignette.
 * Layer order matters -- the rain sits furthest back, the vignette on top of
 * it, so text keeps its contrast wherever the rain happens to be dense.
 */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-bg" />

      <MatrixRain />

      <div className="bg-grid mask-fade absolute inset-0" />
      <div
        className="absolute left-1/2 top-[-18rem] h-[36rem] w-[52rem] -translate-x-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, #2de08a 0%, #0e7a4b 45%, transparent 70%)",
        }}
      />
      <div
        className="absolute right-[-10rem] top-[40%] h-[28rem] w-[28rem] rounded-full opacity-[0.08] blur-[130px]"
        style={{ background: "radial-gradient(circle, #15916b 0%, transparent 70%)" }}
      />

      {/* vignette -- keeps the rain from fighting the copy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 110% 80% at 50% 0%, rgba(7,10,14,0.55) 20%, rgba(7,10,14,0.88) 100%)",
        }}
      />
    </div>
  );
}
