import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Process from './components/Process.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Work from './components/Work.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// One page, seven sections, no state. The old version carried an admin panel,
// a contact form that posted to a 404, a scroll-progress bar and three
// scroll-animation components; none of them were doing anything for a recruiter.
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Process />
        <Experience />
        <Skills />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
