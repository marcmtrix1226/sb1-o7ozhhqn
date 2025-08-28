import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Calendar } from 'lucide-react';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: MapPin,
      title: 'Our Location',
      content: 'Serving Manhattan, Staten Island, Brooklyn, and Queens',
      subContent: 'New York, NY',
      link: null
    },
    {
      icon: Phone,
      title: 'Phone Number',
      content: '929-603-8227',
      subContent: 'Call us for immediate assistance',
      link: 'tel:929-603-8227'
    },
    {
      icon: Mail,
      title: 'Email Address',
      content: 'umbrellagmechanical@gmail.com',
      subContent: 'Send us your questions anytime',
      link: 'mailto:umbrellagmechanical@gmail.com'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Monday - Friday: 8:00 AM - 6:00 PM',
      subContent: 'Saturday: 9:00 AM - 4:00 PM',
      link: null
    }
  ];

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4 tracking-tight">
            Get In Touch With Us
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We're here to help with all your HVAC needs. Reach out to us using any of the methods below, 
            and we'll respond promptly to assist you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {contactDetails.map((detail, index) => {
            const IconComponent = detail.icon;
            const content = detail.link ? (
              <a 
                href={detail.link}
                className="text-blue-500 hover:text-blue-600 transition-colors duration-200 font-semibold"
              >
                {detail.content}
              </a>
            ) : (
              <span className="text-slate-800 font-semibold">{detail.content}</span>
            );

            return (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -5 }}
              >
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <IconComponent className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {detail.title}
                </h3>
                
                <div className="text-base text-slate-600 space-y-1">
                  <div>{content}</div>
                  <div className="text-sm">{detail.subContent}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Service Areas */}
      </div>
    </section>
  );
};

export default ContactInfo;