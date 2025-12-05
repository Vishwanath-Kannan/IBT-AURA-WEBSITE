import React from 'react';
import { motion } from 'framer-motion';

export const Features: React.FC = () => {
  return (
    <div id="health" className="bg-black text-white">
      
      {/* SECTION 4: ECG FEATURE */}
      <section className="min-h-screen flex flex-col items-center justify-start relative border-t border-white/5 bg-[#050505] overflow-hidden pt-24">
        
        {/* ECG Animation Container - Brought UP */}
        <div className="w-full max-w-[1400px] h-[30vh] flex items-center justify-center opacity-60">
           <svg className="w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
             <defs>
               <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                 <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                 <stop offset="10%" stopColor="#ef4444" stopOpacity="1" />
                 <stop offset="90%" stopColor="#ef4444" stopOpacity="1" />
                 <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
               </linearGradient>
             </defs>
             <motion.path
               d="M0,100 L100,100 L120,60 L140,140 L160,100 L300,100 L320,50 L340,150 L360,100 L500,100 L520,40 L540,160 L560,100 L700,100 L720,60 L740,140 L760,100 L900,100 L920,50 L940,150 L960,100 L1200,100"
               fill="none"
               stroke="url(#ecgGradient)"
               strokeWidth="3"
               strokeLinecap="round"
               strokeLinejoin="round"
               initial={{ pathLength: 0, opacity: 0 }}
               whileInView={{ pathLength: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 3, ease: "easeInOut" }}
             />
           </svg>
        </div>

        {/* Text - Brought DOWN */}
        <div className="z-10 text-center px-6 max-w-3xl mt-12 md:mt-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-semibold tracking-tight mb-4"
          >
            Clinical-grade ECG.
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-semibold tracking-tight text-neutral-600 mb-12"
          >
            Anytime. Anywhere.
          </motion.h3>
        </div>
        
        {/* Bottom Left Description with Red Line */}
        <div className="absolute bottom-12 left-6 md:left-24 max-w-sm">
           <p className="text-lg text-aura-subtext font-medium border-l-[3px] border-red-500 pl-4">
             Record 30-second lead-I ECGs with medical-grade accuracy to detect AFib.
           </p>
        </div>
      </section>

      {/* SECTION 5: CONTINUOUS HR & HRV */}
      <section className="min-h-screen relative bg-black flex items-center justify-center overflow-hidden">
        {/* Particle Cloud */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
             <motion.div
                key={i}
                className="absolute w-2 h-2 bg-aura-blue rounded-full blur-[2px]"
                initial={{ 
                  x: Math.random() * 100 + "vw", 
                  y: Math.random() * 100 + "vh", 
                  opacity: 0 
                }}
                animate={{ 
                  y: [null, Math.random() * -50 - 50],
                  opacity: [0, 0.6, 0],
                  scale: [0.5, 1.5, 0.5]
                }}
                transition={{
                  duration: Math.random() * 5 + 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 5
                }}
             />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-7xl px-6 items-center">
           <div className="order-2 md:order-1">
             <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-radial from-aura-blue/20 to-transparent blur-2xl opacity-50" />
                <svg viewBox="0 0 100 100" className="w-full h-full rotate-[-90deg]">
                  <circle cx="50" cy="50" r="45" stroke="#1c1c1e" strokeWidth="8" fill="none" />
                  <motion.circle 
                    cx="50" cy="50" r="45" 
                    stroke="#2997FF" 
                    strokeWidth="8" 
                    fill="none" 
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 0.75 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-6xl font-bold text-white">64</span>
                  <span className="text-sm text-neutral-400 uppercase tracking-widest mt-2">BPM Resting</span>
                </div>
             </div>
           </div>
           
           <div className="order-1 md:order-2">
              <h2 className="text-5xl md:text-6xl font-semibold mb-6">Continuous<br/>HR + HRV.</h2>
              <p className="text-xl text-aura-subtext max-w-md mb-8">
                Optimised for 24/7 insights. Tracking every beat to calculate your daily recovery and readiness.
              </p>
           </div>
        </div>
      </section>

      {/* SECTION 6: CONTEXT-AWARE STRESS */}
      <section className="min-h-screen bg-[#080808] flex items-center justify-center relative overflow-hidden">
        
        {/* Morphing Blob Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-tr from-purple-900 via-blue-900 to-teal-900 rounded-full blur-[80px] opacity-40 mix-blend-screen"
            animate={{
              scale: [1, 1.3, 0.9, 1.2, 1],
              borderRadius: ["50%", "30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%", "50%"],
              rotate: [0, 90, 180, 270, 360]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="absolute bottom-24 left-6 md:left-24 max-w-xl z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-semibold mb-6"
          >
            Context-aware<br/>stress detection.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1.0, ease: "easeOut" }}
            className="text-xl text-aura-subtext leading-relaxed"
          >
            Understands your environment, not just your body. By fusing IMU movement data with HRV, Aura distinguishes between good stress (exercise) and bad stress.
          </motion.p>
        </div>
      </section>

    </div>
  );
};