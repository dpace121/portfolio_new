import { useReveal } from '../../hooks/useReveal'

export default function About({ profile, experience, skills, education }) {
  const { ref, visible } = useReveal()

  return (
    <section
      id="about"
      ref={ref}
      className={`border-t border-gray-200 px-6 py-20 transition-opacity duration-500 dark:border-gray-800 lg:px-8 lg:py-28 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Bio */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-label mb-2">About</p>
            <h2 className="font-display text-4xl tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Engineer by trade, <span className="italic text-accent">learner</span> by habit.
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            {profile.bio.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Skills — 4 compact pill cards */}
        <div>
          <p className="section-label mb-6">Toolkit</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent"
              >
                <h4 className="font-display text-lg font-semibold text-gray-900 dark:text-white">
                  {group.category}
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-gray-200 bg-gray-50 px-2 py-1 font-mono text-[10px] text-gray-600 dark:border-gray-700 dark:bg-[#0b0d12] dark:text-gray-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience — 3 horizontal cards */}
        <div>
          <p className="section-label mb-6">Experience</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {experience.map((job, i) => (
              <div
                key={i}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                  {job.period}
                </span>
                <h3 className="mt-2 font-display text-2xl leading-tight text-gray-900 dark:text-white">
                  {job.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">{job.company}</p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                  {job.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <p className="section-label mb-6">Education</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {education.map((ed, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent"
              >
                <h3 className="font-display text-xl text-gray-900 dark:text-white">{ed.degree}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{ed.school}</p>
                <p className="mt-1 font-mono text-xs text-accent">{ed.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}