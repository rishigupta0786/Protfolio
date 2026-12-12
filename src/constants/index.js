import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  redux,
  docker,
  git,
  figma,
  store,
  jjk,
  snapit,
  nowted,
  remotestate,
} from "../assets";
export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "exp",
    title: "Experience",
  },
  {
    id: "tech",
    title: "Technology",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
  {
    id: "resume",
    title: "Resume",
  },
];

const services = [
  {
    title: "Web Developer",
    desc: "Fast, accessible, pixel-perfect interfaces that feel great on every screen.",
    icon: web,
  },
  {
    title: "React Developer",
    desc: "Component-driven apps with React & Next.js, built to scale and easy to maintain.",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    desc: "Clean REST APIs, auth and data layers with Node.js and modern databases.",
    icon: backend,
  },
  {
    title: "UI/UX Designer",
    desc: "Design-minded engineering — from Figma prototypes to polished motion.",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML5",
    icon: html,
  },
  {
    name: "CSS",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Tailwind",
    icon: tailwind,
  },
  {
    name: "NodeJS",
    icon: nodejs,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "Figma",
    icon: figma,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Redux",
    icon: redux,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company_name: "RemoteState",
    icon: remotestate,
    iconBg: "#383E56",
    date: "Feb 2025 - June 2025",
    points: [
      "Developed an interview management dashboard using React.js and Next.js",
      "Integrated RESTful APIs and Shadcn/UI components for dynamic user interactions",
      "Reduced page load time by ~40% through component optimization and lazy loading",
      "Collaborated in Agile sprints with backend and design teams using GitHub and Figma",
    ],
  },
];

const projects = [
  {
    name: "StoreX - Asset Management",
    description:
      "Web-based HR tool to manage company assets, employee WFH status, and leave data with admin controls and reporting features.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "restapi",
        color: "pink-text-gradient",
      },
    ],
    image: store,
    source_code_link: "https://github.com/RSrishigupta/StoreX",
  },
  {
    name: "Nowted - Notes App",
    description:
      "Full-stack note-taking application with secure login, user authentication, and cross-device synchronization capabilities.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "jwt",
        color: "pink-text-gradient",
      },
    ],
    image: nowted, // Add your project image import
    source_code_link: "https://github.com/RSrishigupta/nowted_Nextjs",
    live_demo_link:
      "https://nowted-react.web.app/",
  },
  {
    name: "Jujutsu Kaisen Explorer",
    description:
      "Interactive anime character explorer with dynamic routing, search functionality, and detailed character profiles from a public API.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "react-query",
        color: "green-text-gradient",
      },
      {
        name: "typescript",
        color: "pink-text-gradient",
      },
    ],
    image: jjk, // Add your project image import
    source_code_link: "https://github.com/rishigupta0786/JujutsuKaisen",
    live_demo_link: "https://jujutsu-kaisen-sand.vercel.app/",
  },
  {
    name: "SnapIt - Image Gallery",
    description:
      "Stylish animated image gallery with smooth transitions, responsive layout, and interactive UI elements for enhanced visual experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "framer-motion",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: snapit, // Add your project image import
    source_code_link: "https://github.com/rishigupta0786/Snapit",
    live_demo_link: "https://snapit-beta.vercel.app/",
  },
];

export const heroContent = {
  name: "Rishi Gupta",
  roles: [
    "Full-Stack Developer",
    "React & Next.js Engineer",
    "UI Motion Enthusiast",
    "Problem Solver",
  ],
  chips: ["React", "Next.js", "TypeScript"],
  description:
    "A Full-Stack Developer passionate about crafting scalable & high-performance web solutions.",
  cta1: "Download CV",
  cta2: "Contact Me",
};

export const projectsIntro =
  "Following projects showcase my skills and experience through real-world examples of my work. Each project is briefly described with links to code repositories and live demos. It reflects my ability to solve complex problems, work with different technologies, and manage projects effectively.";

export { services, technologies, experiences, projects };
export const stats = [
  { value: 4, suffix: "+", label: "Projects shipped" },
  { value: 40, suffix: "%", label: "Faster page loads" },
  { value: 5, suffix: " mo", label: "Industry internship" },
];

export const aboutText =
  "I'm a software developer with experience in TypeScript and JavaScript, and expertise in frameworks like React, Next.js, Node.js and Three.js. I'm a quick learner who collaborates closely with clients to create efficient, scalable and user-friendly solutions that solve real-world problems. Let's work together to bring your ideas to life.";

export const socials = [
  { name: "GitHub", href: "https://github.com/rishigupta0786" },
];
