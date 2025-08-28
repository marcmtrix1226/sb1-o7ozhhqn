import React from 'react';
import Header from '../components/Header';
import AboutHero from '../components/AboutHero';
import AboutPanel from '../components/AboutPanel';
import ServicesOverview from '../components/ServicesOverview';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutHero />
      <AboutPanel />
      <ServicesOverview />
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default About;