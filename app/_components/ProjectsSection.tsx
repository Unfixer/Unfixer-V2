import Link from "next/link";
import { portfolioProjects } from "../_lib/constants";
import ProjectCard from "./ProjectCard";
import ShinyButton from "./ui/ShinyButton";
import { ChevronRight } from "lucide-react";
import ScrollRevealHeading from "./ScrollRevealHeading";
import BernkastelCat from "./BernkastelCat";

const ProjectsSection = () => {
  return (
    <section className="py-24 sm:py-32 relative z-10" id="work">
      <div className="flex gap-4 flex-col sm:flex-row sm:items-end justify-between">
        <div className="relative flex flex-col items-start">
          <div className="-mb-2.5 ml-1 relative z-30">
            <BernkastelCat location="portfolio" />
          </div>
          <ScrollRevealHeading
            as="h2"
            className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold tracking-tight"
          >
            My portfolio
          </ScrollRevealHeading>
        </div>

        <Link
          href="https://github.com/Unfixer"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ShinyButton icon={<ChevronRight className="size-4" />}>
            All Projects
          </ShinyButton>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-10">
        {portfolioProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
