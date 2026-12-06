"use client";

import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProjectTechnologiesMini from "./ProjectTechnologiesMini";
import ScrollRevealHeading from "./ScrollRevealHeading";
import { motion } from "framer-motion";

interface ProjectProps {
  id: string;
  heading: string;
  subheading: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  liveDemoUrl: string;
  sourceCodeUrl: string;
}

const ProjectCard = ({ project }: { project: ProjectProps }) => {
  const { id, heading, subheading, imageUrl, techStack } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card group p-5 sm:p-8 flex flex-col justify-between space-y-6 hover:-translate-y-1"
    >
      <Link
        href={`/work/${id}`}
        className="rounded-xl overflow-hidden block relative border border-[var(--glass-border)]"
      >
        <Image
          src={imageUrl}
          width={1000}
          height={1000}
          alt={heading}
          referrerPolicy="no-referrer"
          className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
      </Link>

      <div>
        <p
          className="text-xs font-semibold tracking-wider uppercase mb-1.5 transition-colors duration-700"
          style={{ color: "var(--secondary-accent)" }}
        >
          {subheading}
        </p>

        <ScrollRevealHeading
          as="h3"
          className="text-2xl sm:text-3xl font-semibold"
        >
          {heading}
        </ScrollRevealHeading>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <ProjectTechnologiesMini techStack={techStack} />
          <Link
            href={`/work/${id}`}
            aria-label={`View details for ${heading}`}
            className="glass-btn animate-glass-shimmer p-3.5 rounded-xl self-start sm:self-end inline-flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              color: "var(--text-primary)",
            }}
          >
            <MoveUpRight
              className="size-5 sm:size-6"
              style={{ color: "var(--secondary-accent)" }}
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
