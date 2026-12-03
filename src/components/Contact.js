
const contactDetails = [
  {
    label: "Email",
    value: "webdev0317@gmail.com",
    description: "Feel free to contact me for opportunities.",
    link: "mailto:webdev0317@gmail.com",
    icon: "✉",
  },
  {
    label: "Phone",
    value: "+92 317 1324941",
    description: "Available for professional communication.",
    link: "tel:+923171324941",
    icon: "☎",
  },
  {
    label: "GitHub",
    value: "github.com/zebiikhan2020-oss",
    description: "Explore my projects and code.",
    link: "https://github.com/zebiikhan2020-oss",
    external: true,
    icon: "⌘",
  },
  {
    label: "LinkedIn",
    value: "M. Ishaq Khan",
    description: "Connect with me professionally.",
    link: "https://www.linkedin.com/in/m-ishaq-khan-997a74319",
    external: true,
    icon: "in",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#090F1B] px-4 py-14 sm:px-8 md:px-12 lg:px-20 lg:py-20"
    >
      {/* Background Glow Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10">

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-400 sm:text-sm">
            Get In Touch
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Let's Work Together
            <span className="text-blue-500">.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-gray-400 sm:text-sm sm:leading-7">
            Have a project idea, collaboration opportunity, or just want
            to connect? I would love to hear from you.
            Let's build something meaningful together.
          </p>

        </div>

        {/* Contact Card */}
        <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0D1422]/90 p-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6 md:p-7">

          {/* Card Heading */}
          <div className="mb-5">

            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-xl text-blue-400">
              ✦
            </div>

            <h3 className="text-lg font-bold text-white sm:text-xl">
              Contact Information
            </h3>

            <p className="mt-1.5 text-xs leading-5 text-gray-400 sm:text-sm">
              You can reach me through the following platforms.
            </p>

          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:gap-3">

            {contactDetails.map((detail) => (
              <a
                key={detail.label}
                href={detail.link}
                target={detail.external ? "_blank" : undefined}
                rel={
                  detail.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#111C2E] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#14233A] hover:shadow-xl hover:shadow-blue-950/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:p-4"
              >

                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/0 blur-3xl transition-all duration-500 group-hover:bg-blue-500/15" />

                <div className="relative z-10">

                  {/* Icon & Label */}
                  <div className="mb-3 flex items-center justify-between">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-base font-bold text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white">
                      {detail.icon}
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400/70 sm:text-xs">
                      {detail.label}
                    </span>

                  </div>

                  {/* Contact Value */}
                  <p className="break-all text-xs font-bold leading-5 text-white transition-colors duration-300 group-hover:text-blue-300 sm:text-sm">
                    {detail.value}
                  </p>

                  {/* Description */}
                  <p className="mt-1.5 min-h-10 text-[10px] leading-5 text-gray-400 sm:text-xs">
                    {detail.description}
                  </p>

                  {/* Connect Link */}
                  <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5">

                    <span className="text-[10px] font-semibold text-blue-400 transition-all duration-300 group-hover:text-blue-300 sm:text-xs">
                      Click to connect
                    </span>

                    <span className="text-sm text-blue-400 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>

                  </div>

                </div>
              </a>
            ))}

          </div>

          {/* Bottom Message */}
          <div className="mt-5 border-t border-white/10 pt-4 text-center">

            <p className="text-xs text-gray-400">
              Looking forward to working with you!
            </p>

            <p className="mt-1 text-xs font-semibold text-blue-400">
              Let's create something amazing together.
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
