export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-6 py-8 dark:border-gray-800 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-gray-500 dark:text-gray-400 sm:flex-row">
        <span className="font-mono">
          © {new Date().getFullYear()} Dipesh Kayastha — built with React & Tailwind
        </span>
        <a href="#top" className="link-underline hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}