export type VolunteerItem = {
  title: string;
  date: string;
  description: string;
};

export const volunteering: VolunteerItem[] = [
  {
    title: "onX Maps Inc. — Mountain Project Regional Admin",
    date: "Jan. 2020 – Ongoing",
    description:
      "Help maintain a comprehensive database of crowdsourced information focused on outdoor recreation and education, ensuring it's organized with relevant information.",
  },
];

export type LanguageItem = {
  name: string;
  level: string;
  dots: number;
};

export const languages: LanguageItem[] = [
  { name: "English", level: "Native", dots: 5 },
  { name: "Italian", level: "Beginner", dots: 2 },
  { name: "Spanish", level: "Novice", dots: 1 },
];
