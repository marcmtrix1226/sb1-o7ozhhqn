import React from 'react';
import { motion } from 'framer-motion';

const RepairsEvaluationPanel = () => {
  const diagnosticSteps = [
    'Rapid system diagnosis and problem identification',
    'Comprehensive safety and performance inspection',
    'Clear explanation of issues and repair options',
    'Upfront pricing with no hidden fees',
    'Quality repairs using genuine parts and materials'
  ];

  return (
    <section className="py-16 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center flex flex-col items-center justify-center min-h-[400px]">
          {/* Main Heading - Diagnostic focused */}
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-8 italic tracking-wide leading-tight"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            style={{ 
              letterSpacing: '0.02em'
            }}
          >
            OUR REPAIR & DIAGNOSTIC PROCESS
          </motion.h2>

          {/* Introduction Text - Repair focused */}
          <motion.p 
            className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-6xl mx-auto mb-8 font-normal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            When you call Umbrella Group Mechanical for repairs, you can expect thorough diagnostics and transparent service. Our experienced technicians follow a systematic approach to identify problems quickly and provide lasting solutions. During every repair service call, we:
          </motion.p>

          {/* Diagnostic Steps List */}
          <motion.div 
            className="max-w-4xl mx-auto mb-8 flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ul className="text-center space-y-3">
              {diagnosticSteps.map((step, index) => (
                <motion.li
                  key={index}
                  className="flex items-center justify-center space-x-3 text-lg md:text-xl text-slate-700"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <span className="text-slate-800 font-bold text-xl">•</span>
                  <span className="leading-relaxed">{step}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Closing Text - Service guarantee focused */}
          <motion.p 
            className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-6xl mx-auto font-normal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Don't let HVAC problems disrupt your comfort or daily routine! Trust Umbrella Group Mechanical for fast, reliable repairs and comprehensive maintenance services across Staten Island, Manhattan, Brooklyn, and Queens. Contact us today to schedule your service.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default RepairsEvaluationPanel;