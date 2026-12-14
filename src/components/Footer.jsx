export default function Footer({ name, githubUrl, linkedinUrl }) {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 py-8 mt-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>{name} • Personal Developer Portfolio</p>
        <div className="flex gap-5">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="hover:text-sky-500">
            GitHub
          </a>
          <a href={linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-sky-500">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
