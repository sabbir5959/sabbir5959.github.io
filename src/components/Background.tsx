/** Fixed page backdrop: engineering grid, soft aurora and a vignette. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-bg" />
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
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 0%, transparent 40%, rgba(7,10,14,0.85) 100%)",
        }}
      />
    </div>
  );
}
