import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Snowflake, Flame, Droplet } from 'lucide-react';

const ServicesIcons = () => {
  const services = [
    {
      icon: Snowflake,
      title: 'Residential',
      path: '/residential'
    },
    {
      icon: Flame,
      title: 'Light Commercial',
      path: '/light-commercial'
    },
    {
      icon: Droplet,
      title: 'Repairs and Maintenance',
      path: '/repairs-maintenance'
    }
  ];

  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <motion.h2 
          className="text-4xl font-bold text-center text-white mb-16 tracking-wider italic relative"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1/3 h-px border-t-2 border-dotted border-cyan-400"></div>
          OUR SERVICES
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/3 h-px border-t-2 border-dotted border-cyan-400"></div>
        </motion.h2>

        <div className="grid grid-cols-3 gap-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Link 
                key={index}
                to={service.path}
                className="block text-center group cursor-pointer"
                aria-label={`Navigate to ${service.title} services page`}
              >
                <motion.div 
                  className="text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ y: -10 }}
                >
                  <motion.div 
                    className="w-40 h-40 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center group-hover:from-blue-400 group-hover:to-blue-600 transition-all duration-300 shadow-lg group-hover:shadow-2xl"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <IconComponent className="w-20 h-20 text-white drop-shadow-lg" />
                  </motion.div>
                  
                  <motion.h3 
                    className="text-2xl font-semibold text-white italic mb-3 group-hover:text-blue-200 transition-colors duration-300"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    {service.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.7 }}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <div className="inline-flex items-center text-white/90 text-sm font-medium">
                      <span>Learn More</span>
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </motion.p>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesIcons;