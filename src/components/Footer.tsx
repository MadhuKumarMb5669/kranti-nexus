import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, ShieldCheck, ArrowRight, Search, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
}

export default function Footer({ setActiveTab, isDarkMode }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFeedback, setSearchFeedback] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      // Secure state simulation; in full production it triggers server webhook
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchFeedback(`Redirecting query info: "${searchQuery}" to consulting database...`);
      setTimeout(() => {
        setSearchFeedback('');
        setSearchQuery('');
      }, 4000);
    }
  };

  const quickLinks = [
    { label: 'Website Development', id: 'services' },
    { label: 'Software Development', id: 'services' },
    { label: 'Digital Marketing', id: 'services' },
    { label: 'Exhibition & Backdrops', id: 'portfolio' },
    { label: 'Founder Story', id: 'about' },
    { label: 'Active Careers', id: 'careers' }
  ];

  const companyLinks = [
    { label: 'Company Home', id: 'home' },
    { label: 'Service Catalog', id: 'services' },
    { label: 'Product Portfolio', id: 'portfolio' },
    { label: 'About Nexus Group', id: 'about' },
    { label: 'Professional Process', id: 'home' }, // can anchor to process
    { label: 'Get in Touch', id: 'contact' }
  ];

  const socialLinks = [
    { label: 'LinkedIn', url: 'https://linkedin.com/company/kranti-nexus', icon: 'Linkedin' },
    { label: 'WhatsApp', url: 'https://wa.me/919743157440', icon: 'MessageCircle' },
    { label: 'Facebook', url: 'https://facebook.com/kranti.nexus', icon: 'Facebook' },
    { label: 'Instagram', url: 'https://instagram.com/kranti_nexus', icon: 'Instagram' }
  ];

  return (
    <footer
      className={`relative pt-20 pb-8 overflow-hidden transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#060C1C] text-gray-400 border-t border-[#1E3A8A]/30'
          : 'bg-slate-900 text-gray-300 border-t border-slate-800'
      }`}
      id="kranti-nexus-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Segment: Newsletter & Smart Search Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pb-16 border-b border-gray-800" id="footer-top-segment">
          {/* Newsletter subscription form */}
          <div className="space-y-4" id="footer-newsletter-wrapper">
            <h3 className="font-display font-semibold text-xl text-white tracking-tight">
              Subscribe to Nexus Insights
            </h3>
            <p className="text-sm text-gray-400 max-w-md">
              Receive valuable intelligence briefs on tech scaling, localized marketing campaigns, and elite corporate event management. No spam. Unsubscribe anytime.
            </p>
            {isSubscribed ? (
              <div
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-5 py-3.5 rounded-xl text-sm flex items-center gap-3"
                id="newsletter-success-alert"
              >
                <ShieldCheck size={18} />
                <span>Secure subscription active! Welcome to our inner briefing queue.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md" id="newsletter-form">
                <input
                  type="email"
                  required
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-800/60 border border-gray-700 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0057FF] focus:border-transparent w-full transition-all"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="bg-[#0057FF] hover:bg-[#0047DD] text-white px-5 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 sm:shrink-0 transition-all shadow-[0_4px_12px_rgba(0,87,255,0.3)] w-full sm:w-auto"
                  id="newsletter-submit-btn"
                >
                  <span>Join Briefing</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>

          {/* Smart Enterprise Search Panel */}
          <div className="space-y-4" id="footer-search-ready-wrapper">
            <h3 className="font-display font-semibold text-xl text-white tracking-tight">
              Search Site Directory
            </h3>
            <p className="text-sm text-gray-400 max-w-md">
              Looking for a specific service or case study? Input your query below to navigate the Nexus directory instantly.
            </p>
            <form onSubmit={handleSearch} className="relative max-w-md" id="site-search-form">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g., brand activation, software audit..."
                className="bg-gray-800/40 border border-gray-700/80 text-white rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00D4FF] focus:border-transparent w-full transition-all"
                id="footer-search-input"
              />
              <Search className="absolute left-3.5 top-3.5 text-gray-400" size={16} />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-gray-700 hover:bg-gray-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-all"
                id="footer-search-submit-btn"
              >
                Find
              </button>
            </form>
            {searchFeedback && (
              <p className="text-xs text-[#00D4FF] font-mono animate-pulse" id="search-feedback-text">
                {searchFeedback}
              </p>
            )}
          </div>
        </div>

        {/* Middle Segment: Core Links & Contacts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16" id="footer-middle-segment">
          {/* Logo, tagline, and corporate overview */}
          <div className="space-y-5" id="footer-brand-column">
            <div className="space-y-1">
              <BrandLogo size={46} showText={true} theme="dark" glowEffect={true} />
              <div className="text-xs font-semibold tracking-wider text-slate-400 font-mono pl-1 uppercase">
                Technology • Marketing • Event Solutions
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Kranti Nexus is India's premium tech engineering and brand activations partner outfitting custom corporate systems and experiential platforms.
            </p>
            <div className="flex gap-3" id="social-badges-group">
              <a
                href="https://linkedin.com/company/kranti-nexus"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg bg-gray-850 hover:bg-[#0057FF] hover:text-white flex items-center justify-center transition-all duration-300"
                title="LinkedIn Page"
                id="social-li"
              >
                <Compass size={16} />
              </a>
              <a
                href="https://wa.me/919743157440"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-lg bg-gray-850 hover:bg-[#25D366] hover:text-white flex items-center justify-center transition-all duration-300 animate-pulse"
                title="WhatsApp Direct Line"
                id="social-wa"
              >
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Sitelink Column 1: Services & Products */}
          <div className="space-y-4" id="footer-quicklinks-column">
            <h4 className="font-display font-semibold text-white tracking-wider text-xs uppercase">
              Practice Area Focus
            </h4>
            <ul className="space-y-2.5 text-sm" id="quicklinks-list">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="text-gray-400 hover:text-white flex items-center gap-1 group transition-colors"
                    id={`f-ql-${idx}`}
                  >
                    <ArrowRight size={10} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#0057FF]" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitelink Column 2: Corporate Nav */}
          <div className="space-y-4" id="footer-company-column">
            <h4 className="font-display font-semibold text-white tracking-wider text-xs uppercase">
              Structure & Group
            </h4>
            <ul className="space-y-2.5 text-sm" id="companylinks-list">
              {companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="text-gray-400 hover:text-white flex items-center gap-1 group transition-colors"
                    id={`f-cl-${idx}`}
                  >
                    <ArrowRight size={10} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-[#00D4FF]" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitelink Column 3: Contacts */}
          <div className="space-y-4" id="footer-contacts-column">
            <h4 className="font-display font-semibold text-white tracking-wider text-xs uppercase">
              Corporate Headquarters
            </h4>
            <ul className="space-y-3.5 text-sm" id="contacts-list">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#0057FF] shrink-0 mt-0.5" />
                <span className="text-gray-400 leading-relaxed">
                  Maruti Layout, Dasarahalli, Hebbala, Bangalore, Karnataka, India - 560024
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#0057FF]" />
                <a href="tel:+919743157440" className="text-gray-400 hover:text-white transition-colors font-semibold tracking-wide">
                  +91 9743157440
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#0057FF]" />
                <a href="mailto:krantinexus.in@gmail.com" className="text-gray-400 hover:text-white transition-colors">
                  krantinexus.in@gmail.com
                </a>
              </li>
              <li className="pt-2 border-t border-gray-800 text-xs text-gray-500 font-mono">
                Operating: 09:30 AM - 06:30 PM (Mon - Sat)
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Base Footnotes */}
        <div className="border-t border-gray-800/80 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center gap-4" id="footer-base-footnotes">
          <p className="text-xs text-gray-500 font-sans">
            &copy; {new Date().getFullYear()} Kranti Nexus. All Rights Reserved. Designed for Enterprise Scale.
          </p>
          <div className="flex gap-6 text-xs text-gray-500" id="footer-legal-links">
            <a href="#privacy" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#terms" className="hover:text-gray-300">Terms of Service</a>
            <a href="#security" className="hover:text-gray-300">Security Parameters</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
