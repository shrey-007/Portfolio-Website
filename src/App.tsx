import { useState } from 'react';
import { BookReaderModal } from './components/BookReaderModal';
import { BookSection } from './components/BookSection';
import { ContactSection } from './components/ContactSection';
import { EducationSkillsSection } from './components/EducationSkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

export function App() {
  const [readerOpen, setReaderOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar onOpenReader={() => setReaderOpen(true)} />
      <main>
        <Hero onOpenReader={() => setReaderOpen(true)} />
        <ExperienceSection />
        <BookSection onOpenReader={() => setReaderOpen(true)} />
        <ProjectsSection />
        <EducationSkillsSection />
      </main>
      <ContactSection />
      <BookReaderModal isOpen={readerOpen} onClose={() => setReaderOpen(false)} />
    </div>
  );
}

export default App;
