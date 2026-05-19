export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  tagline: string;
  bullets: string[];
  tech: string[];
  image?: string;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    name: "Tracker",
    tagline:
      "Job application tracking tool designed to help job seekers organize and manage their job search efficiently.",
    bullets: [
      "Designed and built the job application creation functionality, including both front-end and back-end components, with a focus on usability and seamless integration.",
      "Architected the relational database structure, enabling scalable and efficient data interactions for team-wide implementation.",
      "Led introduction of foreign technologies (TypeScript and Tailwind CSS) to the team, providing guidance, integration, and documentation.",
    ],
    tech: ["Ruby", "Rails", "React", "JavaScript", "TypeScript", "Tailwind"],
    image: "https://i.ibb.co/1sChx1y/Screenshot-2025-01-12-at-5-36-57-PM.png",
    links: [
      {
        label: "Live",
        href: "https://tracker-crm-fe-38f7cf1aaca5.herokuapp.com/",
      },
      { label: "Frontend", href: "https://github.com/turingschool/tracker-crm-fe" },
      { label: "API", href: "https://github.com/turingschool/tracker-crm" },
    ],
  },
  {
      name: "codecrawler",
      tagline:
        "Multi-agent D&D AI orchestration system that coordinates specialized agents to generate dynamic narratives and enforce game rules.",
      bullets: [
        "Designed multi-agent orchestration (Narrative, Rules, State) to decompose narrative generation and ensure rule compliance.",
        "Built a TypeScript/Express backend with PostgreSQL migrations, integrated Google Gemini for AI, and containerized with Docker Compose for reproducible deployment.",
      ],
      tech: ["Node.js", "TypeScript", "Express", "Angular", "PostgreSQL", "Docker", "Google Gemini"],
      image: "https://i.ibb.co/mrNpS8QL/Screenshot-2026-05-18-at-6-55-59-PM.png",
      links: [
        { label: "Frontend", href: "https://github.com/jchirch/codecrawler-frontend" },
        { label: "API", href: "https://github.com/jchirch/codecrawler-api" },
      ],
    },
    {
    name: "DataProject",
    tagline:
      "A single-page web app that turns your Mountain Project tick export into a dashboard, allowing climbers to track their progress.",
    bullets: [
      "Agentic Engineered data crunching at it's finest, with a React front-end and a Python back-end.",
    ],
    tech: ["React", "JavaScript", "CSS"],
    image: "https://i.ibb.co/S4TbSXrf/Screenshot-2026-04-22-at-2-19-45-PM.png",
    links: [
      { label: "URL", href: "https://dataprojectcsv.vercel.app/" },
      { label: "GitHub", href: "https://github.com/jchirch/DataProject" },
    ],
  },
];
