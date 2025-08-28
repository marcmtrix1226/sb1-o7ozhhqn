import React from 'react';
import { motion } from 'framer-motion';

const CommercialComfort = () => {
  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading - Commercial focused */}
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
          KEEP YOUR BUSINESS COMFORTABLE AND PRODUCTIVE ALL YEAR LONG
        </motion.h2>
        
        {/* Body Text - Commercial focused content */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <p className="text-lg md:text-xl text-white leading-relaxed max-w-5xl mx-auto font-normal tracking-wide">
            At Umbrella Group Mechanical Corp, we understand that a comfortable work environment is essential for business success. Our light commercial HVAC services are designed to keep your employees productive and your customers satisfied across Manhattan, Staten Island, Brooklyn, and Queens. From small office buildings to retail spaces, we provide reliable heating and cooling solutions that minimize downtime and maximize efficiency. Trust our experienced team to deliver professional service that keeps your business running smoothly year-round.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CommercialComfort;