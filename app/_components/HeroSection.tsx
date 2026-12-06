"use client";

import { ChevronRight, Download } from "lucide-react";
import ShinyButton from "./ui/ShinyButton";
import { AnimatedTooltip } from "./ui/Tooltip";
import { tooltipItems } from "../_lib/constants";
import Link from "next/link";
import { TextGenerateEffect } from "./ui/TextGenerate";
import ScrollRevealHeading from "./ScrollRevealHeading";
import { usePortfolioTheme } from "./ThemeProvider";

const HeroSection = () => {
  const { theme } = usePortfolioTheme();
  const isLosSantos = theme === "los-santos";

  const buttonTextGradient = isLosSantos
    ? "linear-gradient(135deg, #F0EBDD 0%, #C6A66B 48%, #A5B879 100%)"
    : "linear-gradient(135deg, #FFF1DC 0%, #FEC497 48%, #E9639B 100%)";

  return (
    <section
      className="pb-20 pt-36 sm:pt-40 sm:pb-28 min-h-screen flex flex-col items-center justify-center relative"
      id="home"
    >
      <div className="flex flex-col justify-center items-center relative z-10 text-center max-w-5xl mx-auto">
        <p
          className="uppercase font-semibold text-xs sm:text-sm tracking-[0.22em] transition-colors duration-700"
          style={{ color: "var(--secondary-accent)" }}
        >
          Durgapur, India · ML Engineer · AI Security · GPU &amp; Systems
        </p>

        <TextGenerateEffect
          words="Quality & Efficiency"
          className="text-[40px] md:text-6xl lg:text-7xl font-bold text-center max-w-5xl leading-snug tracking-wide"
        />

        {/* Primary Editorial Headline with Scroll-Driven Colour Transition */}
        <div className="mt-3 sm:mt-4">
          <ScrollRevealHeading
            as="h2"
            offset={["start 0.85", "end 0.1"]}
            className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight"
          >
            Engineering Beyond Abstractions.
          </ScrollRevealHeading>
        </div>

        <p
          className="pt-5 pb-8 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed transition-colors duration-700"
          style={{ color: "var(--text-secondary)" }}
        >
          Hi, I&apos;m Saghnik — an Electronics &amp; Computer Science student
          at KIIT University focused on deep learning, CUDA-accelerated
          computing, and AI security. I build custom CUDA ML pipelines,
          multi-agent threat-intelligence systems, and low-level Linux network
          tools.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          <Link href="#work">
            <ShinyButton icon={<ChevronRight className="size-4" />}>
              See My Work
            </ShinyButton>
          </Link>

          <a
            href="/resume/CV_en.pdf"
            download
            className="glass-btn animate-glass-shimmer flex items-center gap-2.5 h-12 px-5 rounded-xl font-medium transition-all duration-300 group hover:-translate-y-0.5"
          >
            <Download
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ color: "var(--primary-accent)" }}
            />
            <span
              className="text-sm sm:text-base font-semibold"
              style={{
                backgroundImage: buttonTextGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Download CV
            </span>
          </a>
        </div>

        <div className="flex flex-row items-center justify-center mb-6 w-full mt-10">
          <AnimatedTooltip items={tooltipItems} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
