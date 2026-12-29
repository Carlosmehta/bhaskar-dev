const services = [
  {
    number: "01",
    title: "CI/CD Pipeline Security",
    description:
      "Harden your build and deploy pipelines against secrets leaks, dependency attacks, and misconfigurations.",
  },
  {
    number: "02",
    title: "Container & Kubernetes Security",
    description:
      "Image scanning, runtime protection, and secure cluster configuration for containerized workloads.",
  },
  {
    number: "03",
    title: "Infrastructure as Code Review",
    description:
      "Audit Terraform, CloudFormation, and other IaC for security misconfigurations before they hit production.",
  },
  {
    number: "04",
    title: "Cloud Security Posture",
    description:
      "Identify and fix cloud misconfigurations across AWS, GCP, or Azure environments.",
  },
  {
    number: "05",
    title: "Penetration Testing & Reverse Engineering",
    description:
      "Manual and automated testing to uncover vulnerabilities others miss, backed by real reverse-engineering skill.",
  },
];

export default function Services() {
  return (
    <section id="skills" className="relative w-full min-h-screen bg-black overflow-hidden px-6 py-24 md:py-32">
      {/* Floating accent shapes, consistent with About Me */}
      <div className="absolute top-[10%] right-[8%] w-20 h-20 md:w-28 md:h-28 animate-float">
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 opacity-80 shadow-2xl shadow-blue-500/20" />
      </div>
      <div className="absolute bottom-[10%] left-[6%] w-16 h-16 md:w-20 md:h-20 animate-float-slow">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-400 via-fuchsia-500 to-purple-700 opacity-80 shadow-2xl shadow-purple-500/20" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2
          className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent mb-16 text-center"
          style={{ WebkitTextStroke: "2px rgba(255,255,255,0.7)" }}
        >
          SERVICES
        </h2>

        <div className="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="flex gap-6 md:gap-10 py-8 group hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-3xl md:text-4xl font-extrabold text-[var(--color-accent)] shrink-0 w-14">
                {service.number}
              </span>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:translate-x-1 transition-transform">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
