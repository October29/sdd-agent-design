/**
 * Section: Hero
 * Domain: Implementation
 * Skill: sdd-apply
 */

'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-violet-900/20 via-transparent to-transparent pointer-events-none" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Nueva versión 2.0 disponible
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
        >
          <span className="text-white">Understand your</span>
          <br />
          <span className="gradient-text">data in seconds</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10"
        >
          Beautiful analytics for modern teams. No complex setup required. 
          Get insights that drive decisions in minutes, not hours.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#signup"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg shadow-violet-600/25 hover:shadow-violet-600/40"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#demo"
            className="group inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-lg border border-zinc-700 hover:bg-zinc-800/50 transition-all duration-200"
          >
            <Play className="w-4 h-4" />
            View Demo
          </a>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          variants={itemVariants}
          className="mt-16 relative"
        >
          <div className="relative rounded-xl overflow-hidden border border-zinc-800 glow-violet">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10 pointer-events-none" />
            
            {/* Mock dashboard UI */}
            <div className="bg-zinc-900 p-4 sm:p-8">
              {/* Header mock */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-800">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500" />
                  <div className="w-32 h-4 bg-zinc-800 rounded" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-800" />
                </div>
              </div>
              
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-zinc-800/50 rounded-lg p-4">
                    <div className="w-20 h-3 bg-zinc-700 rounded mb-2" />
                    <div className="w-24 h-6 bg-zinc-600 rounded mb-2" />
                    <div className="w-16 h-3 bg-violet-500/30 rounded" />
                  </div>
                ))}
              </div>
              
              {/* Chart mock */}
              <div className="bg-zinc-800/30 rounded-lg p-4 h-48 flex items-end gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-violet-500/50 to-blue-500/50 rounded-t"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Glow effect behind */}
          <div className="absolute -inset-4 bg-violet-500/20 blur-3xl -z-10 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};
