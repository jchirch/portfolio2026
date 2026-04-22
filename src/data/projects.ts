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
    name: "Poke-Gochi",
    tagline:
      "Interactive Tamagotchi app that lets users care for virtual pets, using a Rails API to consume PokéAPI data.",
    bullets: [
      "Developed API functionality with ActiveJob & Sidekiq to manage time-sensitive data decay.",
      "Led a 5-person team in building the greenfield project, handling design, delegation, and presentation.",
    ],
    tech: ["Ruby", "Rails", "React", "JavaScript"],
    image: "https://i.ibb.co/t4v5yvM/pokescreenshot.png",
    links: [
      { label: "Frontend", href: "https://github.com/jchirch/poke-gochi" },
      { label: "API", href: "https://github.com/jchirch/poke-gochi-API" },
    ],
  },
  {
    name: "Rancid Tomatillos",
    tagline:
      "Enhanced legacy API letting users find movies, vote on ratings, and access detailed film info.",
    bullets: [
      "Coupled the app with thorough model and integration testing using Cypress.",
    ],
    tech: ["React", "JavaScript", "CSS", "Cypress"],
    image: "https://i.ibb.co/zhJPwSd/rancidscreenshot.png",
    links: [
      { label: "GitHub", href: "https://github.com/jchirch/rancid-tomatillos" },
    ],
  },
];
