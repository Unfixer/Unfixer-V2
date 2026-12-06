"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePortfolioTheme } from "../ThemeProvider";

/**
 * Custom Palm Tree Silhouette SVG for Vice City Theme
 */
const PalmTreeIcon = ({ active }: { active: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="size-4 transition-colors duration-700"
    aria-hidden="true"
  >
    {/* Trunk */}
    <path
      d="M11.2 21.5C11.1 17.5 10.6 13.8 11.9 8.8L13.3 9C12.3 13.8 12.8 17.5 13 21.5H11.2Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    {/* Left Fronds */}
    <path
      d="M12.4 9C9.8 6.3 6.1 5.8 2.8 7.8C5.6 7.3 8.8 8 12.1 9.5Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    <path
      d="M12.2 9.2C9.1 8 5.2 9 2.5 11.8C5.5 10.4 8.9 10 12.1 10Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    {/* Top Left & Top Right Fronds */}
    <path
      d="M12.5 8.8C11.1 5.4 8.4 3.3 4.8 3.6C7.8 4.5 10.2 6.3 12.3 9.1Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    <path
      d="M12.7 8.8C14.1 5.3 16.9 3.4 20.3 4C17.4 4.7 15 6.5 12.9 9.1Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    {/* Right Fronds */}
    <path
      d="M12.8 9C15.5 6.5 19.1 6.3 21.8 8.6C18.9 7.8 15.6 8.3 13 9.5Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
    <path
      d="M12.8 9.3C16 8.3 19.5 9.6 21.5 12.4C18.8 10.8 15.8 10.2 12.8 10Z"
      fill={active ? "#FFF1DC" : "#E9639B"}
    />
  </svg>
);

/**
 * Custom Cash / Banknote Silhouette SVG for Los Santos Theme
 */
const CashStackIcon = ({ active }: { active: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="size-4 transition-colors duration-700"
    aria-hidden="true"
  >
    {/* Bottom Stacked Note Edge */}
    <path
      d="M4 17.5H21.5V10.5H20V16H4V17.5Z"
      fill={active ? "#A5B879" : "#78964B"}
      fillOpacity={active ? "0.9" : "0.75"}
    />
    {/* Top Banknote Body */}
    <rect
      x="2.5"
      y="6.5"
      width="17"
      height="9.5"
      rx="1.5"
      stroke={active ? "#F0F0E8" : "#78964B"}
      strokeWidth="1.7"
      fill={active ? "rgba(38, 61, 29, 0.7)" : "transparent"}
    />
    {/* Center Seal / Emblem Medallion */}
    <circle
      cx="11"
      cy="11.25"
      r="2.1"
      fill={active ? "#F0F0E8" : "#78964B"}
    />
    {/* Corner Engravings */}
    <circle
      cx="5.2"
      cy="9"
      r="0.7"
      fill={active ? "#A5B879" : "#78964B"}
    />
    <circle
      cx="16.8"
      cy="13.5"
      r="0.7"
      fill={active ? "#A5B879" : "#78964B"}
    />
  </svg>
);

export const ThemeSwitcher = () => {
  const { theme, toggleTheme, setTheme } = usePortfolioTheme();
  const prefersReducedMotion = useReducedMotion();

  const isLosSantos = theme === "los-santos";

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" && !isLosSantos) {
      e.preventDefault();
      setTheme("los-santos");
    } else if (e.key === "ArrowLeft" && isLosSantos) {
      e.preventDefault();
      setTheme("vice-city");
    }
  };

  return (
    <div className="relative flex items-center">
      <button
        type="button"
        onClick={toggleTheme}
        onKeyDown={handleKeyDown}
        aria-pressed={isLosSantos}
        aria-label={
          isLosSantos
            ? "Switch to Vice City theme"
            : "Switch to Los Santos theme"
        }
        className="group relative inline-flex h-9 w-[74px] shrink-0 cursor-pointer items-center rounded-lg p-1 transition-colors duration-700 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-dark)]"
        style={{
          background: isLosSantos
            ? "rgba(27, 32, 23, 0.9)"
            : "rgba(17, 18, 34, 0.85)",
          border: isLosSantos
            ? "1px solid rgba(120, 150, 75, 0.38)"
            : "1px solid rgba(233, 99, 155, 0.35)",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.35) inset",
        }}
      >
        {/* Sliding Indicator Thumb */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            x: isLosSantos ? 36 : 0,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 0.68,
                  ease: [0.4, 0, 0.2, 1],
                }
          }
          className="pointer-events-none absolute left-1 top-1 h-[26px] w-[28px] rounded-md"
          style={{
            background: isLosSantos
              ? "linear-gradient(135deg, #354D25 0%, #4F7F2A 100%)"
              : "linear-gradient(135deg, #E9639B 0%, #813DBB 100%)",
            border: isLosSantos
              ? "1px solid rgba(165, 184, 121, 0.55)"
              : "1px solid rgba(254, 196, 151, 0.5)",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.4)",
            transition:
              "background 700ms cubic-bezier(0.4, 0, 0.2, 1), border-color 700ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />

        {/* Vice City Palm Tree Silhouette */}
        <span className="relative z-10 flex h-[26px] w-[28px] items-center justify-center">
          <motion.span
            initial={false}
            animate={{
              scale: isLosSantos ? 0.85 : 1,
              opacity: isLosSantos ? 0.65 : 1,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.4, 0, 0.2, 1] }
            }
            className="flex items-center justify-center"
          >
            <PalmTreeIcon active={!isLosSantos} />
          </motion.span>
        </span>

        {/* Los Santos Cash / Banknote Silhouette */}
        <span className="relative z-10 ml-auto flex h-[26px] w-[28px] items-center justify-center">
          <motion.span
            initial={false}
            animate={{
              scale: isLosSantos ? 1 : 0.85,
              opacity: isLosSantos ? 1 : 0.65,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.4, 0, 0.2, 1] }
            }
            className="flex items-center justify-center"
          >
            <CashStackIcon active={isLosSantos} />
          </motion.span>
        </span>
      </button>
    </div>
  );
};

export default ThemeSwitcher;
