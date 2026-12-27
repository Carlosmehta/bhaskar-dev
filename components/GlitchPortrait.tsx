
export default function GlitchPortrait() {
  return (
    <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-full select-none lg:block">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain object-left"
      >
        <source
          src="/videos/red-mathematics.mp4"
          type="video/mp4"
        />
      </video>

      {/* Fade the video into the page on the right */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,transparent_24%,rgba(5,5,5,0.55)_44%,rgba(5,5,5,0.85)_64%,#050505_80%)]" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,#050505,transparent)]" />
    </div>
  );
}
