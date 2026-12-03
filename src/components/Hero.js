
"use client";

import { useEffect, useRef, useState } from "react";

const technologies = [
  "React.js",
  "Next.js",
  "JavaScript",
  "PostgreSQL",
  "Prisma ORM",
];

const codeParts = [
  { text: "const ", className: "text-purple-400" },
  { text: "developer = {\n", className: "text-gray-500" },
  { text: "  name: ", className: "text-blue-300" },
  { text: '"Ishaq Khan"', className: "text-green-300" },
  { text: ",\n", className: "text-gray-500" },
  { text: "  role: ", className: "text-blue-300" },
  { text: '"Full-Stack Developer"', className: "text-green-300" },
  { text: ",\n", className: "text-gray-500" },
  { text: "  frontend: ", className: "text-blue-300" },
  { text: '"React & Next.js"', className: "text-green-300" },
  { text: ",\n", className: "text-gray-500" },
  { text: "  database: ", className: "text-blue-300" },
  { text: '"PostgreSQL"', className: "text-green-300" },
  { text: ",\n", className: "text-gray-500" },
  { text: "  focus: ", className: "text-blue-300" },
  { text: '"Real-world Solutions"', className: "text-green-300" },
  { text: "\n", className: "text-gray-500" },
  { text: "};", className: "text-gray-500" },
];

export default function Hero() {
  const [typingStep, setTypingStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);
  const audioContextRef = useRef(null);
  const soundEnabledRef = useRef(false);
  const lastPlayedStepRef = useRef(0);

  const codeLength = codeParts.reduce(
    (total, part) => total + part.text.length,
    0
  );

  // Detect whether Home section is visible
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible =
          entry.isIntersecting && entry.intersectionRatio >= 0.35;

        setIsVisible(visible);

        if (!visible) {
          setTypingStep(0);
          lastPlayedStepRef.current = 0;
        }
      },
      {
        threshold: [0, 0.35, 0.5, 0.75],
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Start typing only while Home section is visible
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setTypingStep((step) =>
        step >= codeLength + 35 ? 0 : step + 1
      );
    }, 35);

    return () => clearInterval(interval);
  }, [isVisible, codeLength]);

  // Enable sound after the first user interaction
  useEffect(() => {
    const enableAudio = () => {
      if (soundEnabledRef.current) return;

      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }

      audioContextRef.current
        .resume()
        .then(() => {
          soundEnabledRef.current = true;
        })
        .catch(() => {});
    };

    window.addEventListener("pointerdown", enableAudio);
    window.addEventListener("keydown", enableAudio);

    return () => {
      window.removeEventListener("pointerdown", enableAudio);
      window.removeEventListener("keydown", enableAudio);

      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
    };
  }, []);

  // Play a small typing sound for every new character
  useEffect(() => {
    if (!isVisible || !soundEnabledRef.current) return;

    if (typingStep === 0) {
      lastPlayedStepRef.current = 0;
      return;
    }

    if (typingStep <= codeLength) {
      if (typingStep > lastPlayedStepRef.current) {
        lastPlayedStepRef.current = typingStep;

        const audioContext = audioContextRef.current;

        if (!audioContext || audioContext.state !== "running") return;

        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.type = "square";
        oscillator.frequency.value =
          650 + Math.random() * 250;

        gainNode.gain.setValueAtTime(
          0.035,
          audioContext.currentTime
        );

        gainNode.gain.exponentialRampToValueAtTime(
          0.001,
          audioContext.currentTime + 0.025
        );

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.025);
      }
    }
  }, [typingStep, isVisible, codeLength]);

  const typedCount = Math.min(typingStep, codeLength);

  let remaining = typedCount;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-[#070B14] px-4 py-16 text-white sm:px-6 md:px-10 lg:px-16 lg:py-20"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[110px] animate-pulse" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[380px] w-[380px] rounded-full bg-indigo-600/10 blur-[110px] animate-pulse" />

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:55px_55px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">

        {/* Left Content */}
        <div className="animate-[fadeInUp_0.8s_ease-out_both]">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300 sm:text-xs">
              Full-Stack Developer
            </span>
          </div>

          <p className="mb-2 text-base font-medium text-gray-400 sm:text-lg">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Ishaq
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Khan.
            </span>
          </h1>

          <h2 className="mt-4 max-w-xl text-xl font-semibold leading-snug text-gray-200 sm:text-2xl lg:text-3xl">
            Building Modern Web Applications
            <span className="text-blue-400"> That Make an Impact.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-7">
            I develop responsive, scalable, and user-friendly web
            applications using React.js, Next.js, and PostgreSQL.
            I enjoy transforming ideas into practical digital
            solutions with clean design and reliable functionality.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
            >
              View My Projects
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-gray-700 bg-white/5 px-5 py-3 text-sm font-semibold text-gray-200 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/10 hover:text-blue-300"
            >
              Contact Me
            </a>

            <a
              href="https://github.com/zebiikhan2020-oss"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-700 px-5 py-3 text-sm font-semibold text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:text-blue-300"
            >
              GitHub ↗
            </a>

          </div>

          {/* Technologies */}
          <div className="mt-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 sm:text-xs">
              Technologies I Work With
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-gray-800 bg-[#101827] px-3 py-1.5 text-[11px] font-medium text-gray-300 transition-all duration-300 hover:border-blue-500/60 hover:bg-blue-500/10 hover:text-blue-300 sm:text-xs"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-md animate-[fadeInUp_1s_ease-out_both]">

          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-600/20 to-indigo-600/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-gray-700/80 bg-[#0D1422] shadow-2xl shadow-blue-950/40 transition-transform duration-500 hover:-translate-y-2">

            {/* Window Header */}
            <div className="flex items-center justify-between border-b border-gray-800 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>

              <span className="text-[11px] text-gray-500">
                developer.js
              </span>

              <span className="text-[11px] text-blue-400">
                JS
              </span>
            </div>

            {/* Animated Code Visual */}
            <div className="space-y-4 p-4 font-mono text-xs sm:p-6 sm:text-sm">

              <div className="min-h-[190px]">
                <pre className="whitespace-pre-wrap break-words font-mono leading-7">
                  {codeParts.map((part, index) => {
                    const visibleText = part.text.slice(
                      0,
                      Math.max(0, remaining)
                    );

                    remaining -= part.text.length;

                    return (
                      <span key={index} className={part.className}>
                        {visibleText}
                      </span>
                    );
                  })}

                  <span className="inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-blue-400" />
                </pre>
              </div>

              {/* Development Mindset */}
              <div className="rounded-lg border border-gray-800 bg-[#080E19] p-3">
                <p className="mb-2 text-[11px] text-gray-500">
                  // Development mindset
                </p>

                <p className="text-blue-300">
                  Building<span className="animate-pulse">_</span>
                </p>

                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-gray-800">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
                </div>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {["Clean Code", "Responsive UI", "Scalable Apps"].map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1.5 text-[10px] text-blue-300 sm:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>

            </div>
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 -left-2 rounded-lg border border-gray-700 bg-[#111C2E] px-4 py-2.5 shadow-xl sm:-left-6">
            <p className="text-[11px] text-gray-400">
              Turning ideas into
            </p>
            <p className="mt-0.5 text-xs font-bold text-white sm:text-sm">
              Digital Solutions.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
