"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { usePortfolioTheme } from "./ThemeProvider";
import { cn } from "../_lib/utils";

interface ScrollRevealHeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  offset?: [
    "start 0.95" | "start 0.85" | "start 0.75",
    "end 0.35" | "end 0.2" | "end 0.1"
  ];
}

/**
 * Refined scroll-responsive typography colour transition.
 * Vice City stops: #FFF1DC -> #FEC497 -> #E9639B -> #B586C3
 * Los Santos stops: #F0EBDD -> #D7C49B -> #78964B -> #4F7F2A
 */
export const ScrollRevealHeading = ({
  children,
  as = "h2",
  className,
  offset = ["start 0.95", "end 0.2"],
}: ScrollRevealHeadingProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { theme } = usePortfolioTheme();
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const viceCityStops = ["#FFF1DC", "#FEC497", "#E9639B", "#B586C3"];
  const losSantosStops = ["#F0EBDD", "#D7C49B", "#78964B", "#4F7F2A"];

  const activeStops = theme === "los-santos" ? losSantosStops : viceCityStops;

  const color = useTransform(
    scrollYProgress,
    [0, 0.36, 0.72, 1],
    activeStops
  );

  const MotionTag = motion[as];

  return (
    <div ref={ref} className="inline-block w-full">
      <MotionTag
        style={
          prefersReducedMotion
            ? { color: activeStops[1] }
            : { color }
        }
        className={cn(
          "transition-colors duration-300 ease-out [text-wrap:balance]",
          className
        )}
      >
        {children}
      </MotionTag>
    </div>
  );
};

export default ScrollRevealHeading;
