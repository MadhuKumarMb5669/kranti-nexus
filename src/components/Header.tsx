import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  isDarkMode,
  toggleDarkMode
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor window scrolling to change navigation styling dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'About Us', id: 'about' },
    { label: 'Careers', id: 'careers' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    // Smooth scroll to top of the page smoothly so components transition elegantly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isDarkMode
            ? 'bg-[#0B132B]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-[#1E3A8A]/50'
            : 'bg-white/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.06)] border-b border-gray-100'
          : 'bg-transparent border-b border-transparent'
      }`}
      id="kranti-nexus-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand Text */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer" 
            onClick={() => handleNavClick('home')} 
            id="header-logo-wrapper"
          >
            <BrandLogo size={42} showText={true} theme={isDarkMode ? 'dark' : 'light'} />
          </motion.div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-navigation-bar">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg font-sans text-sm font-semibold transition-all duration-300 relative group overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 ${
                  activeTab === item.id
                    ? 'text-[#0057FF]'
                    : isDarkMode
                    ? 'text-gray-300 hover:text-white hover:bg-[#111C40]'
                    : 'text-gray-700 hover:text-[#0057FF] hover:bg-gray-50'
                }`}
                id={`nav-item-btn-${item.id}`}
              >
                <span className="relative z-10">{item.label}</span>
                {/* Active Indicator Underline Bar with shared layout animation */}
                {activeTab === item.id && (
                  <motion.span
                    layoutId="activeHeaderTabUnderline"
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#0057FF] rounded-full z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    id={`active-bar-${item.id}`}
                  />
                )}
                {/* Hover animation slide line for inactive ones */}
                {activeTab !== item.id && (
                  <span
                    className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#00D4FF] rounded-full transition-all duration-300 group-hover:w-1/2 group-hover:left-1/4"
                    id={`hover-bar-${item.id}`}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action Center (Mode Toggle + Active Action Badge) */}
          <div className="hidden md:flex items-center gap-4" id="header-actions">
            {/* Dark Mode Switcher */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/50 text-[#00D4FF] hover:bg-[#1C2A5C]'
                  : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
              title="Toggle theme view"
              id="desktop-darkmode-toggle"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* Premium CTA CTA Badge */}
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNavClick('contact')}
              className="bg-[#0057FF] text-white font-sans text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl hover:bg-[#0047DD] shadow-[0_4px_14px_rgba(0,87,255,0.3)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2"
              id="header-cta-button"
            >
              Get Consultation
            </motion.button>
          </div>

          {/* Mobile Right Controls: Hamburger & Mode Toggle */}
          <div className="flex md:hidden items-center gap-3" id="mobile-controls">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/50 text-[#00D4FF]'
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
              title="Toggle theme view"
              id="mobile-darkmode-toggle"
            >
              {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 transition-all duration-300 ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/50 text-gray-300'
                  : 'bg-gray-50 border-gray-200 text-gray-700'
              }`}
              id="mobile-hamburger-btn"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Slide-out Nav with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`md:hidden overflow-hidden ${
              isDarkMode
                ? 'bg-[#0B132B] border-[#1E3A8A]/50 border-t'
                : 'bg-white border-gray-100 border-t'
            }`}
            id="mobile-navigation-drawer"
          >
            <div className="px-4 py-4 space-y-1.5 shadow-inner">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-lg font-sans text-sm font-semibold transition-all duration-200 flex justify-between items-center ${
                    activeTab === item.id
                      ? 'bg-[#0057FF]/10 text-[#0057FF]'
                      : isDarkMode
                      ? 'text-gray-300 hover:bg-[#111C40] hover:text-white'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-[#0057FF]'
                  }`}
                  id={`mobile-nav-item-${item.id}`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0057FF]" id={`mobile-nav-dot-${item.id}`} />
                  )}
                </button>
              ))}
              <div className="pt-3" id="mobile-drawer-cta">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full bg-[#0057FF] text-white text-center font-sans text-xs font-bold uppercase tracking-wider py-4 rounded-xl hover:bg-[#0047DD] transition-all duration-300 font-semibold"
                  id="mobile-drawer-cta-btn"
                >
                  Get Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
