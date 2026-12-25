import { ArrowUpRight, ArrowDown, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTyping } from '../../hooks/useTyping'
import { typingWords } from '../../data/mock'

export default function Hero({ profile }) {
  const typed = useTyping(typingWords)

  return (
    <section
      id="top"
      className="relative flex min-h-[90vh] items-center px-6 pt-24 pb-16 lg:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-gray-200 bg-white px-4 py-1.5 font-mono text-xs text-gray-600 dark:border-gray-700 dark:bg-[#161922] dark:text-gray-300"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Open to AI/ML & Full-Stack Roles · {profile.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-gray-900 dark:text-white sm:text-7xl lg:text-8xl"
        >
          Hi, I'm <span className="gradient-text">Dipesh</span>.
          <br />
          I build web products
          <br />
          <span className="text-gray-500 dark:text-gray-400">and I'm teaching them to</span>{' '}
          <span className="italic text-accent">think</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300"
        >
          {profile.tagline} Currently going deep into{' '}
          <span className="font-mono font-semibold text-accent">
            {typed}
            <span className="animate-pulse">|</span>
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent dark:bg-white dark:text-gray-900 dark:hover:bg-accent dark:hover:text-white"
          >
            View Projects
            <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
          </a>
          
  {/* Download CV Button */}
  <a
    href="/DipeshNewCV.pdf"
    download="DipeshNewCV.pdf"
    className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-gray-900 transition-colors hover:border-accent hover:text-accent dark:border-gray-700 dark:bg-[#161922] dark:text-white dark:hover:border-accent dark:hover:text-accent"
  >
    <Download size={16} />
    Download CV
  </a>
          <a
            href="#contact"
            className="link-underline text-sm font-semibold text-gray-900 dark:text-white"
          >
            Get in touch
          </a>
        </motion.div>
      </div>

      <a
        href="#work"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400 md:flex"
      >
        Scroll <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  )
}