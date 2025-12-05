import React from 'react';
import { Button } from './ui/Button';
import { UseCase } from '../types';
import { Cpu, Activity, Droplets, Shield, Zap, Bluetooth } from 'lucide-react';
import { motion } from 'framer-motion';

interface Spec {
  icon: React.ElementType;
  label: string;
  value: string;
  detail: string;
}

export const EndContent: React.FC = () => {
  const useCases: UseCase[] = [
    { 
      role: "Surgeon", 
      tagline: "Precision under pressure.", 
      imgUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000&auto=format&fit=crop" 
    },
    { 
      role: "CEO", 
      tagline: "Decision making clarity.", 
      imgUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2000&auto=format&fit=crop" 
    },
    { 
      role: "Nurse", 
      tagline: "Care without burnout.", 
      imgUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=2000&auto=format&fit=crop" 
    },
    { 
      role: "Athlete", 
      tagline: "Recovery is performance.", 
      imgUrl: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=2000&auto=format&fit=crop" 
    },
  ];

  const specs: Spec[] = [
    { 
      icon: Cpu, 
      label: "Processor", 
      value: "Apollo3 Blue", 
      detail: "Neural Engine"
    },
    { 
      icon: Shield, 
      label: "Material", 
      value: "Titanium", 
      detail: "Grade 5"
    },
    { 
      icon: Activity, 
      label: "Sensors", 
      value: "Bio-Array 2.0", 
      detail: "ECG + PPG"
    },
    { 
      icon: Zap, 
      label: "Power", 
      value: "7 Days", 
      detail: "Smart Sampling"
    },
    { 
      icon: Bluetooth, 
      label: "Connectivity", 
      value: "BLE 5.0", 
      detail: "Encrypted Sync"
    },
    { 
      icon: Droplets, 
      label: "Protection", 
      value: "5 ATM", 
      detail: "ISO 22810:2010"
    },
  ];

  const handlePreOrder = () => {
    window.open('https://www.kickstarter.com/projects/ibtaura/713138361?ref=cfv3qm&token=eaf4deb7', '_blank');
  };

  return (
    <div className="bg-black text-white">
      
      {/* SECTION 13: USE CASE REELS */}
      <section className="py-32 bg-[#020202]">
        <div className="text-center mb-20 px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-semibold mb-4 tracking-tight"
          >
            For people who need reliability.
          </motion.h2>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-semibold text-neutral-500 tracking-tight"
          >
            Every second.
          </motion.h2>
        </div>
        
        {/* Optimized Grid - Noir Aesthetic with Interaction */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 w-full h-auto lg:h-[85vh]">
           {useCases.map((useCase, idx) => (
             <motion.div 
               key={idx} 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: idx * 0.1 }}
               className="relative h-[60vh] lg:h-full bg-neutral-900 overflow-hidden group border-r border-white/5 last:border-r-0 cursor-default"
             >
               {/* Image - Starts Grayscale/Dark, Lights up on Hover */}
               <div className="absolute inset-0 overflow-hidden">
                 <img 
                   src={useCase.imgUrl} 
                   alt={useCase.role} 
                   className="w-full h-full object-cover transition-all duration-700 ease-out 
                              grayscale brightness-75 contrast-125 scale-100
                              group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110" 
                 />
               </div>
               
               {/* Dark Gradient Overlay - Always present but adjusts */}
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-700" />
               
               {/* Text Content */}
               <div className="absolute bottom-12 left-8 right-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                 <h3 className="text-3xl font-bold mb-2 text-white tracking-tight">{useCase.role}</h3>
                 <div className="h-0.5 w-12 bg-white/30 mb-3 group-hover:w-full transition-all duration-700 ease-out" />
                 <p className="text-neutral-300 text-sm font-medium tracking-wide opacity-80 group-hover:opacity-100 transition-opacity delay-100">
                   {useCase.tagline}
                 </p>
               </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* SECTION 14: FULL TECH SPECS - MINIMAL LIST (Reverted) */}
      <section id="tech-specs" className="py-32 bg-[#050505] border-t border-white/5 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24">
             <h2 className="text-5xl md:text-6xl font-semibold mb-6 text-white tracking-tight">Technical Specifications</h2>
             <p className="text-xl text-neutral-400 font-light max-w-2xl">
               Built with aerospace-grade materials and industry-leading sensors.
             </p>
          </div>

          {/* Minimal Spec List Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-0">
            {specs.map((spec, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between py-6 border-b border-white/10 group hover:border-white/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                   <spec.icon size={20} className="text-neutral-500 group-hover:text-white transition-colors" />
                   <span className="text-lg text-neutral-400 group-hover:text-neutral-200 transition-colors font-medium">
                     {spec.label}
                   </span>
                </div>
                <div className="text-right">
                   <span className="block text-xl font-semibold text-white tracking-tight">{spec.value}</span>
                   <span className="block text-xs text-neutral-600 font-mono mt-1">{spec.detail}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
             <Button variant="link" size="sm" className="text-aura-blue hover:text-white transition-colors text-sm">
               View Full Datasheet &rarr;
             </Button>
          </div>
        </div>
      </section>

      {/* SECTION 15: PRICING + CTA */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-6 bg-black relative overflow-hidden">
         {/* Background Glow */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

         <div className="relative z-10 scale-90 md:scale-100">
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4 text-white">
              Aura Clarus
            </h1>
            <p className="text-2xl md:text-3xl text-aura-subtext mb-12 font-light">
              Premium hybrid wearable.
            </p>
            
            <div className="flex flex-col gap-8 items-center">
                <span className="text-5xl font-light text-white">$299</span>
                
                <div className="flex flex-col md:flex-row gap-6">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="px-12 py-4 text-lg rounded-full shadow-[0_0_30px_rgba(41,151,255,0.4)] hover:shadow-[0_0_50px_rgba(41,151,255,0.6)]"
                    onClick={handlePreOrder}
                  >
                    Pre-Order Now
                  </Button>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-neutral-500 mt-8">
                  <span>Ships Late 2025</span>
                  <span className="w-1 h-1 bg-neutral-700 rounded-full"/>
                  <span>Financing available</span>
                </div>
            </div>
         </div>
      </section>
    </div>
  );
};