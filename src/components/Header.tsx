import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold">
              <span className="text-white">UMBRELLA GROUP</span>
              <span className="text-white ml-1">MECHANICAL</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-blue-400 transition-colors duration-200">
              Home
            </Link>
            <Link to="/about" className="text-white hover:text-blue-400 transition-colors duration-200">
              About Us
            </Link>
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="text-white hover:text-blue-400 transition-colors duration-200 flex items-center space-x-1">
                <span>Our Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              <div className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-slate-200 transition-all duration-200 ${
                isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
              }`}>
                <div className="py-2">
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/residential';
                    }}
                    className="block px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                  >
                    Residential
                  </a>
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/light-commercial';
                    }}
                    className="block px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                  >
                    Light Commercial
                  </a>
                  <a 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/repairs-maintenance';
                    }}
                    className="block px-4 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                  >
                    Repairs & Maintenance
                  </a>
                </div>
              </div>
            </div>
            <a href="#contact" className="text-white hover:text-blue-400 transition-colors duration-200">
              <Link to="/contact" className="text-white hover:text-blue-400 transition-colors duration-200">
                Contact Us
              </Link>
            </a>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <a href="tel:929-603-8227" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md flex items-center space-x-2 transition-colors duration-200">
              <Phone className="w-4 h-4" />
              <span className="font-medium">Call Now: 929-603-8227</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;