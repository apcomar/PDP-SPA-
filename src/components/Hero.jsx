export default function Hero({ name, role, tagline, location, avatarUrl }) {
  return (
    <section className="py-16 md:py-24 max-w-5xl mx-auto px-4">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div className="flex-1 text-center md:text-left">
          <p className="text-xs uppercase tracking-widest font-semibold text-sky-500 mb-3">
            {location}
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {name}
          </h1>
          <p className="mt-3 text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">
            {role}
          </p>
          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400 leading-relaxed mx-auto md:mx-0">
            {tagline}
          </p>
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-3">
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-500 transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="relative p-1.5 rounded-2xl bg-gradient-to-tr from-sky-500/40 via-cyan-400/20 to-slate-700/40 shadow-lg">
            <img
              src={avatarUrl}
              alt={`${name} profile`}
              className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 object-cover rounded-xl bg-slate-900 border border-slate-200/80 dark:border-slate-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
