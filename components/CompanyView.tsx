import React from 'react';
import { motion } from 'framer-motion';

interface CompanyViewProps {
  page: string;
}

export const CompanyView: React.FC<CompanyViewProps> = ({ page }) => {
  // Convert slug to Title Case
  const title = page.replace(/^\//, '').replace(/\/$/, '').replace('-', ' ');

  return (
    <div className="min-h-[80vh] bg-black text-white flex flex-col items-center justify-center pt-24 px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold capitalize mb-8">{title}</h1>
        <div className="h-1 w-24 bg-aura-blue mx-auto mb-12 rounded-full" />
        <p className="text-2xl text-neutral-400 font-light max-w-2xl mx-auto leading-relaxed">
          This page is currently in the building stage.
        </p>
        <p className="text-neutral-600 mt-8 font-mono text-sm">
          Please check back later for updates from IBT AURA.
        </p>
      </motion.div>
    </div>
  );
};