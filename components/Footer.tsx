const FIRST = "BHASKAR";
const SECOND = "DEVSECOPS";
const EMAIL = "bhaskarmehta.dev@gmail.com";

const social = [
  { label: "GitHub", <a href: "https://github.com/Carlosmehta" target="_blank" rel="noopener noreferrer">GitHub</a> },
  { label: "LinkedIn", <a href: "https://www.linkedin.com/in/bhaskar-mehta-007b0020b/" target="blank" rel="noopener noreferrer"> linkedIn</a> },
  { label: "X / Twitter", href: "#" },
];

const outline = { WebkitTextStroke: "2px rgba(255,255,255,0.7)" };

function Shapes() {
  return (
    <div className="mt-16 flex items-center justify-between gap-2 md:gap-4">
      {/* four-lobe flower */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <g fill="#c4b5fd">
          <circle cx="30" cy="30" r="24" />
          <circle cx="70" cy="30" r="24" />
          <circle cx="30" cy="70" r="24" />
          <circle cx="70" cy="70" r="24" />
        </g>
      </svg>

      {/* dot grid */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <g fill="#ec4899">
          <circle cx="20" cy="20" r="15" />
          <circle cx="60" cy="20" r="15" />
          <circle cx="20" cy="60" r="15" />
          <circle cx="60" cy="60" r="15" />
        </g>
      </svg>

      {/* half ring */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <path
          d="M10 50 A40 40 0 0 1 90 50 L70 50 A20 20 0 0 0 30 50 Z"
          fill="#e2e8f0"
        />
        <circle cx="50" cy="75" r="18" fill="#e2e8f0" />
      </svg>

      {/* solid circle */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <circle cx="50" cy="50" r="45" fill="#a855f7" />
      </svg>

      {/* zig-zag triangles */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <g fill="#e2e8f0">
          <polygon points="5,10 95,10 50,45" />
          <polygon points="5,90 95,90 50,55" />
        </g>
      </svg>

      {/* orange bowtie */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <g fill="#f59e0b">
          <path d="M50 50 L5 10 A60 60 0 0 0 5 90 Z" />
          <path d="M50 50 L95 10 A60 60 0 0 1 95 90 Z" />
        </g>
      </svg>

      {/* arrow */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <polygon points="50,8 95,92 5,92" fill="#e2e8f0" />
        <polygon points="50,40 72,80 28,80" fill="#000" />
      </svg>

      {/* magenta ring */}
      <svg viewBox="0 0 100 100" className="h-12 w-12 md:h-24 md:w-24">
        <circle
          cx="50"
          cy="50"
          r="34"
          fill="none"
          stroke="#d946ef"
          strokeWidth="24"
        />
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-10 -mt-12 rounded-t-[2.5rem] md:rounded-t-[3.5rem] bg-black px-6 pt-14 pb-10 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Big outlined name */}
          <div
            className="font-display text-5xl md:text-7xl leading-[0.95] text-transparent"
            style={outline}
          >
            <div>{FIRST}</div>
            <div>{SECOND}</div>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-12 text-sm">
            <div>
              <p className="mb-3 font-bold uppercase text-white">Social</p>
              <ul className="space-y-2 text-gray-400">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 font-bold uppercase text-white">Contact</p>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {EMAIL}
                  </a>
                </li>
                <li>Available for remote work</li>
              </ul>
            </div>
          </div>
        </div>

        <Shapes />

        <p className="mt-10 text-xs text-gray-600">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
