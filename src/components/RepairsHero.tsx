import React from 'react';
import { motion } from 'framer-motion';

const RepairsHero = () => {
  // Preload critical hero image for faster loading
  React.useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = 'https://webtk.sfastservices.com/blogimg/Ac%20Service%20Charges%20In%20Jaipur,%20Ac%20Gas%20Filling%20Charges%20In%20Jaipur,%20Ac%20Repair%20charges%20in%20Jaipur.jpg';
    document.head.appendChild(link);
    
    return () => {
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Optimized Emergency repair background with multiple sources */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "https://webtk.sfastservices.com/blogimg/Ac%20Service%20Charges%20In%20Jaipur,%20Ac%20Gas%20Filling%20Charges%20In%20Jaipur,%20Ac%20Repair%20charges%20in%20Jaipur.jpg",
        }}
      >
        {/* Fallback image element for better loading control */}
        <img 
          src="https://webtk.sfastservices.com/blogimg/Ac%20Service%20Charges%20In%20Jaipur,%20Ac%20Gas%20Filling%20Charges%20In%20Jaipur,%20Ac%20Repair%20charges%20in%20Jaipur.jpg"
          alt="Professional HVAC technician performing repairs"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.opacity = '1';
          }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop&q=85";
          }}
        />
      </div>
      
      {/* Blue overlay to match brand */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-400/80 via-blue-400/70 to-cyan-400/80"></div>
      
      {/* Additional overlay for text readability */}
      <div className="absolute inset-0 bg-blue-500/20"></div>

      {/* Content - Repairs & Maintenance focused */}
      <motion.div 
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="space-y-8">
          {/* Main Heading - Repairs & Maintenance focused */}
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
            HVAC REPAIRS & MAINTENANCE SERVICES
          </motion.h1>

          {/* Subtitle - Emergency and preventive focus */}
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
            EXPERT REPAIRS & PREVENTIVE MAINTENANCE IN MANHATTAN, STATEN ISLAND, BROOKLYN, AND QUEENS
          </motion.p>

          {/* Contact Button */}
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
  );
};

export default RepairsHero;