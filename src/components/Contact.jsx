import { useState } from "react";

export default function Contact({ email, githubUrl, linkedinUrl }) {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus("Please enter both your name and a message.");
      return;
    }
    setStatus(`Message prepared for ${email} from ${form.name.trim()}.`);
    setForm({ name: "", message: "" });
  }

  return (
    <section id="contact" className="py-14 border-t border-slate-200 dark:border-slate-800 max-w-5xl mx-auto px-4">
      <h2 className="text-2xl sm:text-3xl font-bold">Contact</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
        Reach out directly at <span className="font-medium">{email}</span>, connect on LinkedIn or GitHub, or send a quick note below.
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-sky-500 hover:text-sky-500 transition-colors"
        >
          LinkedIn Profile
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-sky-500 hover:text-sky-500 transition-colors"
        >
          GitHub Profile
        </a>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 max-w-xl space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
            Message
          </label>
          <textarea
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
          />
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-sky-600 text-white text-sm font-semibold hover:bg-sky-500 transition-colors cursor-pointer"
        >
          Send Message
        </button>

        {status && (
          <p className="text-sm font-medium text-sky-500 pt-1">{status}</p>
        )}
      </form>
    </section>
  );
}
