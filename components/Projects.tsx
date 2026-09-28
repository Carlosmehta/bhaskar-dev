import Image from "next/image";

type Project = {
  number: string;
  name: string;
  category: string;
  link: string;
  images: [string, string, string]; // big, small-top, small-bottom
  fallback: [string, string, string]; // gradient placeholders
};

const projects: Project[] = [
  {
    number: "01",
    name: "Project One",
    category: "CI/CD Pipeline Hardening",
    link: "#",
    images: ["", "", ""],
    fallback: [
      "from-blue-500 via-indigo-500 to-purple-600",
      "from-amber-400 to-orange-500",
      "from-cyan-400 to-blue-500",
    ],
  },
  {
    number: "02",
    name: "Project Two",
    category: "Kubernetes Security Audit",
    link: "#",
    images: ["", "", ""],
    fallback: [
      "from-fuchsia-500 via-purple-500 to-indigo-600",
      "from-emerald-400 to-teal-500",
      "from-pink-400 to-rose-500",
    ],
  },
  {
    number: "03",
    name: "Project Three",
    category: "Cloud Security Posture",
    link: "#",
    images: ["", "", ""],
    fallback: [
      "from-sky-400 via-blue-500 to-indigo-600",
      "from-yellow-300 to-amber-500",
      "from-violet-400 to-purple-600",
    ],
  },
];

function Tile({
  src,
  gradient,
  className,
}: {
  src: string;
  gradient: string;
  className: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl md:rounded-[2rem] bg-gradient-to-br ${gradient} ${className}`}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="relative w-full bg-black px-4 md:px-6 py-24 md:py-32">
      <h2
        className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent mb-16 text-center"
        style={{ WebkitTextStroke: "2px rgba(255,255,255,0.7)" }}
      >
        PROJECTS
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col gap-10">
        {projects.map((project, i) => (
          <article
            key={project.number}
            className="sticky rounded-[2rem] md:rounded-[3rem] border border-white/30 bg-black p-4 md:p-8 shadow-2xl shadow-black"
            style={{ top: `${96 + i * 56}px` }}
          >
            {/* Header row */}
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div className="flex items-center gap-4">
                <span className="font-display text-4xl md:text-6xl leading-none text-white">
                  {project.number}
                </span>
                <div>
                  <p className="text-sm md:text-base font-bold text-white uppercase">
                    {project.name}
                  </p>
                  <p className="text-xs md:text-sm text-gray-400">
                    {project.category}
                  </p>
                </div>
              </div>

              
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/60 px-5 py-2 text-xs md:text-sm font-bold uppercase tracking-wide text-white hover:bg-white hover:text-black transition-colors"
              >
                Live Project
              </a>
            </div>

            {/* Image collage */}
            <div className="grid grid-cols-3 grid-rows-2 gap-3 md:gap-4 h-[240px] md:h-[380px]">
              <Tile
                src={project.images[0]}
                gradient={project.fallback[0]}
                className="col-span-2 row-span-2"
              />
              <Tile
                src={project.images[1]}
                gradient={project.fallback[1]}
                className=""
              />
              <Tile
                src={project.images[2]}
                gradient={project.fallback[2]}
                className=""
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
