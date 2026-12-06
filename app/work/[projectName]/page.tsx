import Footer from "@/app/_components/Footer";
import ProjectTechnologiesMini from "@/app/_components/ProjectTechnologiesMini";
import ScrollRevealHeading from "@/app/_components/ScrollRevealHeading";
import { Navbar } from "@/app/_components/ui/Navbar";
import ShinyButton from "@/app/_components/ui/ShinyButton";
import { portfolioProjects } from "@/app/_lib/constants";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Code,
  Contact as ContactIcon,
  Globe,
  House,
  MoveDown,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ projectName: string }>;
}) {
  const { projectName: projectId } = await params;
  const project = portfolioProjects.find((p) => p.id === projectId);

  if (!project) return { title: "Not Found" };

  return {
    title: `Project ${project.heading}`,
  };
}

const navItems = [
  { name: "Home", link: "/", icon: <House className="size-4" /> },
  { name: "Work", link: "/#work", icon: <BriefcaseBusiness className="size-4" /> },
  { name: "About", link: "/#about", icon: <UserRound className="size-4" /> },
  { name: "Contact", link: "/#contact", icon: <ContactIcon className="size-4" /> },
];

const ProjectOverview = async ({
  params,
}: {
  params: Promise<{ projectName: string }>;
}) => {
  const { projectName: projectId } = await params;
  const project = portfolioProjects.find((p) => p.id === projectId);

  if (!project) return notFound();

  const {
    heading,
    subheading,
    description,
    imageUrl,
    techStack,
    liveDemoUrl,
    sourceCodeUrl,
  } = project;

  const normalizedDemoUrl =
    liveDemoUrl && !liveDemoUrl.startsWith("http")
      ? `https://${liveDemoUrl}`
      : liveDemoUrl;

  return (
    <main className="flex flex-col px-5 sm:px-10 relative">
      <div className="max-w-7xl mx-auto w-full">
        <Navbar navItems={navItems} />

        <div className="pt-32 sm:pt-36">
          <div className="relative z-10">
            <div className="mb-8 flex justify-center">
              <Link
                href="/#work"
                className="glass-btn animate-glass-shimmer inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  color: "var(--text-primary)",
                }}
              >
                <ArrowLeft
                  className="size-3.5"
                  style={{ color: "var(--secondary-accent)" }}
                />
                <span>Back to Portfolio</span>
              </Link>
            </div>

            <div className="text-center max-w-5xl mx-auto">
              <ScrollRevealHeading
                as="h1"
                className="text-[36px] md:text-6xl lg:text-7xl font-black leading-tight tracking-wide uppercase"
              >
                {heading}
              </ScrollRevealHeading>
              <span
                className="text-xl sm:text-3xl md:text-4xl font-semibold tracking-wider uppercase block mt-3"
                style={{ color: "var(--secondary-accent)" }}
              >
                {subheading}
              </span>
            </div>

            <div className="flex items-center justify-center my-16 sm:my-20">
              <Link
                href="#image"
                aria-label="Scroll to project preview"
                className="glass-btn animate-glass-shimmer p-4 rounded-xl transition-all duration-300 hover:translate-y-1"
                style={{
                  color: "var(--secondary-accent)",
                }}
              >
                <MoveDown className="size-8 sm:size-10" strokeWidth={1.6} />
              </Link>
            </div>

            <div
              className="glass-surface rounded-2xl overflow-hidden p-2 sm:p-3"
              id="image"
            >
              <div className="rounded-xl overflow-hidden">
                <Image
                  src={imageUrl}
                  width={2000}
                  height={1000}
                  alt={heading}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="glass-surface mt-10 mb-28 p-8 sm:p-12 flex flex-col md:flex-row gap-10 md:gap-12 justify-between">
              <div className="flex-1">
                <ScrollRevealHeading
                  as="h2"
                  className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold mb-6"
                >
                  Project Overview
                </ScrollRevealHeading>

                <ProjectTechnologiesMini techStack={techStack} />

                <div className="flex flex-wrap items-center gap-4 mt-10">
                  {normalizedDemoUrl ? (
                    <Link
                      href={normalizedDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ShinyButton
                        icon={<Globe className="size-4" />}
                        iconPosition="left"
                      >
                        View Demo
                      </ShinyButton>
                    </Link>
                  ) : null}

                  <Link
                    href={sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ShinyButton
                      icon={<Code className="size-4" />}
                      iconPosition="left"
                    >
                      Source Code
                    </ShinyButton>
                  </Link>
                </div>
              </div>

              <p
                className="flex-1 text-base sm:text-lg leading-relaxed self-center"
                style={{ color: "var(--text-secondary)" }}
              >
                {description}
              </p>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
};

export default ProjectOverview;
