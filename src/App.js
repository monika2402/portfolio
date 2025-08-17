import Hero from './components/Hero';
import Header from './components/Header';
import About from './components/About';
import ExpertiseSection from './components/ExpertiseSection';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import LatestProjects from './components/LatestProjects';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import AllProjects from './components/AllProjects';
import TimelineView from './components/TimelineView';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Education />
      <Experience />
      <Skills />
      <LatestProjects />
      <AllProjects />
      <CertificatesSection />
      <TimelineView />
      <About />
      <ExpertiseSection />
      <ContactSection />
    </div>
  );
}

export default App