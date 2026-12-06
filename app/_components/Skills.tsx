"use client";

import { techCardsItems } from "../_lib/constants";
import TechCard from "./TechCard";
import { motion } from "framer-motion";
import ScrollRevealHeading from "./ScrollRevealHeading";

const Skills = () => {
  const programmingLanguages = techCardsItems.filter(
    (item) => item.category === "language"
  );
  const toolsAndPlatforms = techCardsItems.filter(
    (item) => item.category === "tool"
  );

  // Duplicate arrays for seamless continuous infinite horizontal looping
  const rowOneLoop = [...programmingLanguages, ...programmingLanguages];
  const rowTwoLoop = [...toolsAndPlatforms, ...toolsAndPlatforms];

  return (
    <section
      className="relative z-10 py-16 sm:py-24 overflow-hidden"
      id="about"
    >
      <div className="space-y-4 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <ScrollRevealHeading
            as="h1"
            className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold tracking-tight"
          >
            Current technologies
          </ScrollRevealHeading>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="text-sm min-[430px]:text-base max-w-lg md:max-w-3xl leading-relaxed transition-colors duration-700"
          style={{ color: "var(--text-secondary)" }}
        >
          Pre-final-year B.Tech Electronics &amp; Computer Science student at
          KIIT University and former Java Developer Intern at NIT
          Durgapur. Experienced in custom CUDA kernel engineering, PyTorch, LLM
          fine-tuning (LoRA/QLoRA/RLHF), multi-agent threat intelligence, and
          low-level POSIX systems programming. Harvard CS50x &amp; CS50 AI
          certified.
        </motion.p>
      </div>

      <div className="space-y-8">
        {/* ROW 1: Programming Languages & Frameworks — Automatic Horizontal Scroll Right to Left */}
        <div className="space-y-3">
          <ScrollRevealHeading
            as="h3"
            className="text-lg sm:text-xl font-semibold tracking-wide"
          >
            Programming Languages &amp; Frameworks
          </ScrollRevealHeading>

          <div
            className="relative w-full overflow-hidden py-2"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            }}
          >
            <div className="animate-marquee-rtl flex items-center gap-4">
              {rowOneLoop.map((cardItem, idx) => (
                <TechCard
                  key={`lang-${cardItem.name}-${idx}`}
                  cardInfo={cardItem}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ROW 2: Tools & Infrastructure — Automatic Horizontal Scroll Left to Right */}
        <div className="space-y-3">
          <ScrollRevealHeading
            as="h3"
            className="text-lg sm:text-xl font-semibold tracking-wide"
          >
            Tools &amp; Infrastructure
          </ScrollRevealHeading>

          <div
            className="relative w-full overflow-hidden py-2"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            }}
          >
            <div className="animate-marquee-ltr flex items-center gap-4">
              {rowTwoLoop.map((cardItem, idx) => (
                <TechCard
                  key={`tool-${cardItem.name}-${idx}`}
                  cardInfo={cardItem}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
