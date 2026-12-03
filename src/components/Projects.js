
const projects = [
  {
    number: "01",
    title: "Salon Management System",
    category: "Full-Stack Web Application",
    description:
      "A complete salon management platform with dedicated Admin, Staff, and Customer modules. It includes appointment management, staff operations, attendance, analytics, and a read-only AI Admin Assistant.",
    features: [
      "Admin, Staff & Customer Dashboards",
      "Appointment & Staff Management",
      "Attendance & Leave Management",
      "Analytics & Business Reports",
      "AI Admin Assistant",
      "Role-Based Authentication",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
      "JWT Authentication",
      "Ollama",
    ],
    liveLink: "https://saloon-management-peach.vercel.app/",
    githubLink:
      "https://github.com/zebiikhan2020-oss/saloon-management",
  },
  {
    number: "02",
    title: "Ecommerce Website (iShop)",
    category: "Full-Stack Ecommerce Application",
    description:
      "A full-stack ecommerce platform featuring dedicated Admin, Seller, and Buyer functionality. It includes product management, shopping cart, orders, payments, wishlist, reviews, messaging, and notifications.",
    features: [
      "Admin, Seller & Buyer Dashboards",
      "Product & Category Management",
      "Shopping Cart & Wishlist",
      "Order & Payment Management",
      "Reviews & Ratings",
      "Messaging & Notifications",
      "Role-Based Authentication",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma ORM",
      "JWT Authentication",
    ],
    liveLink: "https://ecommerce-three-eta-31.vercel.app",
    githubLink:
      "https://github.com/zebiikhan2020-oss/ecommerce",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#090F1B] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-400">
            My Recent Work
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Featured Projects<span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 sm:text-sm">
            A selection of practical projects built with modern
            technologies and real-world problem-solving.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mx-auto max-w-4xl space-y-4 sm:space-y-5">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#0D1422] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30"
            >

              {/* Project Banner */}
              <div className="relative flex min-h-24 items-center justify-between overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#101F3A] via-[#111C2E] to-[#0D1422] px-4 py-4 sm:min-h-28 sm:px-6">

                <div className="pointer-events-none absolute -right-10 -top-24 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl transition-all duration-500 group-hover:bg-blue-500/25" />

                <div className="relative z-10 min-w-0">

                  <span className="mb-2 inline-block rounded-full border border-blue-400/20 bg-blue-400/10 px-2 py-0.5 text-[9px] font-semibold text-blue-300 sm:text-[10px]">
                    {project.category}
                  </span>

                  <h3 className="text-lg font-extrabold leading-tight text-white sm:text-xl md:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                    {project.number === "01" ? (
                      <>
                        Admin <span className="text-blue-400">•</span> Staff{" "}
                        <span className="text-blue-400">•</span> Customer
                      </>
                    ) : (
                      <>
                        Admin <span className="text-blue-400">•</span> Seller{" "}
                        <span className="text-blue-400">•</span> Buyer
                      </>
                    )}
                  </p>

                </div>

                <div className="relative hidden select-none text-6xl font-black text-white/[0.06] transition-transform duration-500 group-hover:scale-110 sm:block md:text-7xl">
                  {project.number}
                </div>

              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-5 md:p-6">

                {/* Description */}
                <p className="text-xs leading-5 text-gray-400 sm:text-sm sm:leading-6">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mt-3.5">

                  <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300">
                    Key Features
                  </h4>

                  <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3">

                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2 py-1.5 transition-colors duration-200 hover:border-blue-500/20 hover:bg-blue-500/[0.04]"
                      >
                        <span className="mt-0.5 shrink-0 text-[10px] font-bold text-blue-400">
                          ✓
                        </span>

                        <span className="text-[10px] leading-4 text-gray-400 sm:text-xs sm:leading-5">
                          {feature}
                        </span>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-3.5 border-t border-white/10 pt-3.5">

                  <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-1.5">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] font-medium text-gray-400 transition-all duration-200 hover:border-blue-500/30 hover:text-blue-300 sm:text-[11px]"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>
                </div>

                {/* Project Links */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-[10px] font-semibold text-white transition-all duration-200 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20 sm:px-3.5 sm:py-2 sm:text-xs"
                  >
                    Live Demo
                    <span>↗</span>
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold text-gray-300 transition-all duration-200 hover:border-blue-500/40 hover:text-blue-400 sm:px-3.5 sm:py-2 sm:text-xs"
                  >
                    GitHub
                    <span>↗</span>
                  </a>

                  <span className="ml-auto hidden text-[10px] font-medium text-gray-600 sm:block">
                    Featured Project
                  </span>

                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
