
export default function About() {
  const stats = [
    {
      value: "2+",
      title: "Live Projects",
      description: "Real-world web applications",
      icon: "01",
    },
    {
      value: "Full-Stack",
      title: "Development",
      description: "Frontend, backend and database",
      icon: "02",
    },
    {
      value: "Next.js",
      title: "Main Framework",
      description: "Modern full-stack development",
      icon: "03",
    },
    {
      value: "PostgreSQL",
      title: "Database",
      description: "Relational database management",
      icon: "04",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#070B14] px-4 py-14 sm:px-6 md:px-10 lg:px-16 lg:py-20"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-indigo-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-9">
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-blue-400">
            <span className="h-[2px] w-6 bg-blue-500" />
            Get To Know Me
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            About Me
            <span className="text-blue-500">.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
            A little introduction about my journey, technical background,
            and passion for building meaningful digital experiences.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* About Text */}
          <div className="space-y-4">
            <div className="space-y-4 text-sm leading-7 text-gray-400 sm:text-base sm:leading-7">
              <p>
                I'm{" "}
                <span className="font-semibold text-white">
                  Ishaq Khan
                </span>
                , a Full-Stack Developer passionate about creating
                modern, responsive, and user-friendly web applications.
              </p>

              <p>
                I work with{" "}
                <span className="font-medium text-blue-400">
                  React.js, Next.js, JavaScript, PostgreSQL, and Prisma ORM
                </span>{" "}
                to build complete web solutions, from interactive
                frontend interfaces to backend APIs, authentication,
                and database management.
              </p>

              <p>
                My experience includes developing a{" "}
                <span className="font-semibold text-white">
                  Salon Management System
                </span>{" "}
                with dedicated Admin, Staff, and Customer modules,
                appointment management, attendance, role-based
                authorization, and an AI-powered admin assistant.
              </p>

              <p>
                I have also developed an{" "}
                <span className="font-semibold text-white">
                  Ecommerce Website
                </span>{" "}
                with product management, shopping cart, orders, and
                separate buyer, seller, and admin functionality.
              </p>

              <p>
                I enjoy solving practical problems, exploring new
                technologies, and continuously improving my development
                skills.
              </p>
            </div>

            {/* Projects Link */}
            <div className="pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/20 hover:text-blue-300"
              >
                Explore My Projects

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1422]/80 p-5 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/40 hover:bg-[#111C2E] sm:p-5"
                style={{
                  animation: `fadeInUp 0.7s ease-out ${index * 0.12}s both`,
                }}
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

                <div className="relative">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-gray-600">
                      {stat.icon}
                    </span>

                    <span className="h-2 w-2 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50 transition-transform duration-300 group-hover:scale-150" />
                  </div>

                  <h3 className="break-words text-xl font-extrabold tracking-tight text-blue-400 transition-colors duration-300 group-hover:text-blue-300 sm:text-2xl">
                    {stat.value}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-white">
                    {stat.title}
                  </p>

                  <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">
                    {stat.description}
                  </p>

                  <div className="mt-5 h-[2px] w-8 rounded-full bg-blue-500/50 transition-all duration-300 group-hover:w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
