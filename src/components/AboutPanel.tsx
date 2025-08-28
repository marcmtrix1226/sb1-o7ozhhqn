import React from 'react';
import { motion } from 'framer-motion';

const AboutPanel = () => {
  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-12 italic tracking-wide leading-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ 
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
            letterSpacing: '0.02em'
          }}
        >
          LOCAL HVAC CONTRACTORS FOR ALL YOUR RESIDENTIAL AND LIGHT COMMERCIAL NEEDS
        </motion.h2>
        
        {/* Body Text */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-xl md:text-2xl text-white leading-relaxed max-w-5xl mx-auto font-normal tracking-wide">
           Umbrella Group Mechanical was established with the mission of delivering cost-effective HVAC services to both homeowners and businesses across New York. Our skilled technicians put customer care first, offering personalized solutions that match your budget and specific property requirements. From air conditioning and furnace repairs to routine maintenance, we provide reliable services designed to keep you comfortable year-round. Every project is handled with attention to detail and a commitment to quality. No matter the challenge, our team is ready to rise to the occasion. Reach out today to see how we can help.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPanel;