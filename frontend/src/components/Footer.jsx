import React from "react";
import { useTheme } from "./ui/ThemeContext";
import { FaGithub, FaLinkedin, FaXTwitter, FaArrowUp, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { Sparkles, CircleDot } from "lucide-react";
import LiveClock from "./ui/LiveClock";

const Footer = () => {
  const { isDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Problem Solving", href: "#problemsolving" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/ankit-gupta-git", icon: <FaGithub /> },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/iamankit-gupta", icon: <FaLinkedin /> },
    { name: "X / Twitter", url: "https://twitter.com/ankitgupta_79", icon: <FaXTwitter /> },
    { name: "Email", url: "mailto:ankitguptag79@gmail.com", icon: <FaEnvelope /> },
  ];

  // Full-bleed backdrop: fades in from the page above, with dark shading rising from both sides
  const backdrop = isDark
    ? [
        "radial-gradient(70% 90% at 0% 100%, rgba(255,255,255,0.09), transparent 70%)",
        "radial-gradient(70% 90% at 100% 100%, rgba(255,255,255,0.09), transparent 70%)",
        "linear-gradient(to bottom, transparent, #000 35%)",
      ].join(", ")
    : [
        "radial-gradient(70% 90% at 0% 100%, rgba(15,23,42,0.10), transparent 70%)",
        "radial-gradient(70% 90% at 100% 100%, rgba(15,23,42,0.10), transparent 70%)",
        "linear-gradient(to bottom, transparent, #f8fafc 35%)",
      ].join(", ");

  const mutedText = isDark ? "text-gray-400" : "text-gray-600";
  const linkText = isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-[#159ccb]";

  return (
    <footer className="relative w-full pt-24 overflow-hidden" style={{ background: backdrop }}>
      {/* Hairline that fades out toward both edges */}
      <div
        className={`absolute top-24 inset-x-0 h-px bg-gradient-to-r from-transparent ${
          isDark ? "via-white/15" : "via-gray-300"
        } to-transparent`}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & status */}
          <div className="md:col-span-5">
            <h3
              className={`text-xl md:text-2xl font-syne font-extrabold tracking-tight flex items-center gap-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              <span>Ankit Kumar Gupta</span>
              <Sparkles className="w-4 h-4 text-blue-500" />
            </h3>
            <p className={`mt-3 text-sm leading-relaxed max-w-sm ${mutedText}`}>
              Full-Stack Software Engineer crafting scalable web applications, high-performance APIs, and interactive digital experiences.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-medium">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                  isDark ? "bg-white/5 border-white/10 text-gray-300" : "bg-white/70 border-gray-200 text-gray-700"
                }`}
              >
                <FaLocationDot className="text-blue-500" />
                <span>India</span>
                <span className="text-gray-400">|</span>
                <LiveClock />
              </span>

              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${
                  isDark
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                    : "bg-emerald-50 border-emerald-200 text-emerald-700"
                }`}
              >
                <CircleDot className="w-2 h-2 fill-emerald-500 text-emerald-500 animate-pulse" />
                <span>Available for work</span>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-500 mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={`transition-colors ${linkText}`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & back to top */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-500 mb-4">Connect</h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/25 text-gray-200 hover:text-white"
                      : "bg-white/70 hover:bg-white border-gray-200 hover:border-[#159ccb]/40 text-gray-800 hover:text-[#159ccb]"
                  }`}
                >
                  <span className="text-blue-500 text-sm">{social.icon}</span>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>

            <button
              onClick={scrollToTop}
              className={`mt-6 inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                isDark
                  ? "bg-white/10 hover:bg-white/20 text-white border-white/15"
                  : "bg-gray-900 text-white hover:bg-[#159ccb] border-gray-800"
              }`}
            >
              <span>Back to top</span>
              <FaArrowUp className="text-xs" />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`mt-14 pt-6 border-t flex flex-col sm:flex-row justify-between items-center gap-2 text-xs ${
            isDark ? "border-white/10 text-gray-500" : "border-gray-200 text-gray-500"
          }`}
        >
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className={`font-semibold ${isDark ? "text-gray-300" : "text-gray-700"}`}>Ankit Kumar Gupta</span>. All
            rights reserved.
          </p>
          <p className="font-mono">portfolio-v1</p>
        </div>
      </div>

      {/* Edge-to-edge THANKS rising from the bottom of the page (cropped slightly by the viewBox) */}
      <div className="relative mt-8 select-none pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1000 150" className="block w-full h-auto" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="thanksGradDark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#9CA3AF" />
              <stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>
            <linearGradient id="thanksGradLight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#111827" />
              <stop offset="50%" stopColor="#4B5563" />
              <stop offset="100%" stopColor="#E5E7EB" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="168"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill={isDark ? "url(#thanksGradDark)" : "url(#thanksGradLight)"}
            className="font-syne font-extrabold uppercase"
            style={{ fontSize: "190px" }}
          >
            THANKS
          </text>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
