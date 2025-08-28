import React from 'react';
import { motion } from 'framer-motion';

const RepairsComfort = () => {
  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading - Repairs & Maintenance focused */}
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
          WHEN YOUR HVAC SYSTEM BREAKS DOWN, WE'RE HERE TO HELP
        </motion.h2>
        
        {/* Body Text - Emergency and maintenance focused */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-lg md:text-xl text-white leading-relaxed max-w-5xl mx-auto font-normal tracking-wide">
            At Umbrella Group Mechanical Corp, we understand the importance of reliable HVAC systems for your comfort and peace of mind. We offer comprehensive repair services and preventive maintenance programs across Manhattan, Staten Island, Brooklyn, and Queens. Our certified technicians work efficiently to restore your comfort and prevent costly breakdowns. From urgent repairs to routine maintenance, we're your trusted partner in keeping your heating and cooling systems running smoothly year-round.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RepairsComfort;