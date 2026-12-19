import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

const links = [['Home','home'],['About Me','about'],['My Projects','projects'],['My Skills','skills']]
const moreLinks = [['Experience','experience'],['Education','education'],['Certifications','certifications'],['Achievements','achievements'],['Contact Me','contact']]

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const allLinks = [...links, ...moreLinks, ['Resume / CV', 'resume']]
  const link = ([label, id]) => <a key={id} className={`nav-link ${active === id ? 'active' : ''}`} href={id === 'resume' ? '#contact' : `#${id}`} onClick={() => { setOpen(false); setMoreOpen(false) }}>{label}</a>
  return <header className="site-header"><nav className="nav-shell" aria-label="Main navigation"><a className="brand" href="#home" aria-label="Marcus, home"><span className="brand-mark">m<span>.</span></span><span className="brand-name">marcus<span>.dev</span></span></a><div className="desktop-nav">{links.map(link)}<div className="more-wrap"><button className={`nav-link more-button ${moreLinks.some(([, id]) => active === id) ? 'active' : ''}`} onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>More <ChevronDown size={14} /></button>{moreOpen && <div className="dropdown">{moreLinks.map(link)}<a className="nav-link" href="#contact" onClick={() => setMoreOpen(false)}>Resume / CV <ArrowUpRight size={13} /></a></div>}</div></div><a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></nav>{open && <div className="mobile-nav">{allLinks.map(link)}<a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>Let&apos;s talk <ArrowUpRight size={14} /></a></div>}</header>
}