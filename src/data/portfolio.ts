export interface Project {
  title: string;
  category: string;
  role: string;
  description: string;
  highlights: string[];
  tools: string[];
  liveUrl?: string;
  repoUrl?: string;
  figmaUrl?: string;
}

export const PROFILE = {
  name: "Danielle Maxine P. Ocampo",
  shortName: "Danielle Ocampo",
  headline: "UI/UX Designer & BSIT Student",
  location: "Cebu City, Philippines",
  availability: "Open for UI/UX & IT OJT Internships",
  email: "ocampodaniellemaxine@gmail.com",
  phone: "(+63) 916-203-6388",
  linkedin: "https://linkedin.com/in/danielle-maxine-ocampo",
  github: "https://github.com/bacrilog",
  resumePath: "/Danielle_Maxine_Ocampo_Resume.pdf",
  summary:
    "BSIT student at Cebu Institute of Technology – University with hands-on experience in UI/UX design, web development, databases, and project management. I build user-centered web and mobile experiences from wireframes and design systems through implementation.",
};

export const PROJECTS: Project[] = [
  {
    title: "CampUs",
    category: "UI/UX Case Study & Prototype",
    role: "UI/UX Designer",
    description:
      "An interactive campus companion prototype designed in Figma, focusing on intuitive navigation, clean visual hierarchy, and streamlined student workflows.",
    highlights: [
      "Designed end-to-end user flows and interactive screen transitions",
      "Crafted a cohesive component system for consistent mobile/web UI",
    ],
    tools: ["Figma", "Wireframing", "Prototyping", "Visual Hierarchy"],
    figmaUrl:
      "https://www.figma.com/proto/E4sfwpEGtqtkFmciuiOJ2v/CampUs?node-id=250-4761&p=f&t=OQ65qZ5OMsYXLhir-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=250%3A4761&show-proto-sidebar=1",
  },
  {
    title: "Elementopia 2.0",
    category: "Academic Capstone Project",
    role: "Project Manager, Designer & Front-End Developer",
    description:
      "A gamified educational web platform spanning 30+ views, built with a reusable design system, custom dashboards, and engaging micro-interactions.",
    highlights: [
      "Led planning, UI/UX design, and front-end implementation across 30+ views",
      "Built a reusable design system with HTML5, CSS3, and JavaScript",
    ],
    tools: ["Design Systems", "HTML5", "CSS3", "JavaScript", "Agile"],
    liveUrl: "https://elementopia-frontend.vercel.app/",
    repoUrl: "https://github.com/igoirshiy/Elementopia-Main",
  },
  {
    title: "LetterLasso",
    category: "Mobile Game Project",
    role: "Frontend Co-Developer & UI Designer",
    description:
      "An Android word-puzzle and vocabulary game co-developed in a 2-person team, featuring responsive layouts across screen densities and smooth screen transitions.",
    highlights: [
      "Designed game UI, screen transitions, and density-independent layouts",
      "Implemented local storage for high scores and player profiles",
    ],
    tools: ["Android Studio", "XML", "Java", "UI Design"],
    repoUrl: "https://github.com/renzymigz/LetterLasso",
  },
  {
    title: "StudyNook",
    category: "Systems Integration Project",
    role: "Solo Developer & UI Designer",
    description:
      "A university library room booking system (web + Android) designed to replace manual registration and prevent scheduling conflicts.",
    highlights: [
      "Designed live room-availability cards and an interactive booking calendar",
      "Integrated HTML/CSS/JS front end with a Java backend and Supabase (PostgreSQL)",
    ],
    tools: ["UI Design", "HTML/CSS/JS", "Java", "Supabase", "Android"],
    repoUrl: "https://github.com/bacrilog/IT342-Ocampo-StudyNook",
  },
  {
    title: "EchoLearn",
    category: "Web & Learning Project",
    role: "Designer & Developer",
    description:
      "An educational application focused on accessible, structured learning experiences and clean interface design.",
    highlights: [
      "Focused on clear information architecture and responsive layouts",
    ],
    tools: ["UI/UX Design", "Web Development", "Git/GitHub"],
    repoUrl: "https://github.com/bacrilog/EchoLearn",
  },
];

export const SKILLS = {
  uiux: [
    "Wireframing",
    "Interactive Prototyping",
    "Design Systems",
    "User Flows",
    "Information Architecture",
    "Visual Hierarchy",
    "Usability Testing",
  ],
  development: [
    "HTML5 & CSS3",
    "JavaScript",
    "Java",
    "Supabase (PostgreSQL)",
    "Android Studio (XML)",
    "Responsive Design",
  ],
  tools: [
    "Figma",
    "Canva",
    "Ibis Paint",
    "Git & GitHub",
    "Google Workspace",
    "Agile / Scrum",
  ],
};

export const CERTIFICATIONS = [
  { name: "AWS Academy Graduate – Generative AI Foundations", issuer: "AWS", date: "Nov 2026" },
  { name: "AWS Academy Graduate – Cloud Foundations", issuer: "AWS", date: "Oct 2026" },
  { name: "Cybersecurity Fundamentals", issuer: "IBM SkillsBuild", date: "Oct 2026" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "Aug 2026" },
  { name: "AI Ready ASEAN (12-Hour Program)", issuer: "ASEAN Foundation & Google.org", date: "Nov 2025" },
  { name: "CIT-U Academic Achiever — Parangal Award", issuer: "Cebu Institute of Technology – University", date: "2023" },
];
