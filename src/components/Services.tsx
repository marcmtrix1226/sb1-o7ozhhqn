import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-12 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          HOW CAN WE HELP?
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Residential Card */}
          <Link to="/residential">
            <motion.div 
              className="relative group overflow-hidden rounded-lg shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -10 }}
              role="button"
              aria-label="Navigate to Residential HVAC Services page"
            >
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Modern residential home interior with HVAC system - Click to view residential services"
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-900/40 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center transform group-hover:scale-110 transition-transform duration-300">
                  <h3 className="text-4xl font-bold text-white tracking-wide mb-2 drop-shadow-lg">RESIDENTIAL</h3>
                  <p className="text-white/90 text-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to explore our home services
                  </p>
                </div>
              </div>
              
              {/* Hover indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>

          {/* Light Commercial Card */}
          <Link to="/light-commercial">
            <motion.div 
              className="relative group overflow-hidden rounded-lg shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -10 }}
              role="button"
              aria-label="Navigate to Light Commercial HVAC Services page"
            >
              <img 
                src="https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Modern commercial office building with professional HVAC systems - Click to view commercial services"
                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-900/40 transition-all duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center transform group-hover:scale-110 transition-transform duration-300">
                  <h3 className="text-4xl font-bold text-white tracking-wide mb-2 drop-shadow-lg">LIGHT COMMERCIAL</h3>
                  <p className="text-white/90 text-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to explore our business services
                  </p>
                </div>
              </div>
              
              {/* Hover indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;