
const experiences = [
  {
    period: "3 Months",
    title: "Full-Stack Developer Intern",
    company: "Redfort 360 Technology",
    type: "Internship",
    description:
      "Gained practical experience in full-stack development, modern web technologies, and real-world development practices.",
    achievements: [
      "Practiced frontend and backend development.",
      "Built responsive web interfaces and worked with APIs.",
      "Improved debugging and problem-solving skills.",
    ],
  },
  {
    period: "6 Months",
    title: "Independent Full-Stack Development",
    company: "Self-Directed Learning",
    type: "Independent Experience",
    description:
      "Strengthened full-stack development skills through continuous learning, coding practice, and hands-on work.",
    achievements: [
      "Practiced JavaScript, React.js, and Next.js.",
      "Worked with REST APIs, PostgreSQL, and Prisma ORM.",
      "Learned authentication and role-based authorization.",
    ],
  },
  {
    period: "Project-Based",
    title: "Full-Stack Web Application Development",
    company: "Salon Management System",
    type: "Personal Project",
    description:
      "Designed and developed a complete Salon Management System with dedicated Admin, Staff, and Customer modules.",
    achievements: [
      "Implemented authentication and role-based access.",
      "Developed appointment and staff management.",
      "Integrated PostgreSQL, Prisma ORM, and application APIs.",
      "Added a read-only AI Admin Assistant using Ollama.",
      "Deployed the application using Vercel.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#090F1B] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-11">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-400 sm:text-sm">
            My Journey
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Experience<span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 sm:text-sm sm:leading-7">
            My professional internship, independent learning, and
            hands-on full-stack development journey.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="mx-auto max-w-4xl space-y-3.5 sm:space-y-4">

          {experiences.map((experience, index) => (
            <article
              key={experience.title}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1422] px-4 py-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-[#111C2E] sm:px-5 sm:py-5 md:px-6"
              style={{
                animation: `fadeInUp 0.7s ease-out ${index * 0.12}s both`,
              }}
            >
              {/* Left Accent */}
              <div className="absolute left-0 top-0 h-full w-1 bg-blue-500/70 transition-all duration-300 group-hover:w-1.5" />

              {/* Header */}
              <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">

                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-blue-400 sm:text-xs">
                      {experience.type}
                    </span>

                    <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                      {experience.period}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-lg">
                    {experience.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-blue-400 sm:text-sm">
                    {experience.company}
                  </p>

                </div>

                <div className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-xs font-bold text-gray-500 transition-all duration-300 group-hover:border-blue-500/30 group-hover:text-blue-400 sm:flex">
                  0{index + 1}
                </div>

              </div>

              {/* Description */}
              <p className="mt-3 text-xs leading-6 text-gray-400 sm:text-sm sm:leading-6">
                {experience.description}
              </p>

              {/* Key Highlights */}
              <div className="mt-3 border-t border-white/10 pt-3">

                <h4 className="mb-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-300 sm:text-xs">
                  Key Highlights
                </h4>

                <ul className="grid gap-x-5 gap-y-1.5 sm:grid-cols-2">
                  {experience.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2 text-xs leading-5 text-gray-400 sm:text-sm sm:leading-6"
                    >
                      <span className="shrink-0 font-bold text-blue-400">
                        ✓
                      </span>

                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
