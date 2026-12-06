"use client";

import React from "react";
import { usePortfolioTheme } from "./ThemeProvider";

/**
 * Lighter, sophisticated atmospheric backdrop designed specifically to showcase
 * frosted glassmorphism without harsh neon or over-saturated colors.
 */
const AmbientBackground = () => {
  const { theme } = usePortfolioTheme();
  const isLosSantos = theme === "los-santos";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Vice City — Refined Twilight & Soft Sunset Ambient Lighting */}
      <div
        className="absolute inset-0 transition-opacity duration-700 ease-in-out"
        style={{
          opacity: isLosSantos ? 0 : 1,
          background:
            "linear-gradient(175deg, #242444 0%, #1E1E38 38%, #18182E 72%, #141526 100%)",
        }}
      >
        {/* Soft upper-left twilight indigo-lavender wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 18% 15%, rgba(76, 95, 202, 0.22) 0%, rgba(129, 61, 187, 0.10) 48%, transparent 78%)",
          }}
        />
        {/* Soft mid-right rose-coral wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 84% 46%, rgba(233, 99, 155, 0.17) 0%, rgba(247, 102, 133, 0.08) 48%, transparent 76%)",
          }}
        />
        {/* Soft lower horizon warm peach-amber glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 45% at 50% 96%, rgba(254, 196, 151, 0.16) 0%, rgba(255, 136, 95, 0.08) 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Los Santos — Refined Engraved Olive, Banknote Sage & Antique Gold Lighting */}
      <div
        className="absolute inset-0 transition-opacity duration-700 ease-in-out"
        style={{
          opacity: isLosSantos ? 1 : 0,
          background:
            "linear-gradient(175deg, #21291C 0%, #1B2217 40%, #161C13 74%, #12160F 100%)",
        }}
      >
        {/* Soft upper-left olive-sage wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 18% 16%, rgba(79, 127, 42, 0.20) 0%, rgba(53, 77, 37, 0.12) 48%, transparent 78%)",
          }}
        />
        {/* Soft mid-right muted emblem-green wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 82% 48%, rgba(120, 150, 75, 0.16) 0%, rgba(79, 127, 42, 0.08) 48%, transparent 76%)",
          }}
        />
        {/* Soft lower horizon antique gold sunlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 45% at 50% 96%, rgba(198, 166, 107, 0.15) 0%, rgba(165, 184, 121, 0.07) 45%, transparent 75%)",
          }}
        />
      </div>

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 bg-cinematic-grid opacity-60"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 38%, black 30%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 38%, black 30%, transparent 90%)",
        }}
      />
    </div>
  );
};

export default AmbientBackground;
