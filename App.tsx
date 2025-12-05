import React, { useState, useEffect } from 'react';
import { NavBar } from './components/ui/NavBar';
import { Hero } from './components/Hero';
import { Hardware } from './components/Hardware';
import { Features } from './components/Features';
import { Intelligence } from './components/Intelligence';
import { Experience } from './components/Experience';
import { EndContent } from './components/EndContent';
import { Footer } from './components/ui/Footer';
import { CompanyView } from './components/CompanyView';
import { LegalView } from './components/LegalView';

const App: React.FC = () => {
  // Initialize state based on current URL to handle refreshes correctly
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Handle browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    // Update browser URL without reload
    window.history.pushState({}, '', path);
  };

  // Logic to determine which view to render
  const renderView = () => {
    // 1. Company Pages
    // Exact match check for strict routing as per Footer links
    const companyPages = ['/about/', '/careers/', '/press/', '/contact/'];
    if (companyPages.includes(currentPath)) {
      return <CompanyView page={currentPath} />;
    }

    // 2. Legal Pages
    const legalPages = [
      '/privacy-policy/', '/terms/', '/warranty/', '/return-refund/',
      '/cookie-policy/', '/data-processing-agreement/', '/security-practices/',
      '/compliance/', '/disclaimer/'
    ];
    if (legalPages.includes(currentPath)) {
      return <LegalView page={currentPath} />;
    }

    // 3. Default / Home Page (Overview)
    // This catches '/', '', '/index.html', or any 404/unknown path
    return (
      <main>
        <Hero />
        <Hardware />
        <Features />
        <Intelligence />
        <Experience />
        <EndContent />
      </main>
    );
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-sky-500/30 flex flex-col">
      <NavBar onNavigate={handleNavigate} currentPath={currentPath} />
      
      <div className="flex-grow">
        {renderView()}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;