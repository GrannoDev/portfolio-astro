export const siteConfig = {
  name: "Magnus Granno",
  url: "https://magnusgranno.com",
  title: "Magnus Granno | Fullstack Software Developer",
  description:
    "Magnus Granno is a fullstack developer with a frontend focus, leading frontend on ClimbAlong at Northtech and building fast, well-made web products from Denmark.",
  locale: "en_US",
  language: "en-US",
  themeColor: "#09090b",
  role: "Fullstack Software Developer",
  location: "Denmark",
  employer: "Northtech Aps",
  education: "Cphbusiness Academy",
  image: "/og-image.png",
  email: "magnus@northtech.dk",
  languages: ["English", "Danish"],
  keywords: [
    "Magnus Granno",
    "fullstack software developer",
    "software engineer portfolio",
    "frontend lead",
    "Angular developer",
    "TypeScript developer",
    "Java developer",
    "Node.js developer",
    "SvelteKit developer",
    "React Native developer",
    "web performance",
    "portfolio",
    "Denmark developer",
  ],
  knowsAbout: [
    "Fullstack web development",
    "Frontend architecture",
    "Angular",
    "TypeScript",
    "JavaScript",
    "Java",
    "Spring Boot",
    "Node.js",
    "SvelteKit",
    "React",
    "Tailwind CSS",
    "PostgreSQL",
    "Hono",
    "React Native",
    "Expo",
    "Drizzle ORM",
    "Docker",
    "Web performance",
    "User interface engineering",
  ],
} as const;

export const profiles = {
  linkedin: {label: "LinkedIn", href: "https://www.linkedin.com/in/magnus-granno-b965911bb"},
  github: {label: "GitHub", href: "https://github.com/GrannoDev"},
  x: {label: "X", href: "https://x.com/magnus_granno"},
} as const;

/** What the hero shows about the owner. */
export interface Identity {
  name: string;
  role: string;
  location: string;
  email: string;
}

export interface Profile {
  label: string;
  href: string;
}
