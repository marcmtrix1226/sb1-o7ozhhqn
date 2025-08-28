import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import RepairsHero from '../components/RepairsHero';
import RepairsComfort from '../components/RepairsComfort';
import RepairsServicesPanel from '../components/RepairsServicesPanel';
import RepairsProcessPanel from '../components/RepairsProcessPanel';
import RepairsEvaluationPanel from '../components/RepairsEvaluationPanel';
import Footer from '../components/Footer';
import { 
  Phone,
  Mail,
  Clock,
  Shield
} from 'lucide-react';

const RepairsMaintenance = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <RepairsHero />

      {/* Repairs Comfort Panel */}
      <RepairsComfort />

      {/* Repairs Services Panel */}
      <RepairsServicesPanel />

      {/* Process Panel */}
      <RepairsProcessPanel />

      {/* Evaluation Panel */}
      <RepairsEvaluationPanel />

      {/* Contact Section - Repairs focused */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 tracking-tight"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            NEED REPAIRS OR MAINTENANCE?
          </motion.h2>
          
          <motion.p 
            className="text-lg text-slate-600 leading-relaxed mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Don't wait for a complete breakdown! Contact Umbrella Group Mechanical Corp today for expert HVAC repairs and preventive maintenance services. 
            We're here to keep your systems running efficiently and your home or business comfortable year-round.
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
              Schedule Repair Service
            </motion.button>
            <motion.button 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/contact#contact-form'}
            >
              Schedule Maintenance
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RepairsMaintenance;