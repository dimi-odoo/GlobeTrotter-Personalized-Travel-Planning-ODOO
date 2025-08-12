import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../../utils/useScrollAnimation';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useScrollAnimation();

  return (
    <footer 
      ref={footerRef.elementRef}
      className={`bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white relative overflow-hidden ${footerRef.isVisible ? 'animate-fade-in-up' : ''}`}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-500/10 rounded-full mix-blend-multiply filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6 group">
              <Link to="/" className="flex items-center hover:opacity-80 transition-all duration-300 transform hover:scale-105">
                <div className="relative">
                  <img src="/assests/logo.png" alt="GlobeTrotter" className="h-10 w-10 mr-4 drop-shadow-lg" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
                </div>
                <h3 className="text-2xl font-bold text-white gradient-text">GlobeTrotter</h3>
              </Link>
            </div>
            <p className="text-secondary-200 mb-8 max-w-lg leading-relaxed text-lg">
              Your ultimate travel companion for creating unforgettable journeys. 
              Plan, explore, and discover the world with our comprehensive travel planning platform.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/apexars" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative p-3 bg-white/10 rounded-xl hover:bg-primary-500 transition-all duration-300 transform hover:scale-110 hover:shadow-glow"
              >
                <svg className="h-6 w-6 text-secondary-300 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in-up animate-delay-200">
            <h4 className="text-xl font-semibold mb-6 text-white flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-primary-500 to-accent-500 rounded-full mr-3"></span>
              Quick Links
            </h4>
            <ul className="space-y-4">
              {[
                { to: "/dashboard", label: "Dashboard" },
                { to: "/trips", label: "My Trips" },
                { to: "/city-search", label: "Explore Cities" },
                { to: "/activity-search", label: "Find Activities" }
              ].map((link, index) => (
                <li key={index} className="animate-fade-in-left" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                  <Link 
                    to={link.to} 
                    className="text-secondary-300 hover:text-white transition-all duration-300 flex items-center group hover:translate-x-1"
                  >
                    <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div className="animate-fade-in-up animate-delay-400">
            <h4 className="text-xl font-semibold mb-6 text-white flex items-center">
              <span className="w-1 h-6 bg-gradient-to-b from-accent-500 to-primary-500 rounded-full mr-3"></span>
              Legal & Support
            </h4>
            <ul className="space-y-4">
              {[
                { to: "/terms", label: "Terms & Conditions" },
                { to: "/privacy", label: "Privacy Policy" },
                { href: "mailto:somu8608@gmail.com", label: "Contact Support", isMail: true }
              ].map((link, index) => (
                <li key={index} className="animate-fade-in-left" style={{ animationDelay: `${(index + 1) * 100}ms` }}>
                  {link.isMail ? (
                    <a 
                      href={link.href}
                      className="text-secondary-300 hover:text-white transition-all duration-300 flex items-center group hover:translate-x-1"
                    >
                      <span className="w-2 h-2 bg-accent-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                      {link.label}
                    </a>
                  ) : (
                    <Link 
                      to={link.to} 
                      className="text-secondary-300 hover:text-white transition-all duration-300 flex items-center group hover:translate-x-1"
                    >
                      <span className="w-2 h-2 bg-accent-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm animate-fade-in-up animate-delay-600">
              © {currentYear} GlobeTrotter. All rights reserved.
            </p>
          
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
