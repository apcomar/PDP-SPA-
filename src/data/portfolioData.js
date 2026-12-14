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
    id: "resonant-userdes",
    title: "Resonant — Focus Music & Art App",
    category: "USERDES",
    summary:
      "USERDES focus music and digital art streaming prototype designed in Figma with a persistent now-playing bar, progress scrubbing, volume control, separated Following and Who to Follow flows, and responsive layouts.",
    tech: ["Figma", "UI/UX Design", "React", "Tailwind CSS"],
    repoUrl: "",
    liveUrl: "https://www.figma.com/proto/OYALScOKy3ZydPzz9PQCK4/Untitled?node-id=51-3158&p=f&t=fjV1N8tUgQiNlbNF-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A17&show-proto-sidebar=1&hide-ui=1",
  },
  {
    id: "mini-expense-tracker",
    title: "Mini Expense Tracker",
    category: "WebProg",
    summary:
      "Vanilla JavaScript web app (index.html and script.js) using ES6 array methods (.map, .filter, .reduce) and spread syntax to track and filter expenses.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)"],
    repoUrl: "",
    liveUrl: "",
  },
  {
    id: "hextech-profile-spa",
    title: "Hextech-Themed Developer Profile",
    category: "MobProg",
    summary:
      "Custom React profile build styled with a Hextech theme and structured component layout.",
    tech: ["React", "CSS", "Git"],
    repoUrl: "https://github.com/apcomar/MOBPROG-IT252-react-w3schools/tree/feature/customize_my_website",
    liveUrl: "",
  },
];
