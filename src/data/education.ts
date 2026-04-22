export type EducationItem = {
  school: string;
  date: string;
  bullets: string[];
  grade?: string;
};

export const education: EducationItem[] = [
  {
    school: "Turing School of Software & Design",
    date: "Jul. 2024 – Jan. 2025",
    bullets: [
      "1500 hours, 7-month intensive ACCET-accredited software development program.",
      "Certificate in Full-stack Software Engineering in a project-based, remote, accelerated setting.",
      "Student Leadership Committee — selected by faculty to represent cohort, leading weekly retros covering professional development and mental health, and reporting back to CEO.",
    ],
  },
  {
    school: "Warren Wilson College — BS Environmental Studies, Conservation Biology",
    date: "Aug. 2010 – May 2014",
    bullets: [
      "Unique liberal arts institution that combines academics, work, and service.",
      "Highest score in graduating class for Senior thesis, presented at National Science Seminar.",
    ],
    grade: "GPA: 3.4 / 4.0",
  },
];
