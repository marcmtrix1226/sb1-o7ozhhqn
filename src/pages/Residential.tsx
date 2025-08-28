import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import ResidentialComfort from '../components/ResidentialComfort';
import HVACServicesPanel from '../components/HVACServicesPanel';
import WinterWolfPanel from '../components/WinterWolfPanel';
import EvaluationProcessPanel from '../components/EvaluationProcessPanel';
import Footer from '../components/Footer';
import { 
  Thermometer, 
  Snowflake, 
  Wrench, 
  Phone,
  Mail,
} from 'lucide-react';

const Residential = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section - Exact replica of screenshot */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Winter landscape background with blue overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          }}
        ></div>
        
        {/* Blue overlay to match screenshot */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-400/80 via-blue-400/70 to-cyan-400/80"></div>
        
        {/* Additional overlay for text readability */}
        <div className="absolute inset-0 bg-blue-500/20"></div>

        {/* Content matching screenshot exactly */}
        <motion.div 
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="space-y-8">
            {/* Main Heading - exact text from screenshot */}
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-wide leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ 
                textShadow: '2px 2px 8px rgba(0, 0, 0, 0.3)',
                letterSpacing: '0.05em'
              }}
            >
              RESIDENTIAL HVAC REPAIR & MAINTENANCE
            </motion.h1>

            {/* Subtitle - exact text from screenshot */}
            <motion.p 
              className="text-lg md:text-xl lg:text-2xl text-white font-medium tracking-wide max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ 
                textShadow: '1px 1px 4px rgba(0, 0, 0, 0.3)',
                letterSpacing: '0.02em'
              }}
            >
              TRUSTWORTHY AC AND FURNACE SERVICE IN MANHATTAN, STATEN ISLAND, BROOKLYN, AND QUEENS
            </motion.p>

            {/* Contact Button - exact styling from screenshot */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.a
                href="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 text-lg font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.2), 0 4px 10px rgba(0, 0, 0, 0.1)'
                }}
              >
                Contact Us
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom fade to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Comfort Panel - Exact replica of screenshot */}
      <ResidentialComfort />

      {/* HVAC Services Panel - New panel after Residential Comfort */}
      <HVACServicesPanel />

      {/* Winter Wolf Tech Panel - Exact replica from screenshot */}
      <WinterWolfPanel />

      {/* Evaluation Process Panel - Fifth panel */}
      <EvaluationProcessPanel />

      {/* Contact Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 tracking-tight"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            READY TO GET STARTED?
          </motion.h2>
          
          <motion.p 
            className="text-lg text-slate-600 leading-relaxed mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Contact Umbrella Group Mechanical Corp today for reliable residential HVAC services. 
            We're here to keep your home comfortable year-round with professional repair and maintenance services.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-blue-500" />
              <a href="tel:929-603-8227" className="text-lg font-semibold text-slate-700 hover:text-blue-500 transition-colors">929-603-8227</a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-500" />
              <a href="mailto:umbrellagmechanical@gmail.com" className="text-lg text-slate-700 hover:text-blue-500 transition-colors">umbrellagmechanical@gmail.com</a>
            </div>
          </motion.div>

          <motion.div
            className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.button 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/contact#contact-form'}
            >
              Schedule Service
            </motion.button>
            <motion.button 
              className="bg-slate-600 hover:bg-slate-700 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/contact#contact-form'}
            >
              Get Free Estimate
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Residential;