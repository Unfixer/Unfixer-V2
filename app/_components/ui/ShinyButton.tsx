"use client";

import React from "react";
import { cn } from "@/app/_lib/utils";
import { usePortfolioTheme } from "../ThemeProvider";

const ShinyButton = ({
  children,
  icon,
  iconPosition = "right",
  className,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  variant?: "default" | "bold-cta";
  className?: string;
}) => {
  const { theme } = usePortfolioTheme();
  const isLosSantos = theme === "los-santos";

  const textTransitionGradient = isLosSantos
    ? "linear-gradient(135deg, #F0EBDD 0%, #C6A66B 48%, #A5B879 100%)"
    : "linear-gradient(135deg, #FFF1DC 0%, #FEC497 48%, #E9639B 100%)";

  return (
    <button
      type="button"
      className={cn(
        "glass-btn animate-glass-shimmer group self-start relative z-10 inline-flex gap-2.5 h-12 items-center justify-center rounded-xl px-6 font-medium text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--secondary-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)] hover:-translate-y-0.5 active:translate-y-0",
        className
      )}
    >
      {iconPosition === "left" && (
        <span
          className="transition-transform duration-300 group-hover:-translate-x-0.5"
          style={{ color: "var(--primary-accent)" }}
        >
          {icon}
        </span>
      )}
      <span
        className="font-semibold transition-all duration-700"
        style={{
          backgroundImage: textTransitionGradient,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {children}
      </span>
      {iconPosition === "right" && (
        <span
          className="transition-transform duration-300 group-hover:translate-x-0.5"
          style={{ color: "var(--primary-accent)" }}
        >
          {icon}
        </span>
      )}
    </button>
  );
};

export default ShinyButton;
