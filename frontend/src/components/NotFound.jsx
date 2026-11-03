import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowRight, FiHome } from "react-icons/fi";
import { useTheme } from "./ui/ThemeContext";

// Cute sleeping puppy, drawn inline so it has no background and works in both themes
const SleepingDog = ({ isDark }) => (
  <svg viewBox="0 0 320 200" className="w-72 sm:w-96 h-auto" role="img" aria-label="A puppy sleeping peacefully">
    {/* Soft ground shadow */}
    <ellipse cx="170" cy="186" rx="120" ry="7" fill={isDark ? "#ffffff" : "#000000"} opacity="0.07" />

    {/* Body, breathing gently */}
    <g className="dog-breathe">
      <path
        d="M268 150 C 302 150, 306 112, 282 106 C 268 103, 260 116, 272 122"
        fill="none"
        stroke="#D99A5B"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <ellipse cx="185" cy="140" rx="90" ry="42" fill="#E8B27A" />
      <ellipse cx="240" cy="150" rx="38" ry="28" fill="#D99A5B" />
      <ellipse cx="130" cy="160" rx="38" ry="18" fill="#FBE3C4" />
    </g>

    {/* Head resting on paws */}
    <ellipse cx="120" cy="116" rx="13" ry="26" transform="rotate(-25 120 116)" fill="#9C6644" />
    <circle cx="92" cy="135" r="40" fill="#E8B27A" />
    <ellipse cx="66" cy="106" rx="12" ry="22" transform="rotate(-50 66 106)" fill="#9C6644" />
    <ellipse cx="74" cy="152" rx="23" ry="15" fill="#FBE3C4" />
    <ellipse cx="60" cy="146" rx="7" ry="5" fill="#3B2A20" />
    <path d="M65 154 q5 4 10 0" fill="none" stroke="#3B2A20" strokeWidth="2" strokeLinecap="round" />

    {/* Closed eyes and blush */}
    <path d="M78 129 q7 6 14 0" fill="none" stroke="#3B2A20" strokeWidth="3" strokeLinecap="round" />
    <path d="M101 127 q7 6 14 0" fill="none" stroke="#3B2A20" strokeWidth="3" strokeLinecap="round" />
    <circle cx="106" cy="145" r="6" fill="#F9A8A8" opacity="0.8" />

    {/* Front paws */}
    <ellipse cx="80" cy="174" rx="20" ry="9" fill="#FBE3C4" />
    <ellipse cx="114" cy="176" rx="20" ry="9" fill="#FBE3C4" />

    {/* Floating z's */}
    <g fill={isDark ? "#9CA3AF" : "#6B7280"} fontFamily="Figtree, sans-serif" fontWeight="700">
      <text x="122" y="84" fontSize="16" className="dog-zzz">z</text>
      <text x="138" y="64" fontSize="21" className="dog-zzz" style={{ animationDelay: "1s" }}>z</text>
      <text x="156" y="40" fontSize="27" className="dog-zzz" style={{ animationDelay: "2s" }}>Z</text>
    </g>
  </svg>
);

const NotFound = () => {
  const { isDark } = useTheme();
  const { pathname } = useLocation();

  return (
    <section className="min-h-screen px-6 py-16 flex flex-col items-center justify-center text-center font-figtree">
      <SleepingDog isDark={isDark} />

      <p className="mt-8 font-jetbrains text-sm tracking-[0.25em] text-blue-500">404</p>
      <h1 className={`mt-2 text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-[#111827]"}`}>
        Sorry, this page is taking a nap.
      </h1>
      <p className={`mt-3 max-w-md text-base ${isDark ? "text-gray-400" : "text-gray-600"}`}>
        I couldn't find{" "}
        <code className={`font-jetbrains text-sm px-1.5 py-0.5 rounded ${isDark ? "bg-white/10" : "bg-gray-100"}`}>
          {pathname.length > 32 ? `${pathname.slice(0, 29)}...` : pathname}
        </code>
        . It may have moved, or never existed. Let's not wake the pup.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-white bg-gradient-to-r from-[#159ccb] to-[#0f7a9e] hover:scale-105 transition-transform"
        >
          <FiHome /> Back to home
        </Link>
        <Link
          to="/#projects"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium border hover:scale-105 transition-transform ${
            isDark ? "border-white/20 text-white" : "border-gray-300 text-gray-800"
          }`}
        >
          See my projects <FiArrowRight />
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
