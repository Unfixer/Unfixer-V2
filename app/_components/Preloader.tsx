"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PortfolioTheme,
  THEME_STORAGE_KEY,
  usePortfolioTheme,
} from "./ThemeProvider";

interface GreetingItem {
  text: string;
  langCode: string;
  fontClass: string;
  isUppercase?: boolean;
}

const GREETINGS: GreetingItem[] = [
  {
    text: "Welcome",
    langCode: "en",
    fontClass: "font-display-en tracking-[0.14em]",
    isUppercase: true,
  },
  {
    text: "স্বাগতম",
    langCode: "bn",
    fontClass: "font-bengali tracking-normal",
  },
  {
    text: "स्वागत है",
    langCode: "hi",
    fontClass: "font-hindi tracking-normal",
  },
  {
    text: "ସ୍ୱାଗତ",
    langCode: "or",
    fontClass: "font-odia tracking-normal",
  },
  {
    text: "Willkommen",
    langCode: "de",
    fontClass: "font-display-latin tracking-[0.12em]",
    isUppercase: true,
  },
  {
    text: "Bienvenue",
    langCode: "fr",
    fontClass: "font-display-latin tracking-[0.12em]",
    isUppercase: true,
  },
  {
    text: "Добро пожаловать",
    langCode: "ru",
    fontClass: "font-russian tracking-[0.04em]",
  },
  {
    text: "欢迎",
    langCode: "zh-CN",
    fontClass: "font-chinese tracking-[0.12em]",
  },
  {
    text: "ようこそ",
    langCode: "ja",
    fontClass: "font-japanese tracking-[0.1em]",
  },
];

/**
 * Custom SVG Palm Tree Silhouette for the Vice City Preloader
 */
const PalmSilhouetteSVG = ({
  className = "",
  flip = false,
  opacity = 0.92,
  fill = "#130D26",
}: {
  className?: string;
  flip?: boolean;
  opacity?: number;
  fill?: string;
}) => (
  <svg
    viewBox="0 0 260 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto overflow-visible ${className}`}
    style={{
      transform: flip ? "scaleX(-1)" : undefined,
      opacity,
    }}
    aria-hidden="true"
  >
    <path
      d="M126 360C124 292 114 218 134 112L144 114C128 214 140 290 144 360H126Z"
      fill={fill}
    />
    <g className="origin-[138px_112px]">
      <path
        d="M138 112C108 74 56 64 10 88C46 82 88 92 134 116Z"
        fill={fill}
      />
      <path
        d="M136 110C96 86 44 92 4 124C44 110 92 108 134 118Z"
        fill={fill}
      />
      <path
        d="M136 114C96 108 52 128 22 168C58 144 96 128 136 120Z"
        fill={fill}
      />
      <path
        d="M138 110C120 62 84 32 38 36C76 46 108 72 136 112Z"
        fill={fill}
      />
      <path
        d="M140 110C158 58 196 32 242 42C202 48 168 74 142 112Z"
        fill={fill}
      />
      <path
        d="M140 112C176 76 222 72 256 100C218 90 176 96 142 116Z"
        fill={fill}
      />
      <path
        d="M140 114C182 96 226 112 254 148C218 128 180 120 140 118Z"
        fill={fill}
      />
      <path
        d="M138 116C174 116 210 140 232 182C200 154 170 132 138 122Z"
        fill={fill}
      />
    </g>
  </svg>
);

/**
 * Custom SVG Seagull Silhouette for Vice City Sunset Sky
 */
const SeagullSVG = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 48 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M2 12C9 4 17 4 24 13C31 4 39 4 46 12C39 8 31 9 24 17C17 9 9 8 2 12Z"
      fill="#1A0E2E"
    />
  </svg>
);

const SEAGULL_FLOCK = [
  { id: 1, top: "18%", startX: "-10vw", endX: "110vw", startY: "0px", endY: "-35px", size: "w-8 sm:w-10", duration: 2.0, delay: 0 },
  { id: 2, top: "24%", startX: "-15vw", endX: "105vw", startY: "10px", endY: "-28px", size: "w-6 sm:w-8", duration: 2.05, delay: 0.1 },
  { id: 3, top: "15%", startX: "-8vw", endX: "112vw", startY: "-6px", endY: "-42px", size: "w-5 sm:w-7", duration: 1.95, delay: 0.15 },
  { id: 4, top: "29%", startX: "108vw", endX: "-12vw", startY: "0px", endY: "-25px", size: "w-7 sm:w-9", duration: 2.0, delay: 0.06 },
  { id: 5, top: "21%", startX: "114vw", endX: "-8vw", startY: "8px", endY: "-30px", size: "w-5 sm:w-7", duration: 2.05, delay: 0.18 },
];

/**
 * Custom SVG Banknote / Cash Silhouette for the Los Santos Preloader
 */
const BanknoteSilhouetteSVG = ({
  className,
  opacity = 0.5,
}: {
  className?: string;
  opacity?: number;
}) => (
  <svg
    viewBox="0 0 120 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ opacity }}
    aria-hidden="true"
  >
    <rect
      x="3"
      y="3"
      width="114"
      height="58"
      rx="4"
      fill="#172A12"
      stroke="#68B635"
      strokeWidth="2.5"
    />
    <rect
      x="10"
      y="9"
      width="100"
      height="46"
      rx="2"
      stroke="#94C956"
      strokeWidth="1.2"
      strokeDasharray="4 2"
    />
    <circle
      cx="60"
      cy="32"
      r="13"
      fill="#26451B"
      stroke="#94C956"
      strokeWidth="1.8"
    />
    <path
      d="M54.5 25L60 39L65.5 25H62.3L60 32.5L57.7 25H54.5Z"
      fill="#DFB968"
    />
    <circle cx="18" cy="17" r="3" fill="#68B635" />
    <circle cx="102" cy="17" r="3" fill="#68B635" />
    <circle cx="18" cy="47" r="3" fill="#68B635" />
    <circle cx="102" cy="47" r="3" fill="#68B635" />
  </svg>
);

const FALLING_NOTES = [
  { id: 1, left: "8%", width: "w-20 sm:w-28", duration: 1.95, delay: 0, rotateStart: -14, rotateEnd: 18, opacity: 0.42 },
  { id: 2, left: "22%", width: "w-16 sm:w-24", duration: 2.0, delay: 0.1, rotateStart: 12, rotateEnd: -16, opacity: 0.36 },
  { id: 3, left: "36%", width: "w-24 sm:w-32", duration: 1.9, delay: 0.05, rotateStart: -8, rotateEnd: 14, opacity: 0.38 },
  { id: 4, left: "52%", width: "w-16 sm:w-24", duration: 2.05, delay: 0.12, rotateStart: 16, rotateEnd: -12, opacity: 0.34 },
  { id: 5, left: "68%", width: "w-20 sm:w-28", duration: 1.95, delay: 0.03, rotateStart: -18, rotateEnd: 12, opacity: 0.40 },
  { id: 6, left: "83%", width: "w-24 sm:w-32", duration: 2.0, delay: 0.08, rotateStart: 10, rotateEnd: -20, opacity: 0.42 },
];

const PreloaderSequence = () => {
  const { theme } = usePortfolioTheme();
  const prefersReducedMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [resolvedTheme, setResolvedTheme] = useState<PortfolioTheme>(theme);

  useEffect(() => {
    const syncPreloaderTheme = () => {
      try {
        const attrTheme = document.documentElement.getAttribute("data-theme");
        if (attrTheme === "los-santos" || attrTheme === "vice-city") {
          setResolvedTheme(attrTheme);
          return;
        }
        const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "los-santos" || saved === "vice-city") {
          setResolvedTheme(saved);
          return;
        }
      } catch {
        // ignore storage errors
      }
      setResolvedTheme(theme);
    };

    const frameId = window.requestAnimationFrame(syncPreloaderTheme);
    return () => window.cancelAnimationFrame(frameId);
  }, [theme]);

  useEffect(() => {
    // 2.0s total preloader duration across all 9 greetings (~215ms per greeting)
    const stepDuration = 215;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < GREETINGS.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, stepDuration);

    // Total display duration: 2000ms (2 seconds)
    const totalDuration = 2000;
    const finishTimer = setTimeout(() => {
      setIsVisible(false);
    }, totalDuration);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, []);

  const activeGreeting = GREETINGS[currentIndex] || GREETINGS[0];
  const isLosSantos = resolvedTheme === "los-santos";
  const progressPercent = Math.round(
    ((currentIndex + 1) / GREETINGS.length) * 100
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cinematic-preloader"
          role="dialog"
          aria-label="Welcome screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.22,
              ease: "easeOut",
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{
            background: isLosSantos
              ? "linear-gradient(175deg, #1B3614 0%, #2E5C1E 30%, #4E8A2B 62%, #78A83B 84%, #C8A956 100%)"
              : "linear-gradient(175deg, #3247C2 0%, #7C35C4 26%, #D4389A 54%, #FB5D7E 78%, #FFA242 100%)",
          }}
        >
          {/* ============================================================
              A. VICE CITY PRELOADER (Vibrant Sunset + Seagulls + Palms)
             ============================================================ */}
          {!isLosSantos && (
            <>
              {/* Flying Seagulls Animation Across the Sunset Sky */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {SEAGULL_FLOCK.map((gull) => (
                  <motion.div
                    key={gull.id}
                    initial={{
                      x: gull.startX,
                      y: gull.startY,
                      opacity: 0.85,
                    }}
                    animate={
                      prefersReducedMotion
                        ? { x: "45vw", y: gull.startY }
                        : {
                            x: [gull.startX, gull.endX],
                            y: [gull.startY, gull.endY],
                            scaleY: [1, 0.72, 1.08, 0.75, 1],
                          }
                    }
                    transition={{
                      duration: gull.duration,
                      delay: gull.delay,
                      ease: "easeInOut",
                    }}
                    className={`absolute ${gull.size}`}
                    style={{ top: gull.top }}
                  >
                    <SeagullSVG className="w-full h-auto" />
                  </motion.div>
                ))}
              </div>

              {/* Layered Tropical Palm Tree Silhouettes (Full height, unclipped) */}
              <div className="pointer-events-none absolute inset-0 w-full h-full overflow-visible">
                <div className="absolute bottom-6 left-[18%] w-24 sm:w-32 md:w-40">
                  <PalmSilhouetteSVG opacity={0.55} fill="#231138" />
                </div>
                <div className="absolute bottom-6 right-[18%] w-24 sm:w-32 md:w-40">
                  <PalmSilhouetteSVG flip opacity={0.55} fill="#231138" />
                </div>
                <div className="absolute bottom-2 left-[6%] w-36 sm:w-48 md:w-56">
                  <PalmSilhouetteSVG opacity={0.8} fill="#1A0C2B" />
                </div>
                <div className="absolute bottom-2 right-[6%] w-36 sm:w-48 md:w-56">
                  <PalmSilhouetteSVG flip opacity={0.8} fill="#1A0C2B" />
                </div>
                <div className="absolute -bottom-2 -left-6 w-48 sm:w-64 md:w-72">
                  <PalmSilhouetteSVG opacity={0.96} fill="#120820" />
                </div>
                <div className="absolute -bottom-2 -right-6 w-48 sm:w-64 md:w-72">
                  <PalmSilhouetteSVG flip opacity={0.96} fill="#120820" />
                </div>
                <div
                  className="absolute inset-x-0 bottom-0 h-8"
                  style={{ backgroundColor: "#120820" }}
                />
              </div>
            </>
          )}

          {/* ============================================================
              B. LOS SANTOS PRELOADER (Vibrant Emblem Green + Falling Cash)
             ============================================================ */}
          {isLosSantos && (
            <>
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {FALLING_NOTES.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{
                      y: "-10vh",
                      rotate: note.rotateStart,
                      opacity: note.opacity,
                    }}
                    animate={
                      prefersReducedMotion
                        ? { y: "50vh", opacity: note.opacity }
                        : {
                            y: ["-10vh", "105vh"],
                            rotate: [note.rotateStart, note.rotateEnd],
                          }
                    }
                    transition={{
                      duration: note.duration,
                      delay: note.delay,
                      ease: "linear",
                    }}
                    className={`absolute top-0 ${note.width}`}
                    style={{ left: note.left }}
                  >
                    <BanknoteSilhouetteSVG opacity={1} />
                  </motion.div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-end justify-between px-8 sm:px-16 opacity-50">
                <div className="flex flex-col -space-y-9">
                  <BanknoteSilhouetteSVG
                    className="w-28 sm:w-36 -rotate-6"
                    opacity={0.7}
                  />
                  <BanknoteSilhouetteSVG
                    className="w-28 sm:w-36 -rotate-2"
                    opacity={0.9}
                  />
                </div>
                <div className="flex flex-col -space-y-9">
                  <BanknoteSilhouetteSVG
                    className="w-28 sm:w-36 rotate-6"
                    opacity={0.7}
                  />
                  <BanknoteSilhouetteSVG
                    className="w-28 sm:w-36 rotate-2"
                    opacity={0.9}
                  />
                </div>
              </div>
            </>
          )}

          {/* ============================================================
              CENTER MULTILINGUAL GREETING + THEME LOADING BAR (NO SUBTEXT)
             ============================================================ */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            <div className="relative flex min-h-[110px] sm:min-h-[140px] items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGreeting.langCode}
                  lang={activeGreeting.langCode}
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 1.02 }}
                  transition={{
                    duration: 0.08,
                    ease: "easeOut",
                  }}
                  className="flex flex-col items-center"
                >
                  <span
                    className={`text-5xl sm:text-7xl md:text-8xl font-extrabold leading-tight ${
                      activeGreeting.fontClass
                    } ${activeGreeting.isUppercase ? "uppercase" : ""}`}
                    style={{
                      color: isLosSantos ? "#7CFF3B" : "#FF4D9D",
                      textShadow: isLosSantos
                        ? "0 6px 28px rgba(10, 22, 8, 0.92), 0 2px 0 #1B3614"
                        : "0 6px 28px rgba(20, 8, 38, 0.92), 0 2px 0 #281042",
                    }}
                  >
                    {activeGreeting.text}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Loading Bar: Pink for Vice City, Green for Los Santos */}
            <div
              className="mt-6 h-2.5 w-60 sm:w-72 overflow-hidden rounded-full p-0.5"
              style={{
                backgroundColor: isLosSantos
                  ? "rgba(12, 24, 9, 0.72)"
                  : "rgba(20, 10, 38, 0.72)",
                border: isLosSantos
                  ? "1px solid rgba(124, 255, 59, 0.45)"
                  : "1px solid rgba(255, 77, 157, 0.5)",
              }}
            >
              <motion.div
                className="h-full rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.12, ease: "linear" }}
                style={{
                  background: isLosSantos
                    ? "linear-gradient(90deg, #4F8E24 0%, #7CFF3B 100%)"
                    : "linear-gradient(90deg, #E93888 0%, #FF4D9D 60%, #FF85BA 100%)",
                  boxShadow: isLosSantos
                    ? "0 0 12px rgba(124, 255, 59, 0.65)"
                    : "0 0 12px rgba(255, 77, 157, 0.65)",
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Preloader = () => {
  const { preloaderTrigger } = usePortfolioTheme();
  return <PreloaderSequence key={preloaderTrigger} />;
};

export default Preloader;
