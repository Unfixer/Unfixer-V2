"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BackgroundBeams } from "./ui/BackgroundBeams";
import ShinyButton from "./ui/ShinyButton";
import ScrollRevealHeading from "./ScrollRevealHeading";
import BernkastelCat from "./BernkastelCat";
import { ChevronRight } from "lucide-react";

const Footer = () => {
  const [contactTapped, setContactTapped] = useState(false);

  const handlePawTap = () => {
    setContactTapped(true);
    setTimeout(() => {
      setContactTapped(false);
    }, 1600);
  };

  return (
    <div className="relative mt-20 mb-8 z-10">
      {/* Bernkastel Pixel Art Cat lounging directly on top of the Contacts box */}
      <div className="flex justify-end pr-6 sm:pr-12 -mb-[3px] relative z-30">
        <BernkastelCat location="contacts" onPawTapContact={handlePawTap} />
      </div>

      <footer
        className={`glass-surface flex flex-col justify-center antialiased relative overflow-hidden z-10 transition-all duration-500 ${
          contactTapped
            ? "ring-2 ring-[#5B9BD5] shadow-[0_0_32px_rgba(91,155,213,0.35)]"
            : ""
        }`}
        id="contact"
      >
        <div className="relative z-10">
          <div className="space-y-8 p-8 sm:p-12">
            <div className="max-w-3xl space-y-3">
              <ScrollRevealHeading
                as="h2"
                className="text-3xl sm:text-5xl font-bold leading-[115%] tracking-tight"
              >
                Like what you see? Reach out via email to collaborate!
              </ScrollRevealHeading>

              <p
                className="text-lg sm:text-xl font-semibold tracking-wide transition-colors duration-700"
                style={{ color: "var(--primary-accent)" }}
              >
                Schedule your Call —{" "}
                <Link
                  href="mailto:saghnikbanerjee2004@outlook.com"
                  className="underline decoration-1 underline-offset-4 hover:opacity-85 transition-opacity"
                  style={{
                    color: "var(--secondary-accent)",
                  }}
                >
                  via email
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="mailto:saghnikbanerjee2004@outlook.com">
                <ShinyButton
                  icon={<ChevronRight className="size-4" />}
                  className={
                    contactTapped
                      ? "ring-2 ring-[#8AB8E6] scale-[1.03]"
                      : undefined
                  }
                >
                  Schedule your Call
                </ShinyButton>
              </Link>
            </div>
          </div>

          <div
            className="mt-10 p-8 sm:p-12 border-t flex flex-col md:flex-row justify-between gap-10 md:gap-0"
            style={{ borderColor: "var(--glass-border)" }}
          >
            <div className="space-y-2 max-w-xs">
              <ScrollRevealHeading
                as="h3"
                className="text-xl sm:text-2xl font-bold"
              >
                Saghnik Banerjee
              </ScrollRevealHeading>
              <p
                className="text-xs sm:text-sm leading-relaxed transition-colors duration-700"
                style={{ color: "var(--secondary-accent)" }}
              >
                B.Tech Electronics &amp; Computer Science · KIIT University ·
                Durgapur, India
              </p>
            </div>

            <div className="flex flex-wrap justify-between gap-10 sm:gap-16">
              <ul className="space-y-2.5 text-sm sm:text-base">
                <li>
                  <ScrollRevealHeading
                    as="h3"
                    className="text-base sm:text-lg font-semibold"
                  >
                    Navigate
                  </ScrollRevealHeading>
                </li>
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="#work"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="#about"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              <ul className="space-y-2.5 text-sm sm:text-base">
                <li>
                  <ScrollRevealHeading
                    as="h3"
                    className="text-base sm:text-lg font-semibold"
                  >
                    Projects
                  </ScrollRevealHeading>
                </li>
                <li>
                  <Link
                    href="https://github.com/Unfixer/CUDA-Malware-Similarity-Analyzer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    CUDA Malware Analyzer
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/Unfixer/Watchtower-AI"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Watchtower AI
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/Unfixer/Toralizer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Toralizer
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/Unfixer/TCP-Server"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    TCP Network Engine
                  </Link>
                </li>
              </ul>

              <ul className="space-y-2.5 text-sm sm:text-base">
                <li>
                  <ScrollRevealHeading
                    as="h3"
                    className="text-base sm:text-lg font-semibold"
                  >
                    Socials
                  </ScrollRevealHeading>
                </li>
                <li>
                  <Link
                    href="https://www.linkedin.com/in/saghnik-banerjee-903478311/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    LinkedIn
                  </Link>
                </li>
                <li>
                  <Link
                    href="https://github.com/Unfixer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link
                    href="mailto:saghnikbanerjee2004@outlook.com"
                    className="transition-colors duration-300 text-[var(--secondary-accent)] hover:text-[var(--primary-accent)]"
                  >
                    Email
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <BackgroundBeams className="hidden sm:flex opacity-20" />
      </footer>
    </div>
  );
};

export default Footer;
