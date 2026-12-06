"use client";

import { cn } from "@/app/_lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Link from "next/link";
import React, { useState } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";

export const Navbar = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: React.ReactNode;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const prev = scrollYProgress.getPrevious() ?? 0;
      const direction = current - prev;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.header
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={cn(
          "glass-nav fixed top-5 sm:top-7 inset-x-0 mx-auto max-w-fit z-[5000] px-5 sm:px-7 py-3 flex items-center justify-between gap-5 sm:gap-8",
          className
        )}
      >
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          className="hidden md:inline-block text-sm font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors duration-300"
          style={{ color: "var(--text-primary)" }}
        >
          Saghnik
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-4 sm:gap-7"
        >
          {navItems.map((navItem, idx: number) => (
            <Link
              key={`link=${idx}`}
              href={navItem.link}
              className={cn(
                "relative flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-300 text-[var(--text-secondary)] hover:text-[var(--text-primary)] after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[var(--primary-accent)] after:transition-all after:duration-300 hover:after:w-full"
              )}
            >
              <span className="block sm:hidden">{navItem.icon}</span>
              <span className="hidden sm:block">{navItem.name}</span>
            </Link>
          ))}
        </nav>

        {/* Zone 3: Theme Switcher (Vice City Palm <-> Los Santos Cash) */}
        <div
          className="flex items-center shrink-0 pl-2 sm:pl-3 border-l"
          style={{ borderColor: "var(--glass-border)" }}
        >
          <ThemeSwitcher />
        </div>
      </motion.header>
    </AnimatePresence>
  );
};
