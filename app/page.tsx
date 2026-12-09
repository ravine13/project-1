import { ContactCta, EducationSection, ExperienceSection, Hero, ProjectsSection, ServicesSection, SkillsSection } from '@/components/portfolio/home-sections'
import { AboutSection } from '@/components/portfolio/about-section'

export default function HomePage() {
    return (
        <main>
            <Hero />
            <ProjectsSection />
            <AboutSection />
            <ServicesSection />
            <ExperienceSection />
            <SkillsSection />
            <EducationSection />
            <ContactCta />
        </main>
    )
}