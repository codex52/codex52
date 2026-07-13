import ParticleCanvas from './components/ParticleCanvas';
import WaveBackground from './components/WaveBackground';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import {
  AboutSection,
  AIStackSection,
  ProgrammingSection,
  ToolsSection,
  ProjectsSection,
} from './components/Sections';
import {
  StatsSection,
  StatusSection,
  QuoteSection,
} from './components/StatsSections';
import { ContactSection } from './components/ContactSection';

function App() {
  return (
    <div className="relative min-h-screen bg-black hex-grid">
      {/* Background layers */}
      <WaveBackground />
      <ParticleCanvas />
      <MouseGlow />

      {/* Scan line effect */}
      <div
        className="fixed top-0 left-0 right-0 z-0 pointer-events-none"
        style={{
          height: '2px',
          background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)',
          animation: 'scan-line 8s linear infinite',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="fixed pointer-events-none z-0"
        style={{
          top: '10%',
          right: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="fixed pointer-events-none z-0"
        style={{
          bottom: '10%',
          left: '-10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,255,65,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <AboutSection />
        <AIStackSection />
        <ProgrammingSection />
        <ToolsSection />
        <ProjectsSection />
        <StatsSection />
        <StatusSection />
        <QuoteSection />
        <ContactSection />
      </div>
    </div>
  );
}

export default App;
