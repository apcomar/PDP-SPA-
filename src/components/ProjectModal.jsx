export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const { title, category, summary, tech, repoUrl, liveUrl } = project;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-sky-500">{category}</span>
            <h3 className="text-xl font-bold mt-1">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-sm px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 cursor-pointer"
          >
            Close
          </button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {summary}
        </p>

        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="text-xs px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap gap-4 text-sm font-semibold">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sky-500 hover:underline"
            >
              Source Repository
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sky-500 hover:underline"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
