export const site = {
  name: "Joe Chirchirillo",
  title: "Full-Stack Developer",
  description:
    "Full-stack developer building vibrant, engaging, and accessible web applications with a focus on React, TypeScript, and thoughtful design.",
  location: "Lander, WY",
  email: "cchirchirillo3@gmail.com",
  phone: "704-998-8006",
  resumeUrl:
    "https://drive.google.com/file/d/1Jxnaw5LPDs8QvUv-bMC6_IIbmRi324q7/view?usp=sharing",
  profileImage: "/img/jcheadshot.png",
  logo: "/img/logo.png",
  socials: {
    github: {
      username: "jchirch",
      url: "https://github.com/jchirch",
    },
    linkedin: {
      username: "joechirchirillo",
      url: "https://www.linkedin.com/in/joechirchirillo",
    },
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
