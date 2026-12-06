export const techCardsItems = [
  // Row 1: Programming Languages & Frameworks
  {
    name: "CUDA C/C++",
    description: "Custom GPU Kernels & HPC",
    imageUrl: "/imgs/logos/c.svg",
    bgColor: "bg-[#76B900]/20",
    category: "language",
  },
  {
    name: "Python",
    description: "Deep Learning & AI Security",
    imageUrl: "/imgs/logos/python.svg",
    bgColor: "bg-[#3776AB]/20",
    category: "language",
  },
  {
    name: "C / C++17",
    description: "Systems & Network Engines",
    imageUrl: "/imgs/logos/c.svg",
    bgColor: "bg-[#61DAFB]/20",
    category: "language",
  },
  {
    name: "x86 Assembly",
    description: "Low-Level ISA & Stack VM",
    imageUrl: "/imgs/logos/asm.svg",
    bgColor: "bg-dark-200/10 dark:bg-white/10",
    category: "language",
  },
  {
    name: "PyTorch",
    description: "Transformers & LoRA/RLHF",
    imageUrl: "/imgs/logos/python.svg",
    bgColor: "bg-[#EE4C2C]/20",
    category: "language",
  },
  {
    name: "LangGraph",
    description: "Multi-Agent Systems & RAG",
    imageUrl: "/imgs/logos/python.svg",
    bgColor: "bg-[#0ACF83]/20",
    category: "language",
  },
  {
    name: "Java",
    description: "Enterprise Backend & JDBC",
    imageUrl: "/imgs/logos/git.svg",
    bgColor: "bg-[#F89820]/20",
    category: "language",
  },
  {
    name: "TypeScript",
    description: "Full-Stack Web Engineering",
    imageUrl: "/imgs/logos/typescript.svg",
    bgColor: "bg-[#3178C6]/20",
    category: "language",
  },

  // Row 2: Tools & Infrastructure
  {
    name: "Azure AI",
    description: "Agentic Workflows & Cloud",
    imageUrl: "/imgs/logos/aws.svg",
    bgColor: "bg-[#0078D4]/20",
    category: "tool",
  },
  {
    name: "AWS",
    description: "EC2, S3 & SageMaker",
    imageUrl: "/imgs/logos/aws.svg",
    bgColor: "bg-[#FF9900]/20",
    category: "tool",
  },
  {
    name: "Linux / POSIX",
    description: "OS Internals & Sockets",
    imageUrl: "/imgs/logos/c.svg",
    bgColor: "bg-dark-200/10 dark:bg-white/10",
    category: "tool",
  },
  {
    name: "MITRE ATT&CK",
    description: "Threat Intelligence & SecAI",
    imageUrl: "/imgs/logos/git.svg",
    bgColor: "bg-[#F1502F]/20",
    category: "tool",
  },
  {
    name: "Docker",
    description: "Containerization",
    imageUrl: "/imgs/logos/dkr.svg",
    bgColor: "bg-dark-200/10 dark:bg-white/10",
    category: "tool",
  },
  {
    name: "Kubernetes",
    description: "Cluster Orchestration",
    imageUrl: "/imgs/logos/kubernetes.svg",
    bgColor: "bg-dark-200/10 dark:bg-white/10",
    category: "tool",
  },
  {
    name: "Git / CMake",
    description: "Build & Version Control",
    imageUrl: "/imgs/logos/git.svg",
    bgColor: "bg-[#F1502F]/20",
    category: "tool",
  },
  {
    name: "FAISS / MySQL",
    description: "Vector & Relational DBs",
    imageUrl: "/imgs/logos/mongodb.svg",
    bgColor: "bg-dark-200/10 dark:bg-white/10",
    category: "tool",
  },
];

export const portfolioProjects = [
  {
    id: "cudamalwareanalyzer",
    heading: "CUDA Malware Similarity Analyzer",
    subheading: "GPU-Accelerated Malware Analysis · 50× CPU Throughput",
    description:
      "Built 7 custom CUDA kernels for edit distance, cosine similarity, and Jaccard distance across PE32/PE32+ corpora, achieving over 50× CPU-baseline throughput on binary-classification workloads. Delivered a 5-stage pipeline with a custom PE parser, byte n-gram feature extraction, DBSCAN family clustering, CLI, Google Test, and CMake.",
    imageUrl: "/imgs/projects/portfolio-mockup2.png",
    techStack: [
      "CUDA C/C++",
      "C++17",
      "PyTorch",
      "CMake",
      "Google Test",
    ],
    liveDemoUrl: "",
    sourceCodeUrl:
      "https://github.com/Unfixer/CUDA-Malware-Similarity-Analyzer",
  },
  {
    id: "watchtowerai",
    heading: "Watchtower AI",
    subheading: "4-Agent Threat Intelligence & SOC Analyst · 80% Faster Triage",
    description:
      "Architected a 4-agent LangGraph threat-intelligence workflow for alert ingestion, MITRE ATT&CK TTP classification, IOC enrichment, attack timeline reconstruction, and executive playbook generation using Azure AI function-calling. Built for the Microsoft AI Agents League Hackathon, reducing analyst triage time by an estimated 80%.",
    imageUrl: "/imgs/projects/portfolio-mockup1.png",
    techStack: [
      "Python",
      "LangGraph",
      "Azure AI",
      "MITRE ATT&CK",
    ],
    liveDemoUrl: "",
    sourceCodeUrl: "https://github.com/Unfixer/Watchtower-AI",
  },
  {
    id: "toralizer",
    heading: "Toralizer",
    subheading: "Transparent SOCKS5 / Tor Runtime Proxy in C",
    description:
      "Engineered a transparent Linux network privacy tool in C using LD_PRELOAD to intercept connect() system calls at runtime, routing arbitrary application TCP traffic through the SOCKS5/Tor network with DNS-over-proxy leak prevention and zero application-code changes.",
    imageUrl: "/imgs/projects/portfolio-mockup1.png",
    techStack: [
      "C",
      "Linux",
      "LD_PRELOAD",
      "POSIX Sockets",
    ],
    liveDemoUrl: "",
    sourceCodeUrl: "https://github.com/Unfixer/Toralizer",
  },
  {
    id: "webserver",
    heading: "TCP Server – Custom Network Engine",
    subheading: "Concurrent Multi-Client Network Engine in C",
    description:
      "Implemented a high-concurrency multi-client TCP network engine in C using POSIX sockets, non-blocking I/O, connection pooling, an event-driven architecture, and custom byte-stream framing, alongside low-level x86 Assembly systems research.",
    imageUrl: "/imgs/projects/portfolio-mockup3.jpg",
    techStack: [
      "C",
      "POSIX Sockets",
      "Linux",
      "x86 Assembly",
    ],
    liveDemoUrl: "",
    sourceCodeUrl: "https://github.com/Unfixer/TCP-Server",
  },
];

export const tooltipItems = [
  {
    id: 1,
    name: "Adrish Neogi",
    designation: "Efficient and succinct!",
    image: "/imgs/avatars/Adrishneogi.jpeg",
  },
];

export const testimonialItems = [
  {
    id: 1,
    stars: 5,
    name: "Adrish Neogi",
    proffesion: "Project Collaborator",
    description:
      "“You have exceeded our expectations for your early completion of the project and quality of work, one of the best experiences I have ever had”",
    image: "/imgs/avatars/Adrishneogi.jpeg",
  },
];
