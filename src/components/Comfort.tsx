import React from 'react';
import { motion } from 'framer-motion';

const Comfort = () => {
  const redirectToContact = () => {
    window.location.href = '/contact#contact-form';
  };

  return (
    <section className="py-16 bg-slate-100 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          STAY COMFORTABLE WITH UMBRELLA GROUP MECHANICAL CORP
        </motion.h2>
        
        <motion.p 
          className="text-lg text-slate-600 leading-relaxed mb-8 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          We are your premier choice for heating, ventilation and air conditioning. Now servicing Staten Island, Brooklyn, Manhattan, and Queens. We 
          provide residential and commercial property owners everywhere with the professionalism, experience, and quality they deserve. Contact us to 
          schedule an appointment today!
        </motion.p>

        <motion.button 
          onClick={redirectToContact}
          className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: "-100px" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get An Estimate
        </motion.button>
      </div>
    </section>
  );
};

export default Comfort;