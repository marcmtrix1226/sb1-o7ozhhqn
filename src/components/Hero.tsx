import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Better Logo Contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 via-transparent to-blue-900/30"></div>
      
      {/* Subtle Geometric Elements - Reduced Opacity */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 border-2 border-white/10 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 border border-white/8 rounded-lg rotate-45"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/3 rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/3 w-48 h-48 border border-white/5 rounded-full"></div>
      </div>

      {/* Logo Focus Area - Dark Vignette Effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/40"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-radial from-white/5 via-transparent to-transparent rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="space-y-6">
          {/* Main Logo/Title */}
          <motion.div 
            className="flex justify-center items-center relative z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          >
            {/* Logo Background Glow */}
            <div className="absolute inset-0 bg-white/10 rounded-2xl blur-2xl scale-110"></div>
            
            {/* Company Logo */}
            <motion.img
              src="https://i.postimg.cc/vTFjDdzv/IMG-20250807-WA0001-1-Photoroom.png"
              alt="Umbrella Group Mechanical Corp Logo"
              className="h-56 md:h-80 lg:h-96 w-auto object-contain drop-shadow-2xl relative z-10 filter brightness-110 contrast-110"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            />
          </motion.div>

          {/* Subtitle */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide drop-shadow-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              style={{ textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8), 0 0 20px rgba(59, 130, 246, 0.3)' }}
            >
              Cooling & Heating Services
            </motion.h2>
            
            {/* Tagline */}
            <motion.div 
              className="flex items-center justify-center space-x-4 text-white text-xl md:text-2xl lg:text-3xl font-bold drop-shadow-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              style={{ textShadow: '2px 2px 6px rgba(0, 0, 0, 0.9), 0 0 15px rgba(59, 130, 246, 0.2)' }}
            >
              <span>QUALITY</span>
              <span className="text-blue-300 text-2xl md:text-3xl lg:text-4xl">|</span>
              <span>EXPERIENCE</span>
              <span className="text-blue-200 text-2xl md:text-3xl lg:text-4xl">|</span>
              <span>PASSION</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-100 to-transparent"></div>
    </section>
  );
};

export default Hero;