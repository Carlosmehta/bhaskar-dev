import Image from "next/image";

export default function GlitchPortrait() {
  return (
    <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-full select-none lg:block">
      <Image
        src="/portrait.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-contain object-left mix-blend-screen"
      />

      {/* fade the photo into the page on both edges */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,transparent_24%,rgba(5,5,5,0.55)_44%,rgba(5,5,5,0.85)_64%,#050505_80%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(0deg,#050505,transparent)]" />
    </div>
  );
}
