export type Skill = {
  name: string;
  icon: string;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

const devicon = (path: string, version = "latest") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@${version}/icons/${path}`;

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Frameworks",
    skills: [
      { name: "Angular", icon: devicon("angular/angular-original.svg") },
      { name: "Go", icon: devicon("go/go-original-wordmark.svg") },
      { name: "Node.js", icon: devicon("nodejs/nodejs-original.svg") },
      { name: "React", icon: devicon("react/react-original.svg") },
      { name: "TypeScript", icon: devicon("typescript/typescript-original.svg") },
      { name: "Ruby", icon: devicon("ruby/ruby-original.svg") },
      { name: "Rails", icon: devicon("rails/rails-original-wordmark.svg", "v2.16.0") },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "Cypress", icon: devicon("cypressio/cypressio-original-wordmark.svg") },
      { name: "RSpec", icon: devicon("rspec/rspec-plain-wordmark.svg") },
      { name: "Playwright", icon: devicon("playwright/playwright-original.svg") },
    ],
  },
  {
    title: "Development Tools",
    skills: [
      { name: "React Router", icon: devicon("reactrouter/reactrouter-original-wordmark.svg") },
      { name: "JSON", icon: devicon("json/json-plain.svg") },
      { name: "Git", icon: devicon("git/git-original-wordmark.svg") },
      { name: "GitHub", icon: devicon("github/github-original.svg") },
      { name: "HTML5", icon: devicon("html5/html5-original.svg") },
      { name: "Markdown", icon: devicon("markdown/markdown-original.svg") },
      { name: "Postman", icon: devicon("postman/postman-original.svg") },
      { name: "YAML", icon: devicon("yaml/yaml-original.svg") },
      { name: "PostgreSQL", icon: devicon("postgresql/postgresql-original.svg") },
    ],
  },
  {
    title: "Currently Learning",
    skills: [
      { name: "AWS", icon: devicon("amazonwebservices/amazonwebservices-original-wordmark.svg") },
      { name: "Next.js", icon: devicon("nextjs/nextjs-original-wordmark.svg") },
      { name: "Python", icon: devicon("python/python-original.svg") },
      { name: "Django", icon: devicon("django/django-plain.svg") },
    ],
  },
];
