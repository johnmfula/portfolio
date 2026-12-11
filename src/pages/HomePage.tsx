import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
// Temporarily disabled commercial services section:
// import { ServicesSection } from '@/components/sections/ServicesSection';
import { LatestInsightsSection } from '@/components/sections/LatestInsightsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { scrollToSection } from '@/utils/scroll';

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  useDocumentMeta({
    // Original commercial title & description:
    // title: 'John Mfula | Full Stack Software Engineer & Fintech Consultant',
    // description:
    //   'John Mfula is a results-driven Full Stack Software Engineer and software consultant based in Lusaka, Zambia, specializing in custom business software, ERP systems, web and mobile applications, APIs, payment infrastructure, and fintech platforms.',
    title: 'John Mfula | Full Stack Software Engineer',
    description:
      'John Mfula is a results-driven Full Stack Software Engineer based in Lusaka, Zambia, specializing in custom business software, ERP systems, web and mobile applications, APIs, payment infrastructure, and fintech platforms.',
    canonicalPath: '/',
  });

  useEffect(() => {
    const scrollTarget = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTarget) {
      const timer = window.setTimeout(() => {
        scrollToSection(scrollTarget);
        navigate(location.pathname, { replace: true, state: null });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.state, navigate]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      {/* Temporarily disabled commercial services section:
      <ServicesSection />
      */}
      <LatestInsightsSection />
      <ContactSection />
    </>
  );
}
