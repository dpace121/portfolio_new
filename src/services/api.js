import emailjs from '@emailjs/browser'
import { profile, projects, experience, skills, education, learning } from '../data/mock'

// Portfolio content stays mock — no backend needed
export const api = {
  getProfile: () => Promise.resolve(profile),
  getExperience: () => Promise.resolve(experience),
  getProjects: () => Promise.resolve(projects),
  getSkills: () => Promise.resolve(skills),
  getEducation: () => Promise.resolve(education),
  getLearning: () => Promise.resolve(learning),

  // Contact form → EmailJS
  sendContact: async (payload) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      throw new Error('EmailJS environment variables are missing')
    }

    await emailjs.send(
      serviceId,
      templateId,
      {
        name: payload.name,
        email: payload.email,
        message: payload.message,
      },
      publicKey
    )

    return { ok: true }
  },
}

console.log({
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
})