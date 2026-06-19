export const personalInfo = {
  name: "Dang Hoang Son",
  title: "Fullstack Developer",
  summary:
    "4+ years of experience building web and mobile applications using React, Next.js, NestJS, TypeScript, Redis, RabbitMQ and AWS.",
  email: "dhson0612@gmail.com",
  linkedin: "https://www.linkedin.com/in/son-dang-9003432b0",
  github: "https://github.com/sonDang612",
  phone: "+84 354 335 099",
  resumeUrl: "/DangHoangSon_Resume.pdf",
};

export const aboutSummary =
  "I'm a Fullstack Developer with 4+ years of experience crafting robust web and mobile applications. I specialize in building scalable, high-performance systems using React, Next.js, NestJS, and TypeScript across the full stack. I have strong hands-on experience with cloud infrastructure on AWS, asynchronous message processing with RabbitMQ, and distributed caching with Redis. I'm passionate about clean architecture, developer experience, and delivering fast, accessible user interfaces.";

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    id: "aiodds",
    company: "AiOdds",
    position: "Senior Fullstack Developer",
    period: "2025 – Present",
    location: "Remote",
    responsibilities: [
      "Architected and developed a scalable sports analytics platform using Next.js and NestJS",
      "Designed microservices with RabbitMQ for real-time sports odds ingestion and processing",
      "Implemented Redis caching strategies to handle high-traffic read operations",
      "Deployed and maintained applications on AWS using EC2, S3, CloudFront and Route 53",
      "Led technical code reviews and mentored junior developers",
    ],
    achievements: [
      "Reduced average API response time by 40% through Redis caching",
      "Built real-time odds aggregation system supporting 10,000+ concurrent users",
      "Automated deployment workflows and improved system reliability on AWS infrastructure",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "Redis",
      "RabbitMQ",
      "PostgreSQL",
      "AWS",
    ],
  },
  {
    id: "zigvy",
    company: "Zigvy Corporation",
    position: "Fullstack Developer",
    period: "2024 – 2025",
    location: "Ho Chi Minh City, Vietnam",
    responsibilities: [
      "Built and maintained responsive web applications with React and TypeScript",
      "Developed RESTful APIs and GraphQL services backed by NestJS",
      "Collaborated with designers and product managers on feature development",
      "Implemented CI/CD pipelines with GitHub Actions and containerized with Docker",
      "Deployed and maintained applications on AWS using EC2, S3, CloudFront and Route 53",
    ],
    achievements: [
      "Delivered 3 major product features ahead of schedule",
      "Improved frontend bundle performance by 30% through code splitting and lazy loading",
      "Enhanced application availability and scalability through AWS-based deployment architecture",
    ],
    tech: [
      "React",
      "TypeScript",
      "NestJS",
      "GraphQL",
      "Docker",
      "MongoDB",
      "GitHub Actions",
    ],
  },
  {
    id: "doublefish",
    company: "Double Fish",
    position: "Fullstack Developer",
    period: "2023 – 2024",
    location: "Ho Chi Minh City, Vietnam",
    responsibilities: [
      "Developed UIs for e-commerce and inventory management systems",
      "Implemented responsive pixel-perfect designs from Figma mockups",
      "Migrated legacy jQuery codebase to modern React with TypeScript",
      "Integrated payment gateways and third-party logistics APIs",
    ],
    achievements: [
      "Rebuilt legacy frontend with React, reducing initial load time by 50%",
      "Increased user engagement by 25% through UX improvements",
    ],
    tech: [
      "React",
      "TypeScript",
      "TailwindCSS",
      "JavaScript",
      "REST APIs",
      "Git",
    ],
  },
  {
    id: "muha",
    company: "MUHA Technology",
    position: "Fullstack Developer",
    period: "2021 – 2023",
    location: "Ho Chi Minh City, Vietnam",
    responsibilities: [
      "Built web and mobile applications using React and React Native",
      "Developed backend services with Node.js and Express",
      "Integrated third-party APIs, analytics tools, and push notifications",
      "Wrote unit tests and maintained technical documentation",
    ],
    achievements: [
      "Contributed to first React Native app launch with 5,000+ downloads",
      "Delivered first full-stack feature independently within 3 months of joining",
    ],
    tech: ["React", "React Native", "Node.js", "Express", "MySQL", "Firebase"],
  },
];

export interface Project {
  id: string;
  name: string;
  description: string;
  tech: string[];
  highlights: string[];
  github: string | null;
  live: string | null;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "sponsports",
    name: "SponSports",
    image: "/aiodds.jpg",
    description:
      "A sports sponsorship marketplace connecting brands with athletes and organizations. Features real-time analytics dashboards, automated contract management, and campaign ROI tracking.",
    tech: [
      "Next.js",
      "NestJS",
      "Typescript",
      "PostgreSQL",
      "MongoDB",
      "CI/CD",
      "AWS",
    ],
    highlights: [
      "Real-time analytics dashboard",
      "Automated contract generation",
      "Multi-tenant architecture",
      "AWS S3 media storage",
      "Deployed and maintained the platform on AWS infrastructure",
    ],
    github: null,
    live: "https://www.aiodds.com",
  },
  {
    id: "aiscore",
    name: "AiScore",
    image: "/aiscore.jpg",
    description:
      "A comprehensive sports platform providing live scores, match statistics, league standings, fixtures, and real-time updates across multiple sports including football, basketball, tennis, and esports.",
    tech: [
      "Next.js",
      "NestJS",
      "Typescript",
      "PostgreSQL",
      "MongoDB",
      "CI/CD",
      "AWS",
    ],
    highlights: [
      "Displayed real-time match scores and events",
      "Provided league standings, schedules, and team statistics",
      "Supported multiple sports including football, basketball, tennis, and esports",
      "Optimized data delivery for high-concurrency live updates",
      "Deployed and maintained the platform on AWS infrastructure",
    ],
    github: null,
    live: "https://www.aiscore.com",
  },
  {
    id: "hrforte",
    name: "HRFORTE",
    image: "/hrforte.jpg",
    description:
      "A comprehensive HR management system covering employee onboarding, performance tracking, payroll automation, and attendance monitoring for mid-to-large enterprises.",
    tech: [
      "React",
      "NestJS",
      "Typescript",
      "PostgreSQL",
      "MongoDB",
      "CI/CD",
      "AWS",
    ],
    highlights: [
      "Automated payroll processing",
      "Performance review workflows",
      "Leave management system",
      "Role-based access control",
      "Deployed and maintained the platform on AWS infrastructure",
    ],
    github: null,
    live: "https://hrforte.com",
  },
  {
    id: "double-fish",
    name: "Double Fish",
    image: "/doublefish.jpg",
    description:
      "An e-commerce and inventory management platform for seafood products, with real-time stock tracking, supplier management, and order fulfillment workflows.",
    tech: [
      "Next.js",
      "NestJS",
      "Typescript",
      "PostgreSQL",
      "MongoDB",
      "CI/CD",
      "Vietnix VPS",
    ],
    highlights: [
      "Real-time inventory tracking",
      "Multi-vendor support",
      "Order management dashboard",
      "Supplier portal",
      "Deployed and maintained the platform on Vietnix VPS",
    ],
    github: null,
    live: "https://doublefish.com.vn",
  },
  {
    id: "vbwf",
    name: "Vietnam Bodybuilding and Weightlifting Federation",
    image: "/vbwf.jpg",
    description:
      "The official website of the Vietnam Bodybuilding and Weightlifting Federation (VBWF), providing information about national competitions, athlete rankings, federation news, events, and organizational activities.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "CI/CD", "Vercel"],
    highlights: [
      "Developed and maintained the federation's official website",
      "Managed news, events, and competition information",
      "Implemented SEO-friendly pages with static generation",
      "Deployed and maintained the platform on Vercel",
    ],
    github: null,
    live: "https://vbwf.org.vn",
  },
  {
    id: "muha-app",
    name: "MUHA",
    image: "/muha.png",
    description:
      "A digital platform for creative professionals to showcase portfolios, connect with clients, and manage freelance projects end-to-end with real-time messaging.",
    tech: [
      "React Native",
      "ExpressJS",
      "PostgreSQL",
      "MongoDB",
      "CI/CD",
      "Matbao",
    ],
    highlights: [
      "Cross-platform mobile app",
      "Real-time messaging",
      "Portfolio builder",
      "Payment integration",
    ],
    github: null,
    live: "https://muha.vn",
  },
];

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "Shadcn",
      "Antd",
    ],
  },
  {
    category: "Backend",
    skills: [
      "NestJS",
      "Node.js",
      "Express",
      "GraphQL",
      "REST APIs",
      "WebSocket",
    ],
  },
  {
    category: "Database",
    skills: ["PostgreSQL", "MongoDB", "MSSQL", "Redis", "TypeORM"],
  },
  {
    category: "Cloud",
    skills: ["AWS", "Vercel", "Vietnix", "Matbao", "Cloudflare"],
  },
  {
    category: "DevOps",
    skills: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Nginx"],
  },
  {
    category: "AI Agents",
    skills: ["MCP", "AI Agents"],
  },
];
