export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    title: "URL Shortener",
    description: "URL shortening service with analytics, custom links, and QR code generation. Built with Node.js, Express and MongoDB.",
    tech: ["Node.js", "Express", "MongoDB", "TypeScript"],
    github: "https://github.com/alejandrordeveloper/url-shortener",
    demo: "https://url.alejandrodev.dpdns.org/",
  },
  {
    title: "Cono Café",
    description: "Final project - Coffee shop management system with order management, inventory, and customer tracking.",
    tech: ["JavaScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/alejandrordeveloper/Final-Project",
    demo: "https://cono-cafe.onrender.com",
  },
  {
    title: "MyWallet",
    description: "Personal finance management application for tracking expenses, income, and budget planning.",
    tech: ["Python", "Django", "PostgreSQL"],
    github: "https://github.com/alejandrordeveloper/MyWallet",
    demo: "https://alejandrordeveloper.github.io/MyWallet/",
  },
  {
    title: "Black Jack",
    description: "Interactive Blackjack card game with smooth animations and responsive design.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/alejandrordeveloper/Black-Jack",
    demo: "https://alejandrordeveloper.github.io/Black-Jack/",
  },
  {
    title: "Bot Quotes",
    description: "WhatsApp bot for generating and sharing random inspirational quotes.",
    tech: ["Python", "WhatsApp API"],
    github: "https://github.com/alejandrordeveloper/Bot-Quotes",
    demo: "#",
  },
];
