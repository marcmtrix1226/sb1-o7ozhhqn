import React from 'react';
import Header from '../components/Header';
import ContactHero from '../components/ContactHero';
import ContactForm from '../components/ContactForm';
import ContactInfo from '../components/ContactInfo';
import LocationMap from '../components/LocationMap';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <ContactHero />
      <div className="relative z-10 bg-white">
        <ContactInfo />
        <ContactForm />
        <LocationMap />
      </div>
      <Footer />
    </div>
  );
};

export default Contact;