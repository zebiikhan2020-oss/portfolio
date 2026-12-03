
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/zebiikhan2020-oss",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/m-ishaq-khan-997a74319",
  },
  {
    label: "Email",
    href: "mailto:webdev0317@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            Ishaq Khan
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Full-Stack Developer
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-center text-xs text-gray-500 sm:text-right">
          © 2026 Ishaq Khan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
