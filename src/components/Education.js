
const subjects = [
  "Web Engineering",
  "Object-Oriented Programming (OOP)",
  "Programming Fundamentals",
  "Database Management Systems (DBMS)",
  "Artificial Intelligence (AI)",
  "Machine Learning",
  "Data Structures & Algorithms",
  "Software Engineering",
  "Computer Networks",
  "Operating Systems",
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#070B14] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-72 w-72 rounded-full bg-blue-600/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-400 sm:text-sm">
            My Background
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Education<span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 sm:text-sm sm:leading-7">
            My academic journey and foundation in computer science
            and software development.
          </p>
        </div>

        {/* Education Card */}
        <div className="mx-auto max-w-4xl">

          <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0D1422] p-4 shadow-xl shadow-black/10 transition-all duration-300 hover:border-blue-500/30 sm:p-5 md:p-6">

            {/* Accent */}
            <div className="absolute bottom-0 left-0 top-0 w-1 bg-blue-500" />

            {/* Degree Details */}
            <div className="flex items-start gap-3 sm:gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-xl transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:text-2xl">
                🎓
              </div>

              <div className="min-w-0 flex-1">

                <div className="mb-2 flex flex-wrap items-center gap-1.5">

                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-[10px] font-semibold text-blue-400 sm:text-xs">
                    Bachelor's Degree
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-gray-400 sm:text-xs">
                    June 2026
                  </span>

                </div>

                <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                  Bachelor of Science in Computer Science
                </h3>

                <p className="mt-1.5 text-xs font-semibold text-blue-400 sm:text-sm">
                  University of Haripur
                </p>

                <p className="mt-2 max-w-2xl text-xs leading-5 text-gray-400 sm:text-sm sm:leading-6">
                  Developed a foundation in computer science,
                  programming, software development, and modern
                  web technologies.
                </p>

              </div>
            </div>

            {/* Coursework */}
            <div className="mt-4 border-t border-white/10 pt-4 sm:mt-5 sm:pt-5">

              <div className="mb-3 flex items-center justify-between gap-3">

                <h4 className="text-xs font-bold text-gray-200 sm:text-sm">
                  Relevant Coursework
                </h4>

                <span className="text-[10px] font-medium text-gray-500 sm:text-xs">
                  10 Subjects
                </span>

              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 lg:grid-cols-3">

                {subjects.map((subject) => (
                  <div
                    key={subject}
                    className="flex items-start gap-2 rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-2 transition-all duration-200 hover:border-blue-500/30 hover:bg-blue-500/[0.06] sm:px-3 sm:py-2.5"
                  >

                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />

                    <span className="text-[10px] font-medium leading-4 text-gray-400 sm:text-xs sm:leading-5">
                      {subject}
                    </span>

                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
