export default function Marquee({ items }) {
  return (
    <div className="overflow-hidden border-y border-gray-200 bg-gray-50 py-4 dark:border-gray-800 dark:bg-[#12141a]">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-6 font-mono text-xs uppercase tracking-widest text-gray-600 dark:text-gray-400">
            {item}
            <span className="mx-6 text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}