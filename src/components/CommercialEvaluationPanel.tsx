import React from 'react';
import { motion } from 'framer-motion';

const CommercialEvaluationPanel = () => {
  const evaluationSteps = [
    'Assess system capacity and load requirements',
    'Inspect commercial-grade equipment and controls',
    'Evaluate energy efficiency and operating costs',
    'Check compliance with commercial building codes',
    'Review maintenance schedules and service history'
  ];

  return (
    <section className="py-16 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Heading - Commercial focused */}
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
            OUR COMMERCIAL EVALUATION PROCESS
          </motion.h2>

          {/* Introduction Text - Commercial focused */}
          <motion.p 
            className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-6xl mx-auto mb-8 font-normal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Every commercial HVAC system has unique requirements based on building size, occupancy, and business operations. Our certified technicians conduct thorough evaluations to ensure your system operates efficiently and meets all commercial standards. During every commercial assessment, we:
          </motion.p>

          {/* Evaluation Steps List */}
          <motion.div 
            className="max-w-4xl mx-auto mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ul className="text-left space-y-3">
              {evaluationSteps.map((step, index) => (
                <motion.li
                  key={index}
                  className="flex items-start space-x-3 text-lg md:text-xl text-slate-700"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <span className="text-slate-800 font-bold text-xl mt-1">•</span>
                  <span className="leading-relaxed">{step}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Closing Text - Commercial focused */}
          <motion.p 
            className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-6xl mx-auto font-normal"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Don't let HVAC issues disrupt your business operations or affect customer satisfaction! Trust Umbrella Group Mechanical for professional light commercial heating and cooling services across Staten Island, Manhattan, Brooklyn, and Queens. We keep your business comfortable and your systems running efficiently.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default CommercialEvaluationPanel;