import React, { useState, useEffect } from 'react';
import { Button } from './Button';

interface NavBarProps {
  onNavigate?: (path: string) => void;
  currentPath?: string;
}

export const NavBar: React.FC<NavBarProps> = ({ onNavigate, currentPath = '/' }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (targetId?: string) => {
    // Check if we are currently on the home page
    const isHome = currentPath === '/';

    if (!isHome && onNavigate) {
      // If not on home, navigate to home first
      onNavigate('/');
      
      // Wait for the Home components to mount/render before scrolling
      setTimeout(() => {
        if (targetId) {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 300); // Increased delay to 300ms to ensure DOM is ready
    } else {
      // Already on home, just scroll immediately
      if (targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePreOrder = () => {
    window.open('https://www.kickstarter.com/projects/ibtaura/713138361?ref=cfv3qm&token=eaf4deb7', '_blank');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-[#161617]/80 backdrop-blur-xl border-b border-white/5 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          onClick={() => handleNavigation()}
          className="text-sm font-semibold tracking-wide text-white cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
        >
          Aura Clarus
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6">
             <span 
               className="text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer tracking-wide" 
               onClick={() => handleNavigation('overview')}
             >
               Overview
             </span>
             <span 
               className="text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer tracking-wide" 
               onClick={() => handleNavigation('health')}
             >
               Health
             </span>
             <span 
               className="text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer tracking-wide" 
               onClick={() => handleNavigation('privacy')}
             >
               Privacy
             </span>
             <span 
               className="text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer tracking-wide" 
               onClick={() => handleNavigation('design')}
             >
               Design
             </span>
             <span 
               className="text-[11px] font-medium text-neutral-300 hover:text-white transition-colors cursor-pointer tracking-wide" 
               onClick={() => handleNavigation('tech-specs')}
             >
               Tech Specs
             </span>
          </div>
          <Button 
            variant="primary" 
            size="sm" 
            className="h-7 px-4 text-[11px] font-medium"
            onClick={handlePreOrder}
          >
            Pre-Order
          </Button>
        </div>
      </div>
    </nav>
  );
};