import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-black text-white pt-20 pb-12 border-t border-white/10 text-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold tracking-wide mb-2 text-white">IBT AURA</h3>
            <p className="text-neutral-500 font-medium">Precision for Professionals.</p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              <li><a href="/about/" onClick={(e) => handleNav(e, '/about/')} className="text-neutral-400 hover:text-white transition-colors">About</a></li>
              <li><a href="/careers/" onClick={(e) => handleNav(e, '/careers/')} className="text-neutral-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="/press/" onClick={(e) => handleNav(e, '/press/')} className="text-neutral-400 hover:text-white transition-colors">Press</a></li>
              <li><a href="/contact/" onClick={(e) => handleNav(e, '/contact/')} className="text-neutral-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-white mb-6">Legal</h4>
            <ul className="space-y-3">
              <li><a href="/privacy-policy/" onClick={(e) => handleNav(e, '/privacy-policy/')} className="text-neutral-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms/" onClick={(e) => handleNav(e, '/terms/')} className="text-neutral-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="/warranty/" onClick={(e) => handleNav(e, '/warranty/')} className="text-neutral-400 hover:text-white transition-colors">Warranty</a></li>
              <li><a href="/return-refund/" onClick={(e) => handleNav(e, '/return-refund/')} className="text-neutral-400 hover:text-white transition-colors">Return & Refund</a></li>
              <li><a href="/cookie-policy/" onClick={(e) => handleNav(e, '/cookie-policy/')} className="text-neutral-400 hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="/data-processing-agreement/" onClick={(e) => handleNav(e, '/data-processing-agreement/')} className="text-neutral-400 hover:text-white transition-colors">Data Processing Agreement</a></li>
              <li><a href="/security-practices/" onClick={(e) => handleNav(e, '/security-practices/')} className="text-neutral-400 hover:text-white transition-colors">Security Practices</a></li>
              <li><a href="/compliance/" onClick={(e) => handleNav(e, '/compliance/')} className="text-neutral-400 hover:text-white transition-colors">Compliance & Certifications</a></li>
              <li><a href="/disclaimer/" onClick={(e) => handleNav(e, '/disclaimer/')} className="text-neutral-400 hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 text-xs">
          <p>&copy; {currentYear} IBT AURA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};