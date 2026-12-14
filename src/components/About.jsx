function SkillBadge({ name, level }) {
  return (
    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
      <p className="font-semibold text-sm">{name}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{level}</p>
    </div>
  );
}

export default function About({ skills }) {
  return (
    <section id="about" className="py-14 border-t border-slate-200 dark:border-slate-800 max-w-5xl mx-auto px-4">
      <h2 className="text-2xl sm:text-3xl font-bold">About &amp; Skills</h2>
      <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400 leading-relaxed">
        I am an Information Technology student focused on front-end web development, database design, cloud basics, and practical desktop automation. I enjoy turning structured ideas into clean, working tools.
      </p>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill) => (
          <SkillBadge key={skill.id} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
}
