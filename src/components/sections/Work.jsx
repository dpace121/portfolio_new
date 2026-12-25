import { ArrowUpRight} from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'

function FeaturedProject({ project }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref}
      className={`rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-500 hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-orange-100 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
          Featured AI Project
        </span>
        <span className="font-mono text-xs text-gray-500 dark:text-gray-400">{project.year}</span>
      </div>

      <h3 className="mt-4 font-display text-3xl tracking-tight text-gray-900 dark:text-white sm:text-4xl">
        {project.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-md border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[10px] text-gray-600 dark:border-gray-700 dark:bg-[#0b0d12] dark:text-gray-400"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Code
          </a>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            View Project <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Work({ projects }) {
  const featured = projects.find((p) => p.featured) || projects[0]
  const others = projects.filter((p) => p.id !== featured?.id)

  return (
    <section id="work" className="px-6 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="section-label mb-2">Projects</p>
          <h2 className="font-display text-4xl tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Things I've built that <span className="italic text-accent">shipped</span>.
          </h2>
        </div>

        <FeaturedProject project={featured} />

        {others.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    {p.status}
                  </span>
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">{p.year}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl text-gray-900 dark:text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-gray-100 px-2 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-4 text-sm">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    Code
                  </a>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    Visit <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}