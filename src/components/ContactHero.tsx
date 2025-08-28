import React from 'react';
import { motion } from 'framer-motion';

const ContactHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Professional office background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://www.shipleyenergy.com/wp-content/uploads/2023/03/mini-split-remote-air-conditioner.jpg')",
        }}
      ></div>
      
      {/* Professional overlay for optimal text contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/60 to-slate-800/70"></div>
      
      {/* Secondary overlay for enhanced readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30"></div>
      
      {/* Subtle vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20"></div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="space-y-6">
          {/* Main Heading */}
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wide leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ 
              textShadow: '2px 2px 12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 0, 0, 0.5)',
              letterSpacing: '0.05em'
            }}
          >
            GET IN TOUCH
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-white font-medium tracking-wide max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ 
              textShadow: '1px 1px 8px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 0, 0, 0.4)',
              letterSpacing: '0.02em'
            }}
          >
            PROFESSIONAL HVAC SERVICES ACROSS NEW YORK
          </motion.p>

          {/* Description */}
          <motion.p 
            className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{ 
              textShadow: '1px 1px 6px rgba(0, 0, 0, 0.6)'
            }}
          >
            Ready to experience exceptional HVAC service? Contact Umbrella Group Mechanical Corp today. 
            We're here to provide reliable solutions for all your heating and cooling needs across Manhattan, Staten Island, Brooklyn, and Queens.
          </motion.p>
          
          {/* Call to Action */}
          <motion.div
            className="pt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              whileHover={{ scale: 1.02 }}
            >
              <motion.a
                href="tel:929-603-8227"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold tracking-wide transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 border border-blue-500/30"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3), 0 0 20px rgba(59, 130, 246, 0.2)'
                }}
              >
                Call Now: 929-603-8227
              </motion.a>
              
              <motion.button 
                className="bg-transparent hover:bg-white/10 text-white px-8 py-4 text-lg font-semibold tracking-wide transition-all duration-300 border-2 border-white/50 hover:border-white/80"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const contactForm = document.getElementById('contact-form');
                  if (contactForm) {
                    contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                style={{
                  textShadow: '1px 1px 3px rgba(0, 0, 0, 0.5)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                Get Free Estimate
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactHero;