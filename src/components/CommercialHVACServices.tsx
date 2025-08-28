import React from 'react';
import { motion } from 'framer-motion';

const CommercialHVACServices = () => {
  const services = [
    'Commercial AC Repair',
    'Commercial Furnace Repair', 
    'Preventive Maintenance Programs',
    'System Upgrades & Retrofits',
    'Commercial AC Installation',
    'Commercial Heating Installation'
  ];

  // Preload critical image for faster initial render
  React.useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = 'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=400&h=320&fit=crop&q=85';
    document.head.appendChild(link);
    
    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  return (
    <section className="py-8 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          
          {/* Optimized Commercial HVAC Image Container */}
          <motion.div 
            className="w-80 h-64 lg:w-96 lg:h-80 rounded-lg overflow-hidden shadow-xl border-2 border-slate-700"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ scale: 1.02 }}
          >
            <picture>
              {/* WebP format for modern browsers - 60% smaller file size */}
              <source 
                srcSet="
                  https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=320&h=256&fit=crop&q=85 320w,
                  https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=400&h=320&fit=crop&q=85 400w,
                  https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=640&h=512&fit=crop&q=85 640w
                "
                sizes="(max-width: 768px) 256px, 320px"
                type="image/webp"
              />
              {/* JPEG fallback for older browsers */}
              <source 
                srcSet="
                  https://arnicaheatingandair.com/blog/wp-content/uploads/2021/06/vrf-system-ductless-air-conditioning.jpg
                "
                sizes="(max-width: 768px) 256px, 320px"
                type="image/jpeg"
              />
              <img 
                src="https://arnicaheatingandair.com/blog/wp-content/uploads/2021/06/vrf-system-ductless-air-conditioning.jpg"
                alt="Professional Commercial HVAC Systems - Office Building Climate Control"
                className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                width="400"
                height="320"
                onLoad={(e) => {
                  // Performance tracking
                  const img = e.target as HTMLImageElement;
                  console.log(`Commercial HVAC image loaded: ${img.naturalWidth}x${img.naturalHeight}`);
                }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg?auto=compress&cs=tinysrgb&w=400&h=320&fit=crop&q=85";
                }}
              />
            </picture>
          </motion.div>

          {/* Right Side - Services Content */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Main Heading - Commercial focused */}
            <motion.h2 
              className="text-xl md:text-2xl lg:text-3xl font-normal text-blue-500 italic tracking-wide leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, margin: "-100px" }}
              style={{ 
                letterSpacing: '0.02em'
              }}
            >
              UMBRELLA GROUP MECHANICAL IS YOUR TRUSTED PARTNER FOR ALL LIGHT COMMERCIAL HVAC NEEDS, INCLUDING:
            </motion.h2>

            {/* Services List - Two Column Layout */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + (index * 0.1) }}
                  viewport={{ once: true, margin: "-100px" }}
                >
                  <div className="w-2 h-2 bg-slate-800 rounded-full flex-shrink-0"></div>
                  <span className="text-slate-800 text-base lg:text-lg font-medium">
                    {service}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CommercialHVACServices;