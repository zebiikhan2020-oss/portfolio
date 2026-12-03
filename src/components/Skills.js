
const skillCategories = [
  {
    title: "Frontend Development",
    number: "01",
    description: "Building modern and responsive user interfaces.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    title: "Backend Development",
    number: "02",
    description: "Developing secure APIs and server-side functionality.",
    skills: [
      "Next.js API Routes",
      "REST APIs",
      "JWT Authentication",
      "Authorization",
      "Nodemailer",
      "Middleware / Proxy",
    ],
  },
  {
    title: "Database",
    number: "03",
    description: "Managing structured data and database operations.",
    skills: [
      "PostgreSQL",
      "Prisma ORM",
      "Database Design",
      "CRUD Operations",
    ],
  },
  {
    title: "Tools & Technologies",
    number: "04",
    description: "Tools I use throughout the development workflow.",
    skills: [
      "VS Code",
      "npm",
      "Git",
      "GitHub",
      "Postman",
    ],
  },
  {
    title: "Deployment & DevOps",
    number: "05",
    description: "Deploying and maintaining web applications.",
    skills: [
      "Vercel",
      "CI/CD",
      "GitHub Deployment",
    ],
  },
  {
    title: "AI Tools & Coding Assistants",
    number: "06",
    description: "Exploring AI-powered tools for development and productivity.",
    skills: [
      "ChatGPT",
      "Claude",
      "Google Gemini",
      "GitHub Copilot",
      "Ollama",
      "Devin",
      "Cursor AI",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#090F1B] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-20"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-11">

          <p className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-400 sm:mb-3 sm:gap-3 sm:text-sm">
            <span className="h-[2px] w-5 bg-blue-500 sm:w-8" />
            My Expertise
            <span className="h-[2px] w-5 bg-blue-500 sm:w-8" />
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Skills & Technologies
            <span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 sm:mt-4 sm:text-sm sm:leading-7">
            Technologies and tools I use to build modern, responsive,
            and scalable web applications.
          </p>

        </div>

        {/* Skills Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">

          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1422]/90 p-4 shadow-xl shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#111C2E] sm:p-5 md:p-6"
              style={{
                animation: `fadeInUp 0.7s ease-out ${index * 0.1}s both`,
              }}
            >

              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-all duration-500 group-hover:bg-blue-500/20" />

              <div className="relative">

                {/* Card Header */}
                <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">

                  <div className="min-w-0">

                    <span className="mb-2 block text-[9px] font-bold tracking-[0.18em] text-blue-500/70 sm:text-[10px]">
                      CATEGORY {category.number}
                    </span>

                    <h3 className="text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-lg">
                      {category.title}
                    </h3>

                  </div>

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-xs font-bold text-blue-400 transition-all duration-300 group-hover:rotate-6 group-hover:bg-blue-500/20 sm:h-9 sm:w-9 sm:text-sm">
                    {category.number}
                  </div>

                </div>

                {/* Description */}
                <p className="mb-3 text-[11px] leading-5 text-gray-500 sm:mb-4 sm:text-xs sm:leading-6">
                  {category.description}
                </p>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] font-medium text-gray-300 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-300 sm:px-2.5 sm:py-1.5 sm:text-xs"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

                {/* Bottom Accent */}
                <div className="mt-4 h-[2px] w-8 rounded-full bg-blue-500/50 transition-all duration-500 group-hover:w-full sm:mt-5" />

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
