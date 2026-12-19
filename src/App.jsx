import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Hero from './components/home/Hero.jsx'
import AboutMe from './components/about/AboutMe.jsx'
import Projects from './components/projects/Projects.jsx'
import Skills from './components/skills/Skills.jsx'
import Journey from './components/experience/Journey.jsx'
import Contact from './components/contact/Contact.jsx'
import Footer from './components/layout/Footer.jsx'
import './App.css'

function App() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    document.documentElement.classList.add('js-scroll-reveal')
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id)
    }), { rootMargin: '-25% 0px -65% 0px' })
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    }), { threshold: 0.12 })
    document.querySelectorAll('.content-section, .journey-item, .contact-section').forEach((element) => revealObserver.observe(element))
    return () => { observer.disconnect(); revealObserver.disconnect(); document.documentElement.classList.remove('js-scroll-reveal') }
  }, [])
  return <div className="min-h-screen bg-black text-white"><Navbar active={active} /><main><Hero /><AboutMe /><Projects /><Skills /><Journey /><Contact /></main><Footer /></div>
}

export default App
