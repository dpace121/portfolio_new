import { Brain, BookOpen, Eye } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'

const icons = [Brain, BookOpen, Eye]

export default function Learning({ learning }) {
  const { ref, visible } = useReveal()

  return (
    <section
      id="learning"
      ref={ref}
      className={`border-t border-gray-200 px-6 py-20 transition-opacity duration-500 dark:border-gray-800 lg:px-8 lg:py-28 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label mb-2">AI Focus</p>
            <h2 className="font-display text-4xl tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Currently learning <span className="italic text-accent">AI/ML</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-gray-600 dark:text-gray-400">
            Not claiming to be an expert — these are the areas I'm actively building with.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {learning.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-accent dark:border-gray-800 dark:bg-[#161922] dark:hover:border-accent"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                    <Icon size={20} />
                  </div>
                  <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-mono text-[10px] text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-gray-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}