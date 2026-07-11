/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Home, Layers, Info, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

// Sub-sections
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('kranti_nexus_theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return true; // Default theme: DARK MODE on first load
  });

  // Sync isDarkMode with document element class to let Tailwind handle theme shifts
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      localStorage.setItem('kranti_nexus_theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      localStorage.setItem('kranti_nexus_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Helper to parse active screen
  const renderActiveSection = () => {
    switch (activeTab) {
      case 'home':
        return <HomeSection setActiveTab={setActiveTab} isDarkMode={isDarkMode} />;
      case 'services':
        return <ServicesSection isDarkMode={isDarkMode} />;
      case 'portfolio':
        return <PortfolioSection isDarkMode={isDarkMode} />;
      case 'about':
        return <AboutSection isDarkMode={isDarkMode} />;
      case 'careers':
        return <CareersSection isDarkMode={isDarkMode} />;
      case 'contact':
        return <ContactSection isDarkMode={isDarkMode} />;
      default:
        return <HomeSection setActiveTab={setActiveTab} isDarkMode={isDarkMode} />;
    }
  };

  const mobileBottomNavItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Layers },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleMobileNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-300 pb-16 md:pb-0 ${
        isDarkMode ? 'bg-[#0B132B] text-slate-100' : 'bg-slate-50/50 text-[#1A1A1A]'
      }`}
      id="kranti-nexus-app-root"
    >
      {/* 1. STICKY BRAND HEADER */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* 2. CORE LAYOUT VIEWS STAGE */}
      <main className="flex-grow py-6 sm:py-12 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="main-content-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            id="active-component-frame"
            className="w-full"
          >
            {renderActiveSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. MODERN ENTERPRISE FOOTER */}
      <Footer setActiveTab={setActiveTab} isDarkMode={isDarkMode} />

      {/* 4. FLOATING CHANNELS BACK TO TOP & WHATSAPP DOCK */}
      <FloatingButtons isDarkMode={isDarkMode} />

      {/* 5. APP-STYLE STICKY BOTTOM NAVIGATION BAR FOR MOBILE */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-50 md:hidden border-t backdrop-blur-lg px-4 py-2 transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-[#0B132B]/90 border-slate-800 text-slate-400' 
            : 'bg-white/95 border-slate-200/80 text-slate-600 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]'
        }`}
        id="app-bottom-navbar"
      >
        <div className="flex justify-around items-center max-w-md mx-auto" id="bottom-nav-row">
          {mobileBottomNavItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleMobileNavClick(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-200 relative ${
                  isActive 
                    ? 'text-[#0057FF] scale-105 font-bold' 
                    : 'text-gray-400 dark:text-gray-500 hover:text-gray-600'
                }`}
                id={`bottom-nav-btn-${item.id}`}
              >
                <div className={`p-1.5 rounded-xl transition-all duration-300 ${
                  isActive ? 'bg-[#0057FF]/10 text-[#0057FF]' : ''
                }`}>
                  <IconComponent size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className="text-[10px] font-sans tracking-wide mt-0.5">{item.label}</span>
                {isActive && (
                  <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-[#0057FF]" id={`bottom-dot-${item.id}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

