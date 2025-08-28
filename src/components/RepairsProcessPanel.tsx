import React from 'react';
import { motion } from 'framer-motion';

const RepairsProcessPanel = () => {
  return (
    <section className="py-16 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <motion.div 
            className="space-y-8 flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Main Heading - Process focused */}
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 italic tracking-wide leading-tight -mt-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              style={{ 
                letterSpacing: '0.02em'
              }}
            >
              Fast Response Times & Expert Repairs
            </motion.h2>

            {/* Body Text - Process and response focused */}
            <motion.p 
              className="text-xl md:text-2xl lg:text-3xl text-slate-700 leading-relaxed font-normal -mt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              When your HVAC system fails, prompt service is essential. Our experienced technicians are ready to diagnose and repair your heating and cooling systems quickly and efficiently. We arrive fully equipped with common parts and tools, ensuring most repairs can be completed on the first visit. Our preventive maintenance programs help you avoid costly breakdowns and extend the life of your equipment.
            </motion.p>

            {/* CTA Button - Emergency focused */}
            <motion.div
              className="-mt-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.button 
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg font-medium tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = '/contact#contact-form'}
                style={{
                  boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
                }}
              >
                Schedule Service
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Technician Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <img 
                src="https://www.tvman.com.au/wp-content/uploads/2023/11/average-ac-maintenance-costs.jpg"
                alt="Professional HVAC technician performing maintenance and repairs"
                className="w-full h-80 lg:h-96 object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://www.unitedmech.com/hubfs/AdobeStock_201004243.jpeg";
                }}
              />
              
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RepairsProcessPanel;