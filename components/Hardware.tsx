import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

export const Hardware: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // --- Scroll Animations for Exploded View ---
  // Controls the vertical separation of layers
  const layerGap = useTransform(scrollYProgress, [0.3, 0.6], [0, 180]); 
  // Controls the overall opacity/visibility of the 3D scene
  const sceneOpacity = useTransform(scrollYProgress, [0.2, 0.35, 0.65, 0.8], [0, 1, 1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0.3, 0.6], [0.8, 1]);

  // --- Mouse Interaction for 3D Tilt ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring physics for the tilt effect
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [20, -20]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-20, 20]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    x.set((mouseX / width) - 0.5);
    y.set((mouseY / height) - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div id="hardware-start" ref={containerRef} className="relative bg-black text-white overflow-hidden">
      
      {/* SECTION 2: PRODUCT HIGHLIGHT REVEAL */}
      <section className="min-h-screen py-24 flex items-center justify-center bg-neutral-900">
         <motion.div 
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1 }}
           className="relative w-full max-w-[90%] h-[85vh] rounded-[40px] overflow-hidden"
         >
            {/* Background Image */}
            <img 
              src="https://github.com/Vishwanath-Kannan/video01/blob/main/Screenshot%202025-12-05%20at%2011.11.00%20PM.jpg?raw=true" 
              className="absolute inset-0 w-full h-full object-cover"
              alt="Engineering Detail"
            />
            
            {/* Gradient Overlay for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent pointer-events-none" />

            {/* Top Text Content */}
            <div className="absolute top-16 left-0 right-0 z-10 flex flex-col items-center text-center px-6">
               <h2 className="text-4xl md:text-6xl font-semibold text-white mb-6 drop-shadow-lg tracking-tight">
                 Engineered for professionals.
               </h2>
               <p className="text-lg md:text-xl text-neutral-200 font-light max-w-4xl leading-relaxed drop-shadow-md">
                 Every curve, every sensor, every millimeter is calculated for comfort and precision.
               </p>
            </div>
         </motion.div>
      </section>

      {/* SECTION 3: SENSOR ENGINE - INTERACTIVE 3D */}
      <section className="min-h-[160vh] relative bg-black flex flex-col items-center justify-start overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black opacity-80" />
        
        {/* Sticky Container */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center z-10 perspective-[1200px]">
          
          {/* Interactive 3D Stack */}
          <motion.div 
            style={{ 
              opacity: sceneOpacity, 
              scale: sceneScale, 
              rotateX, 
              rotateY, 
              transformStyle: "preserve-3d" 
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px] cursor-grab active:cursor-grabbing"
          >
             {/* --- LAYER 1: BATTERY (BOTTOM) --- */}
             <motion.div 
               style={{ 
                 z: -100, 
                 y: useTransform(layerGap, (val) => val), // Moves DOWN
                 rotateX: 60, 
                 rotateZ: -45,
               }}
               className="absolute inset-0 rounded-[3.5rem] bg-gradient-to-br from-neutral-800 to-neutral-950 border border-neutral-700 shadow-2xl flex items-center justify-center group"
             >
                {/* Texture */}
                <div className="absolute inset-4 border border-dashed border-white/5 rounded-[2.5rem]" />
                <div className="absolute inset-0 bg-neutral-900/50 rounded-[3.5rem]" />
                <span className="relative z-10 font-mono text-[10px] text-neutral-500 tracking-[0.2em] group-hover:text-white transition-colors duration-500">
                  ML2020 POWER CELL
                </span>
             </motion.div>
             
             {/* --- LAYER 2: LOGIC BOARD (MIDDLE) --- */}
             <motion.div 
               style={{ 
                 z: 0,
                 y: 0, // Stays Center
                 rotateX: 60,
                 rotateZ: -45,
               }}
               className="absolute inset-6 rounded-[3rem] bg-neutral-900/90 border border-aura-blue/20 backdrop-blur-md shadow-[0_0_50px_rgba(41,151,255,0.1)] flex items-center justify-center overflow-hidden hover:border-aura-blue/40 transition-colors duration-300"
             >
                {/* Circuit Details */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]" />
                
                {/* Processor Chip */}
                <div className="relative w-20 h-20 bg-[#111] rounded-xl border border-neutral-600 flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform">
                   <div className="absolute inset-0 bg-gradient-to-tr from-aura-blue/10 to-transparent rounded-xl" />
                   <div className="w-3 h-3 bg-aura-blue rounded-full shadow-[0_0_15px_#2997FF] animate-pulse" />
                   <div className="absolute bottom-1.5 left-2 text-[6px] text-neutral-500 font-mono">AURA-SILICON</div>
                </div>

                {/* Simulated Traces */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
                <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent" />
             </motion.div>

             {/* --- LAYER 3: SENSORS (TOP) --- */}
             <motion.div 
               style={{ 
                 z: 100,
                 y: useTransform(layerGap, (val) => -val), // Moves UP
                 rotateX: 60, 
                 rotateZ: -45,
               }}
               className="absolute inset-10 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden hover:border-white/40 transition-colors duration-300"
             >
                {/* Glass Glint */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-40 pointer-events-none" />
                
                {/* Sensor Cluster */}
                <div className="grid grid-cols-2 gap-4 p-6 bg-black/40 rounded-full border border-white/5 backdrop-blur-sm relative z-10">
                   <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e]" />
                   <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_15px_#ef4444]" />
                   <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: 1, repeat: Infinity }} className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_#22c55e]" />
                   <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, delay: 1.5, repeat: Infinity }} className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_15px_#ef4444]" />
                </div>
             </motion.div>
          </motion.div>

          {/* DYNAMIC LABELS (Fade in on Explode) */}
          <div className="absolute w-full max-w-4xl px-8 pointer-events-none">
             {/* Top Label */}
             <motion.div 
               style={{ opacity: useTransform(scrollYProgress, [0.35, 0.45], [0, 1]), y: useTransform(scrollYProgress, [0.3, 0.5], [20, -100]) }}
               className="absolute right-8 md:right-32 top-1/2 text-right"
             >
               <h4 className="text-white font-bold text-lg drop-shadow-md">Bio-Optical Array</h4>
               <p className="text-xs text-neutral-400 font-mono">Medical Grade Sensitivity</p>
               <div className="w-16 h-[1px] bg-white/30 ml-auto mt-2" />
             </motion.div>

             {/* Middle Label */}
             <motion.div 
               style={{ opacity: useTransform(scrollYProgress, [0.4, 0.5], [0, 1]) }}
               className="absolute left-8 md:left-32 top-1/2 text-left"
             >
               <h4 className="text-aura-blue font-bold text-lg drop-shadow-[0_0_10px_rgba(41,151,255,0.5)]">Apollo3 Neural Engine</h4>
               <p className="text-xs text-neutral-400 font-mono">Local Processing Unit</p>
               <div className="w-16 h-[1px] bg-aura-blue/50 mr-auto mt-2" />
             </motion.div>

             {/* Bottom Label */}
             <motion.div 
               style={{ opacity: useTransform(scrollYProgress, [0.35, 0.45], [0, 1]), y: useTransform(scrollYProgress, [0.3, 0.5], [-20, 100]) }}
               className="absolute right-8 md:right-32 top-1/2 text-right mt-16"
             >
               <h4 className="text-neutral-300 font-bold text-lg">ML2020 Power</h4>
               <p className="text-xs text-neutral-500 font-mono">7-Day Efficiency</p>
               <div className="w-16 h-[1px] bg-white/20 ml-auto mt-2" />
             </motion.div>
          </div>

          {/* Text Content */}
          <motion.div 
             style={{ 
               opacity: useTransform(scrollYProgress, [0.45, 0.6], [0, 1]),
               y: useTransform(scrollYProgress, [0.45, 0.6], [30, 0])
             }}
             className="absolute bottom-16 left-6 md:left-24 max-w-lg z-20"
          >
            <h2 className="text-sm font-semibold text-aura-blue mb-2 uppercase tracking-widest">Inside Aura Engine 1.0</h2>
            <h3 className="text-4xl md:text-5xl font-semibold mb-6">Medical precision<br/>in a wearable.</h3>
          </motion.div>
        </div>
      </section>
    </div>
  );
};