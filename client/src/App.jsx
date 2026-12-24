import { useCallback, useEffect, useState } from 'react';
import ScrollProgress from './components/ScrollProgress.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Band from './components/Band.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import { profile } from './data/profile.js';
import { getSettings } from './services/api.js';
import { resumeLinks } from './utils/resume.js';

export default function App() {
  const [resumeId, setResumeId] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  // Load the résumé link chosen in the admin panel (falls back to the bundled PDF).
  useEffect(() => {
    getSettings().then((r) => r.ok && setResumeId(r.resume?.driveId || null));
  }, []);

  const resume = resumeLinks(resumeId);
  const closeAdmin = useCallback(() => setAdminOpen(false), []);

  return (
    <>
      <ScrollProgress />
      <Navbar profile={profile} resume={resume} onAdmin={() => setAdminOpen(true)} />
      {adminOpen && <AdminPanel resumeId={resumeId} onResumeChange={setResumeId} onClose={closeAdmin} />}
      <main>
        <Hero profile={profile} resume={resume} />
        <Band items={[...profile.roles, 'Client Communication', 'Lead Generation', 'Team Coordination']} />
        <About profile={profile} />
        <Experience profile={profile} />
        <Skills profile={profile} />
        <Projects profile={profile} />
        <Education profile={profile} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
