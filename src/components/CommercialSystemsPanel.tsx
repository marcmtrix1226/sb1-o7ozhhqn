import React from 'react';
import { motion } from 'framer-motion';

const CommercialSystemsPanel = () => {
  return (
    <section className="py-16 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Main Heading - Commercial focused */}
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Commercial HVAC System Installations & Upgrades
            </motion.h2>

            {/* Body Text - Commercial focused content */}
            <motion.p 
              className="text-lg md:text-xl text-slate-700 leading-relaxed font-normal"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              Your business success depends on maintaining a comfortable environment for employees and customers alike. Whether you operate a small office, retail store, or restaurant, Umbrella Group Mechanical delivers professional commercial HVAC solutions that ensure optimal climate control and energy efficiency. Our experienced team specializes in light commercial installations, system upgrades, and comprehensive maintenance programs designed to minimize disruptions and maximize performance.
            </motion.p>

            {/* CTA Button - Commercial focused */}
            <motion.div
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
                Get Your Commercial Quote
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Side - Commercial Building Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <img 
                src="https://arnicaheatingandair.com/blog/wp-content/uploads/2021/06/vrf-system-ductless-air-conditioning.jpg"
                alt="Modern commercial office building with professional HVAC systems"
                className="w-full h-80 lg:h-96 object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop";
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

export default CommercialSystemsPanel;