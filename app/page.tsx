import { ContactCta, EducationSection, ExperienceSection, Hero, ProjectsSection, ServicesSection, SkillsSection } from '@/components/portfolio/home-sections'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProjectsSection />
      <ServicesSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactCta />
    </main>
  )
}
