import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientMarquee from './components/ClientMarquee';
import TravelMarketingSection from './components/TravelMarketingSection';
import PortfolioGrid from './components/PortfolioGrid';
import SocialMediaStrategySection from './components/SocialMediaStrategySection';
import EditorialMockupSection from './components/EditorialMockupSection';
import TrainerShowcase from './components/TrainerShowcase';
import IntroSection from './components/IntroSection';
import AboutTimeline from './components/AboutTimeline';
import ProjectModal from './components/ProjectModal';
import FooterContact from './components/FooterContact';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-canvas text-ink">
        <Navbar />
        <main>
          <Hero />
          <ClientMarquee />
          <TravelMarketingSection />
          <PortfolioGrid onSelectProject={setSelectedProject} />
          <SocialMediaStrategySection />
          <EditorialMockupSection />
          <TrainerShowcase />
          <IntroSection />
          <AboutTimeline />
        </main>
        <FooterContact />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
