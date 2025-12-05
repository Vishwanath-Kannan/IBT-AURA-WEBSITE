import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Activity, MessageCircle, ShoppingBag, Heart, Gamepad2, Moon, Zap, Clock, Map } from 'lucide-react';
import { Button } from './ui/Button';

// --- VISUAL SUB-COMPONENTS ---

const BatteryParticles = () => {
  // Generate random particles for the battery flow
  const particles = Array.from({ length: 10 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white/40 rounded-full"
          initial={{ x: -20, opacity: 0 }}
          animate={{
            x: '1000%', // Move way across
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 2, // Random duration 2-4s
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear",
          }}
          style={{
            top: `${Math.random() * 100}%`,
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
          }}
        />
      ))}
    </div>
  );
};

// 1. Timeline Visual - Continuous Feed
const TimelineVisual = () => (
  <div className="relative w-full h-48 mt-auto flex flex-col justify-end gap-3 overflow-hidden mask-image-gradient">
    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-blue-500/20" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
    
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        initial={{ x: -10, opacity: 0, y: 30 }}
        animate={{ 
          x: 0, 
          opacity: [0, 1, 1, 0],
          y: [30, 0, 0, -50] 
        }}
        transition={{ 
          duration: 5,
          repeat: Infinity,
          delay: i * 1.6, // Even spacing
          ease: "easeInOut",
          times: [0, 0.1, 0.8, 1]
        }}
        className="ml-8 relative p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm"
      >
        <div className="absolute -left-[22px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
        <div className="h-2 w-24 bg-blue-400/30 rounded mb-2" />
        <div className="h-2 w-16 bg-blue-400/20 rounded" />
      </motion.div>
    ))}
  </div>
);

// 2. Stress Map Visual - Coherent Wave Pattern (Not Random)
const StressVisual = () => (
  <div className="relative w-full h-48 mt-auto grid grid-cols-6 grid-rows-5 gap-1.5 p-2 content-end">
    {Array.from({ length: 30 }).map((_, i) => {
      // Calculate position for wave delay
      const row = Math.floor(i / 6);
      const col = i % 6;
      const waveDelay = (col + row) * 0.15;

      return (
        <motion.div
          key={i}
          initial={{ opacity: 0.2, backgroundColor: "rgba(168, 85, 247, 0.1)" }}
          animate={{
            opacity: [0.2, 0.7, 0.2],
            backgroundColor: ["rgba(168, 85, 247, 0.1)", "rgba(192, 132, 252, 0.4)", "rgba(168, 85, 247, 0.1)"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: waveDelay,
            ease: "easeInOut"
          }}
          className="aspect-square rounded-[4px] border border-purple-500/10"
        />
      );
    })}
  </div>
);

// 3. Recovery Visual - Radial Gradient with correct ViewBox to prevent cutting
const RecoveryVisual = () => (
  <div className="relative w-full h-48 mt-auto flex items-center justify-center pb-4">
    <div className="relative w-40 h-40">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="recoveryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* Background Track */}
        <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
        {/* Active Progress */}
        <motion.circle
          cx="50" cy="50" r="42"
          stroke="url(#recoveryGradient)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 0.85 }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <Activity className="text-green-400 w-8 h-8 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)] mb-1" />
          <span className="text-3xl font-bold text-white tracking-tight">98%</span>
        </motion.div>
      </div>
    </div>
  </div>
);

// 4. Sleep Visual - Waveform with ViewBox
const SleepVisual = () => (
  <div className="relative w-full h-48 mt-auto flex items-end justify-center pb-8 px-2">
    <svg className="w-full h-full" viewBox="0 0 320 120" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M0,80 Q40,110 80,60 T160,50 T240,90 T320,40"
        fill="none"
        stroke="#818cf8"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M0,80 Q40,110 80,60 T160,50 T240,90 T320,40 V120 H0 Z"
        fill="url(#sleepGradient)"
        stroke="none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      />
    </svg>
  </div>
);


export const Experience: React.FC = () => {
  const sectionRef = useRef(null);
  // Using 'amount: 0.3' ensures the section is properly entered before triggering
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  
  // State to control when animations start
  const [shouldRender, setShouldRender] = useState(false);
  const [isClean, setIsClean] = useState(false);

  useEffect(() => {
    if (isInView) {
      // 1. Trigger Entrance Animation
      setShouldRender(true);

      // 2. Wait for entrance to finish + pause (1.2s + 1.3s = 2.5s), then clean up
      const timer = setTimeout(() => {
        setIsClean(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const handlePreOrder = () => {
    window.open('https://www.kickstarter.com/projects/ibtaura/713138361?ref=cfv3qm&token=eaf4deb7', '_blank');
  };

  // Notifications Data
  const notifications = [
    { id: 1, app: 'Recovery', title: 'Recovery Score: 98%', time: 'Now', important: true, color: 'text-green-400', icon: Activity },
    { id: 2, app: 'Social', title: 'New comment on post', time: '2m ago', important: false, color: 'text-blue-400', icon: MessageCircle },
    { id: 3, app: 'Shop', title: 'Flash Sale: 50% Off', time: '15m ago', important: false, color: 'text-orange-400', icon: ShoppingBag },
    { id: 4, app: 'Health', title: 'HRV Trending Up', time: '1h ago', important: true, color: 'text-red-400', icon: Heart },
    { id: 5, app: 'Game', title: 'Energy refilled!', time: '2h ago', important: false, color: 'text-purple-400', icon: Gamepad2 },
  ];

  // If not supposed to render yet, return empty array to prevent premature rendering.
  // This ensures 'initial' animations fire only when 'shouldRender' becomes true on scroll.
  const visibleNotifs = shouldRender 
    ? (isClean ? notifications.filter(n => n.important) : notifications)
    : [];

  return (
    <div className="bg-black text-white overflow-hidden">
      
      {/* SECTION 9: NOTIFICATION EXPERIENCE */}
      <section ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center relative bg-gradient-to-b from-black to-[#080808]">
         
         {/* Notification Stage */}
         <div className="w-full relative h-[700px] flex items-center justify-center -mt-64 overflow-visible">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative w-[450px] flex flex-col items-center pt-20">
               <AnimatePresence mode='popLayout'>
                 {visibleNotifs.map((notification, index) => (
                   <motion.div
                     layout
                     key={notification.id}
                     initial={{ opacity: 0, y: 50, scale: 0.9 }}
                     animate={{ 
                       opacity: 1, 
                       y: index * 10, 
                       scale: 1 - index * 0.05, 
                       zIndex: 50 - index 
                     }}
                     exit={{ 
                       x: 400, 
                       opacity: 0, 
                       scale: 0.9,
                       rotate: 5,
                       transition: { duration: 1.2, ease: [0.32, 0.72, 0, 1] }
                     }}
                     transition={{ 
                       duration: 1.2, 
                       ease: "easeInOut" 
                     }}
                     className={`absolute top-0 w-full p-5 rounded-3xl border backdrop-blur-md shadow-2xl flex items-center gap-4 ${
                       notification.important 
                         ? 'bg-neutral-900/80 border-white/10 shadow-[0_0_30px_rgba(41,151,255,0.1)]' 
                         : 'bg-neutral-900/40 border-white/5 grayscale opacity-80'
                     }`}
                   >
                      <div className={`p-3 rounded-full bg-white/5 ${notification.color}`}>
                        <notification.icon size={24} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">{notification.app}</span>
                          <span className="text-xs text-neutral-600">{notification.time}</span>
                        </div>
                        <h4 className={`text-lg font-medium truncate ${notification.important ? 'text-white' : 'text-neutral-400'}`}>
                          {notification.title}
                        </h4>
                      </div>
                   </motion.div>
                 ))}
               </AnimatePresence>
            </div>
         </div>

         {/* Text Section - Adjusted to match requested layout */}
         <div className="absolute bottom-24 w-full flex flex-col items-center text-center px-4 z-20">
           <h2 className="text-3xl md:text-4xl font-semibold mb-8 leading-tight whitespace-nowrap">
             <span className="text-white">Notifications that support—</span>
             <span className="text-white">not distract.</span>
           </h2>
           <div className="flex flex-nowrap gap-3 overflow-x-auto max-w-full px-4 no-scrollbar justify-center">
             {['Gentle nudges', 'Micro-actions', 'Critical alerts only', 'Smart Throttling'].map((tag, i) => (
                <span key={i} className="whitespace-nowrap px-4 py-1.5 rounded-full border border-white/10 text-xs text-aura-subtext hover:border-white/30 transition-colors bg-white/5 backdrop-blur-sm">
                  {tag}
                </span>
             ))}
           </div>
           
           <div className="mt-8">
             <Button variant="primary" size="md" onClick={handlePreOrder}>Pre-Order</Button>
           </div>
         </div>
      </section>

      {/* SECTION 10: DESIGN + COMFORT */}
      <section id="design" className="min-h-screen flex items-center justify-center relative bg-black overflow-hidden">
         {/* Background Video */}
         <div className="absolute inset-0 w-full h-full">
            <video 
              autoPlay 
              muted 
              playsInline
              className="w-full h-full object-cover object-center scale-125"
            >
              <source src="https://github.com/Vishwanath-Kannan/video01/raw/refs/heads/main/Screen%20Recording%202025-12-06%20at%2012.00.17%20AM.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
         </div>

         <div className="absolute bottom-24 left-6 md:left-24 z-10">
            <h2 className="text-5xl md:text-6xl font-semibold mb-4 text-white">Minimal. Discreet.</h2>
            <p className="text-2xl text-aura-subtext">Crafted to disappear on your wrist.</p>
         </div>
      </section>

      {/* SECTION 11: POWER MANAGEMENT - INTERACTIVE BATTERY */}
      <section className="py-40 flex flex-col items-center justify-center bg-[#050505] border-t border-white/5 relative z-10">
        <div className="w-full max-w-2xl px-6 mb-12">
           <motion.div 
             whileHover={{ scale: 1.02 }}
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="relative w-full h-40 bg-[#0a0a0a] rounded-[48px] border border-neutral-800 p-2 flex items-center justify-start overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] group"
           >
              {/* Liquid Energy Background */}
              <motion.div 
                initial={{ width: "10%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="h-full rounded-[40px] relative overflow-hidden"
              >
                {/* Flowing Gradient Layers */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-400 opacity-90" />
                <motion.div 
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-[200%]"
                />
                
                {/* Floating Particles */}
                <BatteryParticles />
                
                {/* Texture Overlay */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
              </motion.div>
              
              {/* Text Label */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                 <h3 className="text-6xl md:text-8xl font-bold text-white mix-blend-overlay opacity-90 tracking-tighter group-hover:scale-105 transition-transform duration-500">
                   7 DAYS
                 </h3>
              </div>
              
              {/* Lightning Icon indicating Charge */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 text-white/20 group-hover:text-white/80 transition-colors duration-500">
                <Zap size={40} className="fill-current" />
              </div>
           </motion.div>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold text-center mb-4">Power for days.</h2>
        <p className="text-xl text-aura-subtext">Optimised for 24/7 wear. Smart sampling engine.</p>
      </section>

      {/* SECTION 12: AURA OS - INTERACTIVE CARDS */}
      <section className="py-32 bg-black overflow-hidden border-t border-white/5 relative z-10">
        <div className="px-6 md:px-24 mb-16 max-w-4xl">
           <h2 className="text-5xl md:text-6xl font-semibold mb-4 text-white">Designed for clarity.</h2>
           <p className="text-2xl md:text-3xl text-aura-subtext">Built for action. Aura OS.</p>
        </div>
        
        {/* Horizontal Scroll Area */}
        <div className="flex gap-8 px-6 md:px-24 overflow-x-auto pt-24 pb-24 snap-x hide-scrollbar">
           
           {/* Card 1: Timeline */}
           <motion.div 
             whileHover={{ y: -15, scale: 1.02 }} 
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="flex-shrink-0 w-[320px] h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-8 flex flex-col justify-between snap-center relative overflow-hidden group shadow-2xl"
           >
              <div className="relative z-10">
                <div className="w-full flex justify-between items-center mb-8">
                   <Clock className="text-blue-400" size={28} />
                   <div className="w-10 h-10 rounded-full bg-blue-500/10 backdrop-blur border border-blue-500/20" />
                </div>
                <h3 className="text-3xl font-medium text-white mb-2 group-hover:text-blue-200 transition-colors">Timeline</h3>
              </div>
              <TimelineVisual />
           </motion.div>

           {/* Card 2: Stress Map */}
           <motion.div 
             whileHover={{ y: -15, scale: 1.02 }} 
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="flex-shrink-0 w-[320px] h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-8 flex flex-col justify-between snap-center relative overflow-hidden group shadow-2xl"
           >
              <div className="relative z-10">
                <div className="w-full flex justify-between items-center mb-8">
                   <Map className="text-purple-400" size={28} />
                   <div className="w-10 h-10 rounded-full bg-purple-500/10 backdrop-blur border border-purple-500/20" />
                </div>
                <h3 className="text-3xl font-medium text-white mb-2 group-hover:text-purple-200 transition-colors">Stress Map</h3>
              </div>
              <StressVisual />
           </motion.div>

           {/* Card 3: Recovery */}
           <motion.div 
             whileHover={{ y: -15, scale: 1.02 }} 
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="flex-shrink-0 w-[320px] h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-8 flex flex-col justify-between snap-center relative overflow-hidden group shadow-2xl"
           >
              <div className="relative z-10">
                <div className="w-full flex justify-between items-center mb-8">
                   <Activity className="text-green-400" size={28} />
                   <div className="w-10 h-10 rounded-full bg-green-500/10 backdrop-blur border border-green-500/20" />
                </div>
                <h3 className="text-3xl font-medium text-white mb-2 group-hover:text-green-200 transition-colors">Recovery</h3>
              </div>
              <RecoveryVisual />
           </motion.div>

           {/* Card 4: Sleep */}
           <motion.div 
             whileHover={{ y: -15, scale: 1.02 }} 
             transition={{ duration: 0.5, ease: "easeOut" }}
             className="flex-shrink-0 w-[320px] h-[520px] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-8 flex flex-col justify-between snap-center relative overflow-hidden group shadow-2xl"
           >
              <div className="relative z-10">
                <div className="w-full flex justify-between items-center mb-8">
                   <Moon className="text-indigo-400" size={28} />
                   <div className="w-10 h-10 rounded-full bg-indigo-500/10 backdrop-blur border border-indigo-500/20" />
                </div>
                <h3 className="text-3xl font-medium text-white mb-2 group-hover:text-indigo-200 transition-colors">Sleep</h3>
              </div>
              <SleepVisual />
           </motion.div>

        </div>
      </section>

    </div>
  );
};