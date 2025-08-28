import React from 'react';
import { motion } from 'framer-motion';

const WhyChooseUs = () => {
  const features = [
    {
      title: 'Knowledgeable',
      description: 'Our team brings years of experience to your job'
    },
    {
      title: 'Full-service',
      description: 'From repairs and preventative maintenance to comprehensive system care'
    },
    {
      title: 'Quality',
      description: 'We use the best products, parts, and techniques to get the job done right'
    },
    {
      title: 'Tailored solutions',
      description: 'No shortcuts or one-size-fits-all approaches'
    },
    {
      title: 'Customer-first',
      description: 'Your satisfaction is our top priority'
    },
    {
      title: 'Experts',
      description: 'Got a question? Our team is here to help!'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Images */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Main bedroom image */}
            <div className="relative">
              <img 
                src="https://www.airtro.com/wp-content/uploads/2016/01/ductless-mini-split-2.jpg"
                alt="Modern bedroom with HVAC system"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
              
              {/* Blue accent rectangles */}
              <div className="absolute -top-4 -left-4 w-16 h-12 bg-blue-500 rounded"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-8 bg-blue-500 rounded"></div>
            </div>
            
            {/* Smart thermostat overlay image */}
            <motion.div 
              className="absolute -top-8 -right-8 w-48 h-32 bg-white rounded-lg shadow-xl p-2"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <img 
                src="https://thumbs.dreamstime.com/b/smart-home-climate-control-app-phone-display-concept-woman-holding-phone-adjust-temperature-ventilation-close-up-153475486.jpg"
                alt="Smart thermostat control"
                className="w-full h-full object-cover rounded"
              />
            </motion.div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Heading */}
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-blue-500 italic tracking-wide"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              WHY CHOOSE UMBRELLA GROUP MECHANICAL?
            </motion.h2>

            {/* Features List */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="w-2 h-2 bg-gray-800 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <span className="font-bold text-gray-800 text-lg">
                      {feature.title}
                    </span>
                    <span className="text-gray-700 text-lg ml-1">
                      - {feature.description}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contact Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <motion.a
                href="/contact"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg font-semibold transition-colors duration-200 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Us
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;