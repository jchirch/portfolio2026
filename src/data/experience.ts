export type ExperienceItem = {
  company: string;
  role: string;
  date: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "Montanya Distillers",
    role: "General Manager",
    date: "Feb. 2022 – Mar. 2024",
    bullets: [
      "Managed a high-performance 14 person team to handle high-volume work orders under tight deadlines.",
      "Created unique, weekly recipes by integrating industry trends, increasing client retention through innovation.",
    ],
  },
  {
    company: "Vail Resorts, Keystone Resort",
    role: "Manager on Duty, Engineering and Maintenance",
    date: "Nov. 2017 – May 2021",
    bullets: [
      "Managed emergency maintenance calls overnight, ensuring uninterrupted resort operations after hours.",
      "Learned and applied new technical skills in real-time, adapting to evolving operational challenges.",
      "Trained team members in new technical skills, improving efficiency and reducing response times by 20%.",
    ],
  },
];
