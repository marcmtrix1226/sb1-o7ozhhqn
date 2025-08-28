import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Flame, Snowflake } from 'lucide-react';

const ServicesOverview = () => {
  const services = [
    {
      icon: Home,
      title: 'Residential',
      description: 'All of the services you need to keep your home pleasant and enjoyable, year-round.'
    },
    {
      icon: Building2,
      title: 'Light Commercial',
      description: 'Comfortable employees are happy and productive ones.'
    },
    {
      icon: Flame,
      title: 'Maintenance and Repairs',
      description: 'Professional solutions for commercial properties and furnace systems.'
    },
    {
      icon: Snowflake,
      title: 'AC Installations',
      description: 'Complete residential HVAC solutions to keep your home comfortable.'
    }
  ];

  return (
    <section className="py-20 bg-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <motion.h2 
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-16 italic tracking-wide leading-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ 
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
            letterSpacing: '0.02em'
          }}
        >
          LOCAL HVAC EXPERTS SERVING MANHATTAN, STATEN ISLAND, BROOKLYN, AND QUEENS
        </motion.h2>
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div 
                key={index} 
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                {/* Icon Circle */}
                <motion.div 
                  className="w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 bg-blue-500 rounded-full flex items-center justify-center group-hover:bg-blue-400 transition-colors duration-300 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconComponent className="w-16 h-16 lg:w-20 lg:h-20 text-white drop-shadow-lg" />
                </motion.div>
                
                {/* Service Title */}
                <motion.h3 
                  className="text-xl lg:text-2xl font-bold text-white mb-4 italic"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {service.title}
                </motion.h3>
                
                {/* Service Description */}
                <motion.p 
                  className="text-white text-base lg:text-lg leading-relaxed max-w-xs mx-auto"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {service.description}
                </motion.p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;