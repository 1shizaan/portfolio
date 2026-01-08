import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import IdeasCarousel from './components/IdeasCarousel';
import DebugAI from './components/DebugAI';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Background Particles */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <About />
      <Projects />
      <IdeasCarousel />
      <DebugAI />
      <Skills />
      <Timeline />
      <Achievements />
      <Contact />

      {/* Footer with Glass Effect */}
      <Footer />
    </main>
  );
}
