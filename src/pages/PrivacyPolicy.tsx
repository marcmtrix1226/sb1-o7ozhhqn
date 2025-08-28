import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ArrowLeft, Mail, Phone, Shield, Eye, Lock, UserCheck, FileText, Calendar } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = "January 15, 2025";

  const sections = [
    { id: "information-collection", title: "Information We Collect", icon: Eye },
    { id: "information-use", title: "How We Use Your Information", icon: UserCheck },
    { id: "information-sharing", title: "Information Sharing", icon: Shield },
    { id: "data-security", title: "Data Security", icon: Lock },
    { id: "your-rights", title: "Your Rights", icon: FileText },
    { id: "contact-us", title: "Contact Us", icon: Mail }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-slate-800 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Shield className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Your privacy is important to us. Learn how we collect, use, and protect your information.
            </p>
            <div className="flex items-center justify-center space-x-2 text-white/80">
              <Calendar className="w-5 h-5" />
              <span>Last updated: {lastUpdated}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation Breadcrumb */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <motion.div
            className="flex items-center space-x-2 text-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="text-blue-500 hover:text-blue-600 transition-colors flex items-center space-x-1">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Privacy Policy</span>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Table of Contents - Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-blue-500" />
                Table of Contents
              </h2>
              <nav className="space-y-2">
                {sections.map((section, index) => {
                  const IconComponent = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className="w-full text-left px-3 py-2 rounded-md hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center space-x-2 text-sm"
                    >
                      <IconComponent className="w-4 h-4" />
                      <span>{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>

          {/* Privacy Policy Content */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-8">
              
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Introduction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  At Umbrella Group Mechanical Corp, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our HVAC services.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  By using our website or services, you consent to the practices described in this Privacy Policy. If you do not agree with this policy, please do not use our website or services.
                </p>
              </section>

              {/* Information We Collect */}
              <section id="information-collection">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-2 text-blue-500" />
                  Information We Collect
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">Personal Information</h3>
                    <p className="text-gray-700 leading-relaxed mb-2">We may collect the following personal information:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>Name and contact information (email, phone number, address)</li>
                      <li>Service requests and appointment details</li>
                      <li>Payment information (processed securely through third-party providers)</li>
                      <li>Communication preferences</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">Automatically Collected Information</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>IP address and browser information</li>
                      <li>Website usage data and analytics</li>
                      <li>Device information and operating system</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* How We Use Your Information */}
              <section id="information-use">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <UserCheck className="w-6 h-6 mr-2 text-blue-500" />
                  How We Use Your Information
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use the collected information for the following purposes:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Providing and improving our HVAC services</li>
                  <li>Scheduling appointments and service calls</li>
                  <li>Processing payments and managing billing</li>
                  <li>Communicating with you about services and updates</li>
                  <li>Responding to customer inquiries and support requests</li>
                  <li>Analyzing website usage to improve user experience</li>
                  <li>Complying with legal obligations and regulations</li>
                  <li>Marketing our services (with your consent)</li>
                </ul>
              </section>

              {/* Information Sharing */}
              <section id="information-sharing">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-2 text-blue-500" />
                  Information Sharing
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li><strong>Service Providers:</strong> Trusted third-party vendors who assist in our operations</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                  <li><strong>Emergency Situations:</strong> To protect the safety of individuals or property</li>
                  <li><strong>With Your Consent:</strong> When you explicitly authorize information sharing</li>
                </ul>
              </section>

              {/* Data Security */}
              <section id="data-security">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <Lock className="w-6 h-6 mr-2 text-blue-500" />
                  Data Security
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Encryption of sensitive data during transmission and storage</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and employee training on data protection</li>
                  <li>Secure payment processing through certified providers</li>
                  <li>Regular backups and disaster recovery procedures</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  While we strive to protect your information, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security but are committed to protecting your data using industry-standard practices.
                </p>
              </section>

              {/* Your Rights */}
              <section id="your-rights">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <FileText className="w-6 h-6 mr-2 text-blue-500" />
                  Your Rights
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li><strong>Access:</strong> Request access to your personal information we hold</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)</li>
                  <li><strong>Portability:</strong> Request a copy of your data in a structured format</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                  <li><strong>Restriction:</strong> Request limitation of processing in certain circumstances</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  To exercise these rights, please contact us using the information provided below. We will respond to your request within 30 days.
                </p>
              </section>

              {/* Contact Information */}
              <section id="contact-us">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center">
                  <Mail className="w-6 h-6 mr-2 text-blue-500" />
                  Contact Us
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="bg-blue-50 rounded-lg p-6 space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-700">Phone: <a href="tel:929-603-8227" className="text-blue-600 hover:text-blue-700 font-semibold">929-603-8227</a></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-500" />
                    <span className="text-gray-700">Email: <a href="mailto:umbrellagmechanical@gmail.com" className="text-blue-600 hover:text-blue-700 font-semibold">umbrellagmechanical@gmail.com</a></span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                    <div className="text-gray-700">
                      <strong>Umbrella Group Mechanical Corp</strong><br />
                      Serving Manhattan, Staten Island, Brooklyn, and Queens<br />
                      New York, NY
                    </div>
                  </div>
                </div>
              </section>

              {/* Policy Updates */}
              <section className="border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Policy Updates</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4 mb-4">
                  <li>Posting the updated policy on our website</li>
                  <li>Sending email notifications for significant changes</li>
                  <li>Updating the "Last Updated" date at the top of this policy</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Your continued use of our services after any changes indicates your acceptance of the updated Privacy Policy.
                </p>
              </section>

              {/* Footer */}
              <div className="border-t border-gray-200 pt-6 text-center">
                <p className="text-sm text-gray-500 mb-4">
                  This Privacy Policy is effective as of {lastUpdated}
                </p>
                <Link 
                  to="/" 
                  className="inline-flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md font-semibold transition-colors duration-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to Home</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;