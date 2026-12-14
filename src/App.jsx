import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { PROFILE, SKILLS, PROJECTS } from "./data/portfolioData";

const THEME_STORAGE_KEY = "pdp-spa-theme";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved ? saved === "dark" : true;
  });

  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem(THEME_STORAGE_KEY, "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(THEME_STORAGE_KEY, "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <Navbar
        brandName={PROFILE.name}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main>
        <Hero
          name={PROFILE.name}
          role={PROFILE.role}
          tagline={PROFILE.tagline}
          location={PROFILE.location}
          avatarUrl={PROFILE.avatarUrl}
        />
        <About skills={SKILLS} />
        <Projects
          projects={PROJECTS}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <Contact
          email={PROFILE.email}
          githubUrl={PROFILE.githubUrl}
          linkedinUrl={PROFILE.linkedinUrl}
        />
      </main>

      <Footer
        name={PROFILE.name}
        githubUrl={PROFILE.githubUrl}
        linkedinUrl={PROFILE.linkedinUrl}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
