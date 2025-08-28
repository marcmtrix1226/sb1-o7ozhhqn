import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Hero from './components/Hero';
import VerificationPanel from './components/VerificationPanel';
import Welcome from './components/Welcome';
import Services from './components/Services';
import ServicesIcons from './components/ServicesIcons';
import Comfort from './components/Comfort';
import HomeContactForm from './components/HomeContactForm';
import Footer from './components/Footer';
import About from './pages/About';
import Residential from './pages/Residential';
import LightCommercial from './pages/LightCommercial';
import RepairsMaintenance from './pages/RepairsMaintenance';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <Hero />
              <VerificationPanel />
              <Welcome />
              <Services />
              <ServicesIcons />
              <Comfort />
              <HomeContactForm />
              <Footer />
            </>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/residential" element={<Residential />} />
          <Route path="/light-commercial" element={<LightCommercial />} />
          <Route path="/repairs-maintenance" element={<RepairsMaintenance />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;