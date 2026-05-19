export type ExperienceItem = {
  company: string;
  role: string;
  date: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "McGraw Hill",
    role: "Software Engineer I",
    date: "April. 2025 – Present",
    bullets: [
      "I build scalable and interactive learning platforms as part of the Open Learning Engineering Team. I focus on delivering personalized digital experiences for students, teachers, and educators worldwide through innovative, high quality software solutions.",
      "I collaborate with cross-functional teams to design, develop, deploy, and maintain web applications that enhance the learning experience for users.",
    ],
  },
  {
    company: "Freelance Web Developer",
    role: "Contractor and Designer",
    date: "April 2024 – Present",
    bullets: [
      "Worked with small local businesses on e-commerce solutions, web design, and research into emerging technologies.",
    ],
  },
];
