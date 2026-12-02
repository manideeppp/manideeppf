export const siteConfig = {
  name: "Manideep Reddy Parupati",
  title: "Backend Enginner | Freelance Web Developer",
  tagline: "Software Engineer specializing in Voice AI, backend systems, and cloud platforms.",
  //valueProposition: "I turn complex ideas into elegant, performant products that users love.",
  email: "manideepparupati@gmail.com",
  //phone: "+91 9515320303",
  location: "Hyderabad, India",
  availability: "Open to work",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/manideeppp",
    linkedin: "https://linkedin.com",
    //twitter: "https://twitter.com",
    email: "manideepparupati@gmail.com",
  },
};

export const typewriterPhrases = [
  "Voicebot Backend Developer",
  "Voice AI Engineer",
  "Cloud Platform Builder",
];

export const stats = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Projects Shipped", value: 10, suffix: "+" },
 { label: "Happy Clients", value: 10, suffix: "+" },
  { label: "GitHub Commits", value: 4200, suffix: "+" },
];

export const expertise = [
  {
    icon: "Monitor",
    title: "Frontend",
    description: "React, TypeScript, and pixel-perfect interfaces with buttery-smooth interactions.",
  },
  {
    icon: "Server",
    title: "Backend",
    description: "Scalable APIs, databases, and serverless architectures built for performance.",
  },
  {
    icon: "Palette",
    title: "Design",
    description: "User-centered design systems, prototyping, and brand-aligned visual language.",
  },
  {
    icon: "Cloud",
    title: "DevOps",
    description: "CI/CD pipelines, cloud infrastructure, and observability at scale.",
  },
];

export const journey = [
  {
    year: "2020",
    role: "B.Tech in Computer Science and Engineering",
    org: "National Institute of Technology, Rourkela",
    description: "Bachelor's graduate in Computer Science and Engineering with a focus on software engineering, algorithms, and system architecture.",
  },
  {
year: "2023",
role: "Software Intern",
org: "Unistring Tech Solutions Pvt. Ltd. (UTS)",
description: "Developed an automated code analysis platform using Cppcheck, SonarQube, and Bash scripting to generate comprehensive security and quality assessment reports. Built an interactive Tinkr-based interface for code uploads and report visualization, streamlining code review workflows and improving vulnerability detection."
},
{
year: "July 2024 – Present",
  role: "Software Engineer (SDE 1)",
  org: "Airtel Digital",
  description: [
    "Maintained and enhanced Airtel's internal cloud platform responsible for managing deployments, infrastructure services, and application lifecycle management.",
    "Developed and supported backend services using Java and Spring Boot, ensuring platform reliability and scalability.",
    "Worked on Airtel Voicebot, a conversational layer that handles customer interactions before routing to traditional IVR systems or support executives.",
    "Contributed to solutions that helped achieve a 60% reduction in operational costs and an 80% improvement in customer support efficiency.",
    "Optimized intent recognition and entity extraction using multiple Large Language Models (LLMs) to improve conversational accuracy.",
    "Implemented multilingual capabilities to deliver seamless customer experiences across diverse language groups.",
    "Designed and built production-grade conversation scenarios and workflows that serve as reusable blueprints for Voicebot use cases across different business categories."
  ]}

  // {
  //   year: "2025 December - Present",
  //   role: "Freelance Web Developer",
  //   org: "Self-employed",
  //   description: "Architected real-time collaboration features and design system foundations.",
  // },
];



export const projects = [
  {
    id: "voicebot",
    title: "Airtel Voicebot",
    category: "AI / Voicebot",
    description:
      "Enterprise conversational AI platform handling customer interactions before traditional IVR routing. Improved support efficiency through intent recognition, entity extraction, multilingual support, and automated workflows.",
    //image: "/projects/voicebot.png",
    tech: [
      "Java",
      "Spring Boot",
      "LLMs",
      "REST APIs",
      "Voice AI",
    ],
    liveUrl: "",
    githubUrl: "",
  },

  {
    id: "airtel-cloud",
    title: "Airtel Internal Cloud Platform",
    category: "Cloud",
    description:
      "Cloud infrastructure platform used internally for deployments, workload management, and application lifecycle operations. Built and maintained services supporting scalable deployments and CI/CD workflows.",
    //image: "/projects/cloud.png",
    tech: [
      "Java",
      "Spring Boot",
      "Docker",
      "Kubernetes",
      "CI/CD",
    ],
    liveUrl: "",
    githubUrl: "",
  },

  {
    id: "uts-analyzer",
    title: "Automated Code Analysis Platform",
    category: "Cloud",
    description:
      "Developed during internship at UTS. Integrated Cppcheck, SonarQube, and Bash pipelines to automate security and quality analysis with detailed reporting and visualization.",
   // image: "/projects/uts.png",
    tech: [
      "SonarQube",
      "Cppcheck",
      "Bash",
      "Tinkr",
    ],
    liveUrl: "",
    githubUrl: "",
  },

  {
    id: "swachitram",
    title: "Swachitram",
    category: "Web Apps",
    description:
      "A modern web platform focused on delivering an intuitive user experience with responsive design, optimized performance, and scalable architecture.",
    //image: "/projects/swachitram.png",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    websiteUrl: "https://swachitram.vercel.app",
    liveUrl: "https://swachitram.vercel.app",
    githubUrl: "",
  },

  {
    id: "fuko",
    title: "Fuko",
    category: "Web Apps",
    description:
      "A full-stack web application featuring responsive UI, modern design principles, and seamless user interactions across devices.",
    //image: "/projects/fuko.png",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
    ],
     websiteUrl: "https://fuko-website.vercel.app",
    liveUrl: "https://fuko-website.vercel.app",
    githubUrl: "",
  },
];

export type TechItem = {
  name: string;
  slug: string;
  color: string;
  proficiency: string;
  usage: string;
};

export const techStack: Record<string, TechItem[]> = {
  Languages: [
    { name: "Java", slug: "java", color: "007396", proficiency: "Expert", usage: "Core language for Airtel Voicebot and internal cloud microservices." },
    { name: "Python", slug: "python", color: "3776AB", proficiency: "Advanced", usage: "LLM experimentation, scripting, and AI pipeline automation." },
    { name: "C++", slug: "cplusplus", color: "00599C", proficiency: "Advanced", usage: "High-performance algorithms and competitive programming." },
    { name: "C", slug: "c", color: "A8B9CC", proficiency: "Proficient", usage: "Systems programming and static analysis tooling." },
    { name: "TypeScript", slug: "typescript", color: "3178C6", proficiency: "Advanced", usage: "Type-safe full-stack web applications and interactive UIs." },
  ],
  Frameworks: [
    { name: "React", slug: "react", color: "61DAFB", proficiency: "Advanced", usage: "Built Swachitram, Fuko, and interactive 3D web experiences." },
    { name: "Framer Motion", slug: "framer", color: "0055FF", proficiency: "Advanced", usage: "Fluid UI transitions and gesture-driven micro-interactions." },
    { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4", proficiency: "Advanced", usage: "Rapid, responsive design systems across web projects." },
    { name: "Three.js", slug: "threedotjs", color: "FFFFFF", proficiency: "Proficient", usage: "Interactive 3D scenes, lighting, and WebGL experiences." },
    { name: "Node.js", slug: "nodedotjs", color: "339933", proficiency: "Proficient", usage: "Backend APIs and full-stack JavaScript services." },
  ],
  Backend: [
    { name: "Spring Boot", slug: "springboot", color: "6DB33F", proficiency: "Expert", usage: "Production-grade backend services for Airtel Digital platforms." },
    { name: "REST APIs", slug: "swagger", color: "85EA2D", proficiency: "Expert", usage: "Designed scalable, documented APIs for Voicebot workflows." },
    { name: "OpenAI", slug: "openai", color: "FFFFFF", proficiency: "Advanced", usage: "Intent recognition and entity extraction across multiple LLMs." },
    { name: "PostgreSQL", slug: "postgresql", color: "4169E1", proficiency: "Proficient", usage: "Relational data modeling and transactional backend storage." },
    { name: "MongoDB", slug: "mongodb", color: "47A248", proficiency: "Proficient", usage: "NoSQL document storage for full-stack web applications." },
  ],
  Tools: [
    { name: "Git", slug: "git", color: "F05032", proficiency: "Expert", usage: "Version control and collaborative workflows across teams." },
    { name: "VS Code", slug: "visualstudiocode", color: "007ACC", proficiency: "Expert", usage: "Primary editor for TypeScript, React, and Python." },
    { name: "IntelliJ IDEA", slug: "intellijidea", color: "FFFFFF", proficiency: "Expert", usage: "Daily IDE for Java and Spring Boot enterprise development." },
    { name: "Postman", slug: "postman", color: "FF6C37", proficiency: "Expert", usage: "API testing, debugging, and automated collection runs." },
    { name: "Grafana", slug: "grafana", color: "F46800", proficiency: "Advanced", usage: "Real-time service observability and latency dashboards." },
    { name: "Kibana", slug: "kibana", color: "005571", proficiency: "Advanced", usage: "Log aggregation and troubleshooting production incidents." },
  ],
  Cloud: [
    { name: "Docker", slug: "docker", color: "2496ED", proficiency: "Advanced", usage: "Containerized microservices for consistent deployments." },
    { name: "Kubernetes", slug: "kubernetes", color: "326CE5", proficiency: "Advanced", usage: "Orchestrating scalable workloads on Airtel's cloud platform." },
    { name: "Vercel", slug: "vercel", color: "FFFFFF", proficiency: "Advanced", usage: "Zero-config CI/CD and edge hosting for web apps." },
    { name: "SonarQube", slug: "sonarqube", color: "4E9BCD", proficiency: "Proficient", usage: "Automated code quality and security analysis pipelines." },
    { name: "Linux", slug: "linux", color: "FCC624", proficiency: "Advanced", usage: "Server administration, Bash scripting, and cloud environments." },
  ],
};

export const hobbies = [
  { title: "Photography", emoji: "📸", size: "large" as const, description: "Street & landscape" },
  { title: "Music", emoji: "🎹", size: "small" as const, description: "Piano & synths" },
  { title: "Gaming", emoji: "🎮", size: "medium" as const, description: "Indie & strategy" },
  { title: "Cricket", emoji: "✍️", size: "medium" as const, description: "Tech essays" },
  { title: "Trekking", emoji: "🏔️", size: "small" as const, description: "Sierra trails" },
 // { title: "Coffee", emoji: "☕", size: "small" as const, description: "Pour-over nerd" },
  { title: "Cinema", emoji: "🎬", size: "large" as const, description: "Arthouse films" },
];

export const process = [
  { step: "01", title: "Discover", description: "Deep dive into goals, users, and constraints to define the north star." },
  { step: "02", title: "Design", description: "Wireframes, prototypes, and design systems that tell a cohesive story." },
  { step: "03", title: "Build", description: "Clean, tested code with iterative feedback loops and performance budgets." },
  { step: "04", title: "Ship", description: "Deploy, monitor, and optimize — then celebrate and iterate." },
];

export const testimonials = [
  {
    quote: "Alex transformed our product vision into reality. The attention to detail and craft is unmatched.",
    name: "Sarah Chen",
    role: "CEO, Lumina Labs",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    quote: "One of the most talented engineers I've worked with. Ships fast without sacrificing quality.",
    name: "Marcus Webb",
    role: "CTO, Streamline",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
  },
  {
    quote: "Our conversion rate jumped 35% after Alex redesigned our onboarding flow. Incredible impact.",
    name: "Elena Rodriguez",
    role: "Head of Product, NovaPay",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];
