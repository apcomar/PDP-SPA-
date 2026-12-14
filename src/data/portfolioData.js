export const PROFILE = {
  name: "Arnie Omar",
  role: "IT Student • Web, Cloud & Automation Builder",
  tagline:
    "Building responsive React web apps, structured databases, and practical workflow tools.",
  location: "Taguig, Metro Manila, Philippines",
  email: "abomar@student.apc.edu.ph",
  githubUrl: "https://github.com/apcomar",
  linkedinUrl: "https://www.linkedin.com/in/arnie-omar-312bab377",
  avatarUrl: `${import.meta.env.BASE_URL}profile.jpg`,
};

export const SKILLS = [
  { id: "react", name: "React & Vite", level: "SPA & Components" },
  { id: "tailwind", name: "Tailwind CSS", level: "Responsive UI" },
  { id: "js", name: "JavaScript (ES6+)", level: "Array Methods & State" },
  { id: "sql", name: "SQL / MySQL & Redis", level: "Schema & Queries" },
  { id: "azure", name: "Microsoft Azure", level: "VMs & NGINX" },
  { id: "automation", name: "Power Automate & AHK", level: "Workflow Scripts" },
];

export const PROJECTS = [
  {
    id: "pdp-spa",
    title: "Personal Developer Portfolio (SPA)",
    category: "React",
    summary:
      "Single-page portfolio built with React, Vite, and Tailwind CSS featuring persistent theme state and project filtering.",
    tech: ["React", "Vite", "Tailwind CSS"],
    repoUrl: "https://github.com/apcomar/PDP-SPA-",
    liveUrl: "https://apcomar.github.io/PDP-SPA-/",
  },
  {
    id: "expense-tracker",
    title: "Mini Expense Tracker",
    category: "Web",
    summary:
      "Browser expense tracker using ES6 array helpers (.map, .filter, .reduce) and spread syntax for clean state updates.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/apcomar",
    liveUrl: "",
  },
  {
    id: "azure-nginx-lab",
    title: "Azure Ubuntu VM & NGINX Setup",
    category: "Cloud",
    summary:
      "Configured a cloud Ubuntu virtual machine with NGINX, resource groups, and network security rules.",
    tech: ["Azure", "Ubuntu", "NGINX"],
    repoUrl: "https://github.com/apcomar",
    liveUrl: "",
  },
  {
    id: "stock-automation",
    title: "Market Data & VBA Chart Flow",
    category: "Automation",
    summary:
      "Automated desktop data capture paired with an Excel VBA macro to organize figures and generate charts.",
    tech: ["Power Automate", "Excel VBA"],
    repoUrl: "https://github.com/apcomar",
    liveUrl: "",
  },
];
