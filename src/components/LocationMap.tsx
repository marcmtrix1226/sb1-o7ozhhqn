import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

const LocationMap = () => {
  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Our Service Area
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We provide professional HVAC services throughout the New York metropolitan area. 
            Click the map to get directions or explore our service coverage.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Map Container */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
              {/* Interactive Map Placeholder */}
              <div className="relative h-96 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                {/* Map Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <div key={i} className="border border-blue-300"></div>
                    ))}
                  </div>
                </div>
                
                {/* NYC Boroughs Representation */}
                <div className="relative z-10 text-center">
                  <MapPin className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">New York City</h3>
                  <p className="text-slate-600 mb-4">Manhattan • Staten Island • Brooklyn • Queens</p>
                  
                  {/* Interactive Elements */}
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                    <motion.div 
                      className="bg-blue-500 text-white p-3 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="font-semibold">Manhattan</div>
                      <div className="text-sm opacity-90">Midtown, UES, UWS</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-blue-500 text-white p-3 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="font-semibold">Brooklyn</div>
                      <div className="text-sm opacity-90">All Neighborhoods</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-blue-500 text-white p-3 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="font-semibold">Queens</div>
                      <div className="text-sm opacity-90">All Areas</div>
                    </motion.div>
                    
                    <motion.div 
                      className="bg-blue-500 text-white p-3 rounded-lg cursor-pointer hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="font-semibold">Staten Island</div>
                      <div className="text-sm opacity-90">Full Coverage</div>
                    </motion.div>
                  </div>
                </div>
              </div>
              
              {/* Map Controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <motion.button 
                  className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Get Directions"
                >
                  <Navigation className="w-5 h-5 text-blue-500" />
                </motion.button>
                <motion.button 
                  className="bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Open in Maps"
                >
                  <ExternalLink className="w-5 h-5 text-blue-500" />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Service Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <MapPin className="w-5 h-5 text-blue-500 mr-2" />
                Service Coverage
              </h3>
              <div className="space-y-3 text-slate-600">
                <div className="flex justify-between">
                  <span>Manhattan</span>
                  <span className="text-green-500 font-semibold">✓ Full Coverage</span>
                </div>
                <div className="flex justify-between">
                  <span>Staten Island</span>
                  <span className="text-green-500 font-semibold">✓ Full Coverage</span>
                </div>
                <div className="flex justify-between">
                  <span>Brooklyn</span>
                  <span className="text-green-500 font-semibold">✓ Full Coverage</span>
                </div>
                <div className="flex justify-between">
                  <span>Queens</span>
                  <span className="text-green-500 font-semibold">✓ Full Coverage</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                Response Times
              </h3>
              <div className="space-y-3 text-slate-600">
                <div>
                  <div className="font-semibold text-slate-800">Standard Service</div>
                  <div className="text-sm">Same day or next business day</div>
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Maintenance</div>
                  <div className="text-sm">Scheduled at your convenience</div>
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Installations</div>
                  <div className="text-sm">Flexible scheduling available</div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
              <h3 className="text-lg font-bold text-blue-800 mb-2">
                Need Service Outside These Areas?
              </h3>
              <p className="text-blue-700 text-sm mb-4">
                Contact us to discuss service availability in surrounding areas.
              </p>
              <motion.button 
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-semibold text-sm transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;