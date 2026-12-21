import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { AvailabilityBadge } from './AvailabilityBadge'
import { HeroStats } from './HeroStats'
import { TechnologyPanels } from './TechnologyPanels'

const reveal = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }

function WorkspaceFallback() {
  return <div className="workspace" aria-label="Developer and video editing workstation fallback visual">
    <div className="workspace-light workspace-light-one" /><div className="workspace-light workspace-light-two" />
    <div className="workspace-art">CODE<br />EDIT<br />CREATE<i /></div><div className="workspace-shelf"><i /><i /><i /></div><div className="wall-plant"><i /><i /><i /></div>
    <div className="chair"><i /></div>
    <div className="workspace-desk"><div className="desk-leg desk-leg-one" /><div className="desk-leg desk-leg-two" /><div className="pc"><span /><span /><span /></div><div className="monitor-lightbar" />
      <div className="monitor code-monitor"><div className="monitor-top"><i /><i /><i /><b>portfolio.tsx</b></div><div className="code-screen"><div>{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</div><div className="terminal"><i /><i /><i /><i /></div></div></div>
      <div className="monitor edit-monitor"><div className="monitor-top"><i /><i /><i /><b>sequence_07.prproj</b></div><div className="edit-screen"><div className="video-frame"><span /><i /></div><div className="edit-controls" /><div className="edit-timeline">{Array.from({ length: 5 }, (_, index) => <i key={index} />)}</div></div></div>
      <div className="keyboard" /><div className="mouse" /><div className="headphone-stand" /><div className="headphones"><i /><i /></div><div className="camera" /><div className="desk-plant"><i /><i /><i /></div><div className="microphone"><i /></div>
    </div><div className="workspace-floor" /><TechnologyPanels />
  </div>
}

export function Hero() {
  return <section className="hero" id="home">
    <motion.div className="hero-copy" initial="hidden" animate="show" transition={{ staggerChildren: .12, delayChildren: .12 }}>
      <motion.div variants={reveal}><AvailabilityBadge /></motion.div>
      <motion.p variants={reveal} className="role-label">Full stack developer <span>×</span> Video editor</motion.p>
      <motion.h1 variants={reveal}>Turning Ideas into<br /><em>Digital Experiences.</em></motion.h1>
      <motion.p variants={reveal} className="hero-description">I build modern <strong>web applications</strong> and create compelling <strong>visual stories</strong> through video editing.</motion.p>
      <motion.div variants={reveal} className="hero-actions"><a className="primary-button" href={portfolio.projectsAnchor}>Explore My Work <ArrowUpRight size={18} /></a><a className="secondary-button" href={portfolio.contactAnchor}>Let&apos;s Connect <Mail size={17} /></a></motion.div>
      <motion.div variants={reveal}><HeroStats /></motion.div>
    </motion.div>
    <motion.div className="workspace-wrap" initial={{ opacity: 0, scale: .98, x: 24 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1], delay: .2 }}><WorkspaceFallback /></motion.div>
  </section>
}
