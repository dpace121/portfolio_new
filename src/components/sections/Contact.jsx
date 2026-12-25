import { useState } from 'react'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { api } from '../../services/api'

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.sendContact(form)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-gray-200 bg-gray-50 px-6 py-20 dark:border-gray-800 dark:bg-[#12141a] lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="section-label mb-2">Contact</p>
            <h2 className="font-display text-4xl tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Let's build something <span className="italic text-accent">real</span>.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              I'm open to AI/ML, full-stack, and automation roles. Drop a message and I'll reply
              within a day.
            </p>

            <ul className="mt-8 space-y-1">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-gray-200 py-3 text-sm text-gray-900 transition-colors hover:text-accent dark:border-gray-800 dark:text-white"
                  >
                    <span className="font-medium">{s.label}</span>
                    <span className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                      {s.handle}
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="section-label mb-2 block">Name</label>
                  <input
                    name="name"
                    required
                    value={form.name}
                    onChange={onChange}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-[#0b0d12] dark:text-white"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="section-label mb-2 block">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-[#0b0d12] dark:text-white"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="section-label mb-2 block">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={onChange}
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none focus:border-accent dark:border-gray-700 dark:bg-[#0b0d12] dark:text-white"
                  placeholder="Tell me about the role or project."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-accent dark:hover:text-white"
              >
                {status === 'sending' && (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending
                  </>
                )}
                {status === 'sent' && (
                  <>
                    <Check size={16} /> Message sent
                  </>
                )}
                {(status === 'idle' || status === 'error') && (
                  <>
                    Send message <ArrowUpRight size={16} />
                  </>
                )}
              </button>
              {status === 'error' && (
                <p className="text-sm text-red-500">Something went wrong. Try again.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}