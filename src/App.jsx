import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Marquee from './components/sections/Marquee'
import Work from './components/sections/Work'
import Learning from './components/sections/Learning'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import { api } from './services/api'
import { marqueeItems } from './data/mock'
import { useTheme } from './hooks/useTheme'

export default function App() {
  useTheme() // Applies dark class on <html> before children render

  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [experience, setExperience] = useState([])
  const [skills, setSkills] = useState([])
  const [education, setEducation] = useState([])
  const [learning, setLearning] = useState([])

  useEffect(() => {
    api.getProfile().then(setProfile)
    api.getProjects().then(setProjects)
    api.getExperience().then(setExperience)
    api.getSkills().then(setSkills)
    api.getEducation().then(setEducation)
    api.getLearning().then(setLearning)
  }, [])

  if (!profile) return null

  return (
    <>
      <Navbar />
      <main>
        <Hero profile={profile} />
        <Marquee items={marqueeItems} />
        <Work projects={projects} />
        <Learning learning={learning} />
        <About profile={profile} experience={experience} skills={skills} education={education} />
        <Contact profile={profile} />
      </main>
      <Footer />
    </>
  )
}