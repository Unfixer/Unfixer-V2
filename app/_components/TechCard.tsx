"use client";

import React from "react";
import { usePortfolioTheme } from "./ThemeProvider";

/**
 * Classic Pixel Art Icon Renderer on a Black Box.
 * Pixels adapt to refined Vice City Pink (#E9639B) and Los Santos Green (#78964B).
 */
const PixelArtAvatar = ({ name }: { name: string }) => {
  const key = name.toLowerCase();

  const renderPixelGrid = () => {
    if (key.includes("cuda")) {
      // GPU Parallel Cores Grid
      return (
        <>
          <rect x="2" y="2" width="5" height="5" />
          <rect x="9" y="2" width="5" height="5" />
          <rect x="2" y="9" width="5" height="5" />
          <rect x="9" y="9" width="5" height="5" />
          <rect x="4" y="4" width="1" height="1" fill="#08080C" />
          <rect x="11" y="4" width="1" height="1" fill="#08080C" />
          <rect x="4" y="11" width="1" height="1" fill="#08080C" />
          <rect x="11" y="11" width="1" height="1" fill="#08080C" />
        </>
      );
    }
    if (key.includes("pytorch")) {
      // Neural Flame / Tensor Torch
      return (
        <>
          <rect x="7" y="2" width="2" height="3" />
          <rect x="9" y="3" width="2" height="2" />
          <rect x="4" y="5" width="3" height="2" />
          <rect x="3" y="7" width="2" height="4" />
          <rect x="11" y="6" width="2" height="5" />
          <rect x="5" y="11" width="6" height="3" />
        </>
      );
    }
    if (key.includes("langgraph")) {
      // Connected Multi-Agent Nodes
      return (
        <>
          <rect x="2" y="2" width="4" height="4" />
          <rect x="10" y="2" width="4" height="4" />
          <rect x="6" y="10" width="4" height="4" />
          <rect x="6" y="3" width="4" height="2" />
          <rect x="4" y="6" width="2" height="4" />
          <rect x="10" y="6" width="2" height="4" />
        </>
      );
    }
    if (key.includes("java")) {
      // Pixel Coffee Cup & Steam
      return (
        <>
          <rect x="5" y="2" width="2" height="2" />
          <rect x="9" y="2" width="2" height="2" />
          <rect x="3" y="5" width="8" height="6" />
          <rect x="11" y="6" width="2" height="4" />
          <rect x="2" y="12" width="10" height="2" />
        </>
      );
    }
    if (key.includes("typescript")) {
      return (
        <>
          <rect x="2" y="4" width="6" height="2" />
          <rect x="4" y="6" width="2" height="7" />
          <rect x="9" y="4" width="5" height="2" />
          <rect x="9" y="6" width="2" height="2" />
          <rect x="9" y="8" width="5" height="2" />
          <rect x="12" y="10" width="2" height="2" />
          <rect x="9" y="11" width="5" height="2" />
        </>
      );
    }
    if (key.includes("python")) {
      return (
        <>
          <rect x="5" y="2" width="6" height="2" />
          <rect x="4" y="4" width="2" height="1" />
          <rect x="7" y="4" width="4" height="3" />
          <rect x="3" y="6" width="8" height="3" />
          <rect x="11" y="6" width="2" height="5" />
          <rect x="5" y="9" width="6" height="3" />
          <rect x="5" y="12" width="6" height="2" />
        </>
      );
    }
    if (key.includes("assembly")) {
      return (
        <>
          <rect x="5" y="2" width="2" height="2" />
          <rect x="9" y="2" width="2" height="2" />
          <rect x="5" y="12" width="2" height="2" />
          <rect x="9" y="12" width="2" height="2" />
          <rect x="2" y="5" width="2" height="2" />
          <rect x="2" y="9" width="2" height="2" />
          <rect x="12" y="5" width="2" height="2" />
          <rect x="12" y="9" width="2" height="2" />
          <rect x="4" y="4" width="8" height="8" />
          <rect x="6" y="6" width="4" height="4" fill="#08080C" />
          <rect x="7" y="7" width="2" height="2" />
        </>
      );
    }
    if (key.includes("linux") || key.includes("posix")) {
      // Terminal Prompt >_
      return (
        <>
          <rect x="3" y="4" width="2" height="2" />
          <rect x="5" y="6" width="2" height="2" />
          <rect x="3" y="8" width="2" height="2" />
          <rect x="8" y="10" width="5" height="2" />
        </>
      );
    }
    if (key.includes("mitre")) {
      // Cyber Security Shield
      return (
        <>
          <rect x="3" y="2" width="10" height="3" />
          <rect x="3" y="5" width="10" height="4" />
          <rect x="5" y="9" width="6" height="3" />
          <rect x="7" y="12" width="2" height="2" />
          <rect x="7" y="4" width="2" height="5" fill="#08080C" />
        </>
      );
    }
    if (key.includes("git") || key.includes("cmake")) {
      return (
        <>
          <rect x="4" y="2" width="3" height="3" />
          <rect x="5" y="5" width="2" height="6" />
          <rect x="4" y="11" width="3" height="3" />
          <rect x="7" y="7" width="3" height="2" />
          <rect x="10" y="5" width="3" height="3" />
        </>
      );
    }
    if (key.includes("docker")) {
      return (
        <>
          <rect x="4" y="4" width="2" height="2" />
          <rect x="7" y="4" width="2" height="2" />
          <rect x="4" y="7" width="2" height="2" />
          <rect x="7" y="7" width="2" height="2" />
          <rect x="10" y="7" width="2" height="2" />
          <rect x="2" y="10" width="12" height="3" />
          <rect x="4" y="13" width="8" height="1" />
        </>
      );
    }
    if (key.includes("kubernetes")) {
      return (
        <>
          <rect x="7" y="2" width="2" height="3" />
          <rect x="7" y="11" width="2" height="3" />
          <rect x="2" y="7" width="3" height="2" />
          <rect x="11" y="7" width="3" height="2" />
          <rect x="4" y="4" width="8" height="8" />
          <rect x="6" y="6" width="4" height="4" fill="#08080C" />
        </>
      );
    }
    if (key.includes("aws") || key.includes("azure")) {
      return (
        <>
          <rect x="5" y="3" width="6" height="2" />
          <rect x="3" y="5" width="10" height="4" />
          <rect x="3" y="11" width="8" height="2" />
          <rect x="11" y="10" width="2" height="2" />
        </>
      );
    }
    if (key.includes("faiss") || key.includes("mysql")) {
      return (
        <>
          <rect x="3" y="2" width="10" height="3" />
          <rect x="3" y="6" width="10" height="3" />
          <rect x="3" y="10" width="10" height="3" />
        </>
      );
    }
    // Default C / C++17 block
    return (
      <>
        <rect x="5" y="3" width="7" height="2" />
        <rect x="3" y="5" width="2" height="6" />
        <rect x="5" y="11" width="7" height="2" />
        <rect x="11" y="5" width="2" height="2" />
        <rect x="11" y="9" width="2" height="2" />
      </>
    );
  };

  return (
    <div
      className="relative flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#08080C] p-2.5 border border-white/10 shadow-inner"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="size-8 transition-colors duration-700"
        style={{ fill: "var(--skill-pixel-color)" }}
      >
        {renderPixelGrid()}
      </svg>
    </div>
  );
};

const TechCard = ({
  cardInfo,
}: {
  cardInfo: {
    name: string;
    description: string;
    imageUrl?: string;
    bgColor?: string;
  };
}) => {
  const { name, description } = cardInfo;
  const { theme } = usePortfolioTheme();
  const isLosSantos = theme === "los-santos";

  const titleGradient = isLosSantos
    ? "linear-gradient(135deg, #F0EBDD 0%, #C6A66B 45%, #78964B 100%)"
    : "linear-gradient(135deg, #FFF1DC 0%, #FEC497 45%, #E9639B 100%)";

  return (
    <div className="glass-card flex w-64 sm:w-72 shrink-0 items-center gap-4 p-3.5 hover:-translate-y-0.5">
      {/* Classic Pixel Art Avatar on Black Box */}
      <PixelArtAvatar name={name} />

      <div className="min-w-0">
        {/* Default Website Font with Theme Color Transition */}
        <h4
          className="text-base sm:text-lg font-semibold leading-snug truncate transition-all duration-700"
          style={{
            backgroundImage: titleGradient,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {name}
        </h4>
        <p
          className="text-xs sm:text-sm truncate transition-colors duration-700"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default TechCard;
