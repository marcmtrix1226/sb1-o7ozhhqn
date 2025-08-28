import React from 'react';
import { motion } from 'framer-motion';

const ResidentialComfort = () => {
  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading - Exact match from screenshot */}
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-normal text-blue-400 text-center mb-12 italic tracking-wide leading-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ 
            letterSpacing: '0.02em'
          }}
        >
          KEEP YOUR HOME COMFORTABLE ALL YEAR LONG
        </motion.h2>
        
        {/* Body Text - Exact content from screenshot */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-lg md:text-xl text-white leading-relaxed max-w-5xl mx-auto font-normal tracking-wide">
            At Umbrella Group Mechanical Corp, we take pride in delivering dependable HVAC repair and maintenance services to the communities of Manhattan, Staten Island, Brooklyn, and Queens. New York's extreme seasonal temperatures demand expert care, and our team is dedicated to keeping your home comfortable year-round. Backed by years of hands-on experience serving local residents, we’re committed to getting the job done right the first time. Contact us today to schedule your service!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ResidentialComfort;