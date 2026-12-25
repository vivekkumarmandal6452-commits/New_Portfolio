import { Footer } from '../components/Footer'
import { ScrollProgressBar } from '../components/MotionPrimitives'
import { Navbar } from '../components/Navbar'
import { TechMarquee } from '../components/TechMarquee'
import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { HomeSection } from '../sections/HomeSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ServicesSection } from '../sections/ServicesSection'
import { SkillsSection } from '../sections/SkillsSection'
import { VideoEditingSection } from '../sections/VideoEditingSection'

export function Home() {
  return (
    <div className="min-h-screen bg-[#04060a] text-white">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <HomeSection />
        <TechMarquee />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <VideoEditingSection />
        <ServicesSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
