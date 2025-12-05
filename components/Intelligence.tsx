import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Activity, Building2, Fingerprint, Scan, Database, CheckCircle2 } from 'lucide-react';

// --- Sub-components for animations ---

const VaultRing = ({ delay, radius, reverse = false, duration = 10 }: { delay: number, radius: number, reverse?: boolean, duration?: number }) => (
  <motion.div
    initial={{ rotate: 0, opacity: 0 }}
    whileInView={{ rotate: reverse ? -360 : 360, opacity: 0.4 }}
    transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: delay }}
    className="absolute rounded-full border border-dashed border-neutral-600/50"
    style={{ width: radius, height: radius }}
  />
);

const BiometricScanner = () => {
  return (
    <div className="relative w-48 h-64 mx-auto overflow-hidden rounded-2xl border border-blue-500/30 bg-blue-900/5">
      {/* Fingerprint / Bio Graphic */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <Fingerprint size={120} className="text-blue-400" strokeWidth={1} />
      </div>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      {/* Scanning Beam */}
      <motion.div
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-1 bg-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.8)] z-10"
      />
      <motion.div
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-12 bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-blue-500/0 z-0"
      />
      
      {/* Data points */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[10px] font-mono text-blue-300">
        <span>BIO-ID: ACTIVE</span>
        <span>99.8% MATCH</span>
      </div>
    </div>
  );
};

const EncryptionStream = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const chars = '010101XYZ#@!&%';
    const interval = setInterval(() => {
      setLines(prev => {
        const newLine = Array(20).fill(0).map(() => chars[Math.floor(Math.random() * chars.length)]).join('');
        const updated = [newLine, ...prev];
        return updated.slice(0, 8); // Keep last 8 lines
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-[10px] text-orange-500/60 leading-tight overflow-hidden h-full p-4">
      {lines.map((line, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1 - i * 0.1, x: 0 }} className="flex justify-between">
            <span>{line.substring(0, 8)}</span>
            <span>{line.substring(8, 16)}</span>
        </motion.div>
      ))}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#151516] to-transparent" />
    </div>
  );
};

export const Intelligence: React.FC = () => {
  return (
    <div id="privacy" className="bg-black text-white">
      
      {/* SECTION 7: PRIVACY-FIRST LOCAL AI - THE NEURAL VAULT */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 relative border-t border-white/5 overflow-hidden">
        
        {/* Background Locking Mechanism Animation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
           <VaultRing delay={0} radius={300} duration={20} />
           <VaultRing delay={0} radius={450} reverse duration={25} />
           <VaultRing delay={0} radius={600} duration={30} />
           <VaultRing delay={0} radius={800} reverse duration={35} />
        </div>

        <div className="w-48 h-48 mb-12 relative flex items-center justify-center z-10">
           {/* Core Shield */}
           <motion.div 
             initial={{ scale: 0.8, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 1 }}
             viewport={{ once: true }}
             className="relative z-20 bg-neutral-900 rounded-[3rem] p-8 border border-neutral-700 shadow-2xl"
           >
              <Shield className="w-16 h-16 text-white" strokeWidth={1.5} />
              <div className="absolute top-2 right-4 w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e] animate-pulse" />
           </motion.div>
           
           {/* Rotating Lock Segments */}
           <motion.div 
             initial={{ rotate: 45, opacity: 0 }}
             whileInView={{ rotate: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, ease: "circOut" }}
             className="absolute inset-0 border-t-2 border-r-2 border-white/20 rounded-[3rem]" 
           />
           <motion.div 
             initial={{ rotate: -45, opacity: 0 }}
             whileInView={{ rotate: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.5, delay: 0.2, ease: "circOut" }}
             className="absolute inset-[-20px] border-b-2 border-l-2 border-white/10 rounded-[3.5rem]" 
           />
        </div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="relative z-10 text-5xl md:text-7xl font-semibold mb-6 tracking-tight"
        >
          Privacy. Reinvented.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1.0, ease: "easeOut" }}
          className="relative z-10 text-xl md:text-2xl text-aura-subtext max-w-2xl font-light leading-relaxed"
        >
          Your health data stays on your device. Processed locally by our neural engine. No cloud. No leaks.
        </motion.p>
      </section>

      {/* SECTION 8: PERSONAL VS ENTERPRISE MODE - INTERACTIVE GRID */}
      <section className="py-32 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 md:pl-4">
            <h2 className="text-4xl md:text-6xl font-semibold mb-2">Two modes.</h2>
            <h2 className="text-4xl md:text-6xl font-semibold text-neutral-600 mb-6">One device.</h2>
            <p className="text-xl text-aura-subtext">Seamlessly switch between Personal & Enterprise contexts.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             
             {/* Personal Mode Card - BIOMETRIC SANCTUM */}
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="min-h-[600px] bg-[#101010] rounded-[48px] p-10 md:p-12 border border-white/5 relative overflow-hidden flex flex-col justify-between group cursor-default"
             >
                {/* Organic Background */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-blue-900/20 to-transparent opacity-50 blur-3xl group-hover:opacity-70 transition-opacity duration-1000" />
                
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
                        <Activity size={24} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-200/70">Personal Mode</span>
                   </div>
                   <h3 className="text-4xl font-semibold mb-4 text-white group-hover:text-blue-100 transition-colors">Your Health<br/>Sanctuary.</h3>
                   <p className="text-aura-subtext text-lg leading-relaxed max-w-sm">
                     Private insights, recovery scores, and daily stress management tailored to you.
                   </p>
                </div>

                {/* Interactive Visual */}
                <div className="w-full mt-12 bg-black/40 rounded-3xl border border-white/5 backdrop-blur-sm p-8 relative shadow-2xl overflow-hidden group-hover:border-blue-500/30 transition-colors duration-500">
                    <BiometricScanner />
                    <div className="mt-6 flex items-center justify-between">
                       <div className="flex flex-col">
                          <span className="text-xs text-neutral-500 uppercase font-mono">Status</span>
                          <span className="text-sm text-white font-medium flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/> Live Monitoring
                          </span>
                       </div>
                       <Scan className="text-neutral-600 group-hover:text-blue-400 transition-colors" size={24} />
                    </div>
                </div>
             </motion.div>

             {/* Enterprise Mode Card - SECURE ENCLAVE */}
             <motion.div 
               whileHover={{ scale: 1.02 }}
               className="min-h-[600px] bg-[#151516] rounded-[48px] p-10 md:p-12 border border-white/5 relative overflow-hidden flex flex-col justify-between group cursor-default"
             >
                {/* Geometric Grid Background */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5" />
                <div className="absolute inset-0 opacity-10" 
                     style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
                />
                
                <div className="relative z-10">
                   <div className="flex items-center gap-3 mb-8">
                      <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400 border border-orange-500/20">
                        <Building2 size={24} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-orange-200/70">Enterprise Mode</span>
                   </div>
                   <h3 className="text-4xl font-semibold mb-4 text-white group-hover:text-orange-100 transition-colors">Team<br/>Performance.</h3>
                   <p className="text-aura-subtext text-lg leading-relaxed max-w-sm">
                     HIPAA-compliant data vault with end-to-end encryption for clinical trials.
                   </p>
                </div>

                {/* Interactive Visual - Encryption Lock */}
                <div className="w-full mt-12 bg-black/60 rounded-3xl border border-white/5 backdrop-blur-sm p-6 relative shadow-2xl group-hover:border-orange-500/30 transition-colors duration-500">
                     {/* Header */}
                     <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-4">
                        <div className="flex gap-2 items-center">
                           <Database size={16} className="text-orange-500"/>
                           <span className="text-xs font-mono text-orange-500">VAULT: LOCKED</span>
                        </div>
                        <Lock size={16} className="text-neutral-500 group-hover:text-white transition-colors"/>
                     </div>
                     
                     {/* Stream Body */}
                     <div className="h-32 bg-[#0a0a0a] rounded-xl border border-white/5 overflow-hidden relative group-hover:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-shadow">
                        <EncryptionStream />
                        
                        {/* Lock Overlay on Hover */}
                        <div className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                           <div className="flex flex-col items-center">
                              <div className="w-12 h-12 rounded-full bg-orange-500 text-black flex items-center justify-center mb-2 shadow-[0_0_20px_#f97316]">
                                 <CheckCircle2 size={24} strokeWidth={3} />
                              </div>
                              <span className="text-xs font-bold text-orange-500 tracking-widest">AES-256 SECURED</span>
                           </div>
                        </div>
                     </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};