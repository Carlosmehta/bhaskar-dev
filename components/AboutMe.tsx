export default function AboutMe() {
  return (
    <section id="about" className="relative w-full min-h-screen bg-black flex items-center justify-center overflow-hidden px-6">
      {/* Floating shape - top left (silver asterisk) */}
      <div className="absolute top-[15%] left-[8%] w-20 h-20 md:w-28 md:h-28 animate-float-slow">
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-gray-200 via-gray-400 to-gray-600 opacity-90 blur-[1px] rotate-45 shadow-2xl shadow-white/10" />
      </div>

      {/* Floating shape - top right (blue/purple cube) */}
      <div className="absolute top-[12%] right-[6%] w-24 h-24 md:w-32 md:h-32 animate-float">
        <div className="w-full h-full rounded-3xl bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 opacity-90 shadow-2xl shadow-blue-500/30" />
      </div>

      {/* Floating shape - bottom right (purple flower) */}
      <div className="absolute bottom-[15%] right-[10%] w-16 h-16 md:w-20 md:h-20 animate-float-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 via-fuchsia-500 to-purple-700 opacity-90 shadow-2xl shadow-purple-500/30" />
      </div>

      {/* Center content */}
      <div className="relative z-10 text-center max-w-2xl">
        <h2
          className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent mb-8"
          style={{
            WebkitTextStroke: "2px rgba(255,255,255,0.7)",
          }}
        >
          ABOUT ME
        </h2>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
          With over 3+ of experience, I specialize in DevSecOps —
          securing pipelines, hardening infrastructure, and I love
          collaborating with teams who care about shipping safely.
        </p>
      </div>
    </section>
  );
}
