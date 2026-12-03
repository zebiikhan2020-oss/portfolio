
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#070B14]/90 px-6 py-5 shadow-xl shadow-black/20 backdrop-blur-xl sm:px-10 lg:px-12">
      <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-6">

        {/* Logo */}
        <Link
          href="/"
          onClick={() => {
            setMenuOpen(false);
            setActiveSection("home");
          }}
          className="shrink-0 text-3xl font-extrabold tracking-tight text-white transition-transform duration-300 hover:scale-105"
        >
          Ishaq<span className="text-blue-500">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(sectionId)}
                className={`relative whitespace-nowrap py-2 text-[15px] font-semibold transition-colors duration-300 ${
                  isActive
                    ? "text-blue-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-blue-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Hire Me */}
        <a
          href="mailto:webdev0317@gmail.com"
          className="hidden shrink-0 rounded-xl bg-blue-600 px-7 py-3 text-[15px] font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30 xl:inline-flex"
        >
          Hire Me <span className="ml-2">↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gray-700 bg-white/5 text-gray-200 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10 hover:text-blue-400 xl:hidden"
        >
          {menuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile and Tablet Navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-white/10 bg-[#0B1220]/98 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "visible max-h-[85vh] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 overflow-y-auto px-6 py-6">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => {
                  setMenuOpen(false);
                  setActiveSection(sectionId);
                }}
                className={`rounded-xl border px-5 py-4 text-base font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-blue-500/20 bg-blue-500/10 text-blue-400"
                    : "border-transparent text-gray-300 hover:border-gray-700 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

          <a
            href="mailto:webdev0317@gmail.com"
            onClick={() => setMenuOpen(false)}
            className="mt-3 rounded-xl bg-blue-600 px-6 py-4 text-center text-base font-bold text-white transition-all duration-300 hover:bg-blue-500"
          >
            Hire Me ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
