import { useMemo, useState } from "react";

function ProjectCard({ project, onSelect }) {
  const { title, category, summary, tech } = project;

  return (
    <article className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col justify-between gap-4">
      <div>
        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-500">
          {category}
        </span>
        <h3 className="text-lg font-bold mt-2">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          {summary}
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <span
              key={item}
              className="text-xs px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-sm font-semibold text-sky-500 hover:underline cursor-pointer"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default function Projects({ projects, onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="py-14 border-t border-slate-200 dark:border-slate-800 max-w-5xl mx-auto px-4">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Projects</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Filter by track or click a project for details.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === category
                  ? "bg-sky-600 text-white border-sky-600"
                  : "border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
