const ProjectTechnologiesMini = ({ techStack }: { techStack: string[] }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 max-w-sm">
      {techStack.map((tech) => (
        <span
          key={tech}
          className="theme-surface-transition text-xs font-medium w-fit rounded-lg py-1.5 px-3.5 whitespace-nowrap shrink-0"
          style={{
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
            color: "var(--text-secondary)",
          }}
        >
          {tech}
        </span>
      ))}
    </div>
  );
};

export default ProjectTechnologiesMini;
