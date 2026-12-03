
const services = [
  {
    number: "01",
    icon: "💻",
    title: "Frontend Development",
    description:
      "Building modern, responsive, and user-friendly interfaces using React.js, Next.js, JavaScript, and Tailwind CSS.",
    skills: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
  },
  {
    number: "02",
    icon: "⚙️",
    title: "Full-Stack Web Applications",
    description:
      "Developing complete web applications with frontend, backend APIs, authentication, authorization, and database integration.",
    skills: ["Next.js", "REST APIs", "JWT", "PostgreSQL"],
  },
  {
    number: "03",
    icon: "📊",
    title: "Dashboard Development",
    description:
      "Creating admin panels and management dashboards with organized layouts, role-based access, and practical functionality.",
    skills: ["Admin Panels", "CRUD", "Role-Based Access", "Analytics"],
  },
  {
    number: "04",
    icon: "🗄️",
    title: "Database Integration",
    description:
      "Designing and integrating databases, managing application data, and building reliable database-driven applications.",
    skills: ["PostgreSQL", "Prisma ORM", "Database Design", "CRUD"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#070B14] px-4 py-14 sm:px-6 md:px-10 lg:px-16 lg:py-20"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-11">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            <span className="h-[2px] w-6 bg-blue-500" />
            What I Do
            <span className="h-[2px] w-6 bg-blue-500" />
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My Services
            <span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
            I help turn ideas into functional, responsive, and
            user-friendly web applications using modern technologies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {services.map((service, index) => (
            <div
              key={service.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1422]/90 p-5 shadow-xl shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/40 hover:bg-[#111C2E] sm:p-6"
              style={{
                animation: `fadeInUp 0.7s ease-out ${index * 0.12}s both`,
              }}
            >
              {/* Card Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

              <div className="relative">
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-2xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-blue-500/20">
                    {service.icon}
                  </div>

                  <span className="text-3xl font-extrabold tracking-tight text-gray-700/60 transition-colors duration-300 group-hover:text-blue-500/70">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <h3 className="mb-2 mt-5 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-xl">
                  {service.title}
                </h3>

                <p className="text-sm leading-6 text-gray-400">
                  {service.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-gray-300 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300 sm:text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="mt-6 h-[2px] w-10 rounded-full bg-blue-500/50 transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
