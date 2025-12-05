import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Force video playback to ensure autoplay works reliably across browsers
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(error => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, []);

  const handlePreOrder = () => {
    window.open('https://www.kickstarter.com/projects/ibtaura/713138361?ref=cfv3qm&token=eaf4deb7', '_blank');
  };

  const handleWatchOverview = () => {
    const element = document.getElementById('hardware-start');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="overview" className="relative h-screen w-full flex flex-col items-center justify-end bg-black overflow-hidden pb-16">
      
      {/* Video Container - Maximized Background */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="w-full h-full"
        >
          <video 
            ref={videoRef}
            autoPlay 
            muted 
            playsInline 
            className="w-full h-full object-cover scale-110 transform"
          >
            <source src="https://github.com/Vishwanath-Kannan/video01/raw/refs/heads/main/0001-0320.mp4" type="video/mp4" />
          </video>
        </motion.div>
      </div>

      {/* Content - Overlay at bottom */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-4xl px-6 mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-5xl md:text-7xl font-medium tracking-tight text-white mb-2 leading-tight drop-shadow-2xl"
        >
          Aura Clarus
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1 }}
          className="text-xl md:text-2xl font-light text-neutral-300 mb-8 tracking-wide drop-shadow-lg"
        >
          Precision. Health. Clarity.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <Button 
              variant="primary" 
              size="md" 
              className="min-w-[140px] shadow-[0_0_20px_rgba(41,151,255,0.3)]"
              onClick={handlePreOrder}
            >
              Pre-Order
            </Button>
            <Button 
              variant="glass" 
              size="md" 
              className="min-w-[140px] group border-white/10 hover:bg-white/10 backdrop-blur-xl"
              onClick={handleWatchOverview}
            >
              Watch Overview <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/>
            </Button>
          </div>
          
          <p className="text-sm text-neutral-300 font-medium tracking-wide mt-4 opacity-90 drop-shadow-md">
            Your watch. Now smarter.
          </p>
        </motion.div>
      </div>
    </section>
  );
};