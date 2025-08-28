import React from 'react';
import { motion } from 'framer-motion';

const VerificationPanel = () => {
  // Placeholder verification badge URLs - easily configurable
  const verificationBadges = [
    {
      id: 1,
      name: 'EPA',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Flag_of_the_United_States_Environmental_Protection_Agency.svg/250px-Flag_of_the_United_States_Environmental_Protection_Agency.svg.png',
      altText: 'Better Business Bureau Accredited Business'
    },
    {
      id: 2,
      name: 'MITHUBISHI ELECTRONICS',
      imageUrl: 'https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/052010/Screen_shot_2010-05-31_at_1.07.28_PM.png?itok=PdswHTYW',
      altText: 'Licensed and Insured HVAC Contractor'
    },
    {
      id: 3,
      name: 'DOB',
      imageUrl: 'https://www.citylandnyc.org/wp-content/uploads/sites/14/2019/01/DOB-Logo-e1632964670182.jpg',
      altText: 'Industry Certified HVAC Professionals'
    }
  ];

  return (
    <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-slate-700 tracking-wide">
            WE ARE VERIFIED BY
          </h2>
          <div className="mt-2 w-24 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Verification Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center justify-items-center">
          {verificationBadges.map((badge, index) => (
            <motion.div
              key={badge.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              {/* Badge Container */}
              <div className="relative bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-4 border border-gray-200 group-hover:border-blue-300">
                {/* Image Placeholder */}
                <div className="w-48 h-32 mx-auto mb-3 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                  <img
                    src={badge.imageUrl}
                    alt={badge.altText}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.src = `https://via.placeholder.com/200x150/e2e8f0/64748b?text=${encodeURIComponent(badge.name)}`;
                    }}
                  />
                </div>

                {/* Badge Name */}
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-slate-600 group-hover:text-blue-600 transition-colors duration-300">
                    {badge.name}
                  </h3>
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-blue-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Message */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Trust and reliability are the foundation of our business. We maintain the highest standards 
            of professionalism and quality in all our HVAC services.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default VerificationPanel;