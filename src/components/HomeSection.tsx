import React, { useState } from 'react';
import { motion } from 'motion/react';
import { servicesData } from '../data';
import { 
  ArrowRight, CheckCircle, Briefcase, Globe, Code2, TrendingUp, 
  Calendar, Sparkles, Users, Phone, MessageSquare, MapPin, 
  Clock, Plus, Minus, Info, ChevronUp, ChevronDown, Laptop, 
  Layers, Zap, ShieldCheck, Star, Mail
} from 'lucide-react';

interface HomeSectionProps {
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
}

export default function HomeSection({ setActiveTab, isDarkMode }: HomeSectionProps) {
  // Accordion active keys
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({
    'web-dev': true,
    'soft-dev': true,
    'digi-marketing': true,
    'corp-events': true
  });

  // Render icons dynamically
  const getServiceIcon = (id: string, size = 24) => {
    switch (id) {
      case 'web-dev':
        return <Globe className="text-[#0057FF]" size={size} />;
      case 'soft-dev':
        return <Code2 className="text-[#0057FF]" size={size} />;
      case 'digi-marketing':
        return <TrendingUp className="text-[#0057FF]" size={size} />;
      case 'corp-events':
        return <Calendar className="text-[#0057FF]" size={size} />;
      case 'brand-activations':
        return <Sparkles className="text-[#0057FF]" size={size} />;
      case 'promoter-staffing':
        return <Users className="text-[#0057FF]" size={size} />;
      case 'biz-consulting':
        return <Briefcase className="text-[#0057FF]" size={size} />;
      default:
        return <Code2 className="text-[#0057FF]" size={size} />;
    }
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  const toggleServiceExpand = (id: string) => {
    setExpandedServices(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Direct actions
  const handleWhatsApp = () => {
    const templateMessage = encodeURIComponent(
      "Hello Kranti Nexus, I would like to consult about your professional web, software, or event promoter services in Bangalore."
    );
    window.open("https://api.whatsapp.com/send?phone=919743157440&text=" + templateMessage, "_blank", "referrerpolicy=no-referrer");
  };

  const handleCall = () => {
    window.location.href = "tel:+919743157440";
  };

  // Filter 3 main quick services to show first
  const quickServices = servicesData.filter(s => 
    s.id === 'web-dev' || s.id === 'soft-dev' || s.id === 'corp-events'
  );

  return (
    <div className="space-y-4 sm:space-y-12 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300" id="home-section-container">
      
      {/* 1. HERO SECTION (Responsive Split Grid Layout) */}
      <section 
        className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 relative overflow-hidden ${
          isDarkMode 
            ? 'bg-gradient-to-br from-[#111C40] via-[#0A122C] to-[#060B1E] border-[#1E3A8A]/40 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)]' 
            : 'bg-white border-[#D1D5DB] text-[#111827] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
        }`} 
        id="hero-segment"
      >
        {/* Glow ambient backgrounds */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#0057FF]/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#00D4FF]/10 blur-3xl pointer-events-none" />

        <div className="p-3 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-center relative z-10" id="hero-grid-container">
          
          {/* Hero Left Column (Main Information and CTA buttons) */}
          <div className="space-y-3 sm:space-y-6 text-center lg:text-left lg:col-span-7" id="hero-info-column">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400" id="hero-nexus-core-badge">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider font-bold">
                Enterprises Nexus Core • Live Server Active
              </span>
            </div>

            <h1 
              className={`font-display text-2xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight ${
                isDarkMode ? 'text-white' : 'text-[#111827]'
              }`} 
              id="hero-main-title"
            >
              Kranti <span className="text-[#0057FF]">Nexus</span>
            </h1>

            <p 
              className={`text-sm sm:text-lg md:text-xl font-sans tracking-tight font-medium max-w-xl mx-auto lg:mx-0 ${
                isDarkMode ? 'text-blue-300' : 'text-[#0057FF]'
              }`}
              id="hero-tagline"
            >
              Premium Web Engineering & Brand Activations Partner
            </p>

            <p className={`text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto lg:mx-0 ${isDarkMode ? 'text-gray-400' : 'text-[#374151]'}`}>
              We assemble robust, scalable enterprise software frameworks and coordinate flawless offline event executions with a network of verified local promoters across Karnataka.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2" id="hero-cta-group">
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('services')}
                className="w-full sm:w-auto bg-[#0057FF] hover:bg-[#0047DD] text-white font-sans text-xs font-bold uppercase tracking-wider py-3 sm:py-4 px-5 sm:px-6 rounded-xl shadow-[0_4px_16px_rgba(0,87,255,0.25)] hover:shadow-[0_6px_24px_rgba(0,87,255,0.35)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                id="hero-services-cta"
              >
                <span>Explore Services</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('contact')}
                className={`w-full sm:w-auto font-sans text-xs font-bold uppercase tracking-wider py-3 sm:py-4 px-5 sm:px-6 rounded-xl border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isDarkMode
                    ? 'border-slate-700 hover:bg-slate-800 text-white'
                    : 'border-[#D1D5DB] hover:bg-slate-50 text-[#374151] font-bold shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                }`}
                id="hero-contact-cta"
              >
                <span>Book Consultation</span>
              </motion.button>
            </div>
          </div>

          {/* Hero Right Column (Enterprises Nexus Core - Live Server + Glowing Shield logo) */}
          <div className="lg:col-span-5 w-full flex items-center justify-center animate-float" id="hero-brand-column">
            <div 
              className="aspect-auto sm:aspect-square w-full max-w-sm rounded-2xl sm:rounded-[2.5rem] p-4 sm:p-8 py-6 sm:py-8 border border-[#1E293B]/60 bg-[#060C1D] relative overflow-hidden flex flex-col justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.35)] select-none transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_25px_60px_rgba(0,212,255,0.22)] group"
              id="hero-brand-nexus-badge"
            >
              <style>{`
                @keyframes floatCard {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-10px); }
                }
                @keyframes breatheGlow {
                  0%, 100% { opacity: 0.25; transform: scale(1); }
                  50% { opacity: 0.55; transform: scale(1.08); }
                }
                @keyframes pulseNeon {
                  0%, 100% { box-shadow: 0 0 15px rgba(0, 212, 255, 0.25), inset 0 0 10px rgba(0, 212, 255, 0.05); }
                  50% { box-shadow: 0 0 35px rgba(0, 212, 255, 0.65), inset 0 0 18px rgba(0, 212, 255, 0.15); }
                }
                .animate-float {
                  animation: floatCard 6s ease-in-out infinite;
                }
                .animate-breathe {
                  animation: breatheGlow 3s ease-in-out infinite;
                }
                .animate-glow {
                  animation: pulseNeon 2.5s ease-in-out infinite;
                }
              `}</style>

              {/* Grid dots background pattern overlay */}
              <div 
                className="absolute inset-0 opacity-[0.22] pointer-events-none" 
                style={{ 
                  backgroundImage: 'radial-gradient(rgba(0, 212, 255, 0.2) 1.5px, transparent 1.5px)', 
                  backgroundSize: '16px 16px' 
                }} 
              />

              {/* Glowing decorative ambient orbs */}
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-cyan-500/10 blur-2xl pointer-events-none group-hover:bg-cyan-500/15 transition-all duration-500 animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />

              {/* Top Floating Badge */}
              <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1527]/90 border border-slate-800/80 backdrop-blur-md text-[9px] font-mono uppercase tracking-widest text-slate-450 font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-450 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500 shadow-[0_0_8px_#00D4FF]"></span>
                </span>
                <span>Live Server Uptime</span>
              </div>

              {/* Glowing Center Shield Element */}
              <div className="relative flex items-center justify-center my-auto pt-6 transition-transform duration-500 group-hover:scale-105" id="brand-shield-wrapper">
                {/* Ambient dynamic radial backdrop */}
                <div className="absolute w-36 h-36 rounded-full bg-cyan-500/5 blur-3xl group-hover:bg-cyan-500/15 transition-all duration-500 animate-breathe" />
                
                {/* Rounded futuristic shield-like frame */}
                <div className="relative w-36 h-36 rounded-3xl border border-cyan-500/25 bg-[#030712]/75 backdrop-blur-md flex items-center justify-center animate-glow">
                  {/* Highly polished futuristic SVG Shield */}
                  <svg
                    width="84"
                    height="84"
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="drop-shadow-[0_0_15px_rgba(0,212,255,0.45)]"
                  >
                    {/* Outer Neon Shield Contour */}
                    <path
                      d="M50 15 L80 25 C80 25 83 60 72 75 C61 90 50 93 50 93 C50 93 39 90 28 75 C17 60 20 25 20 25 L50 15 Z"
                      stroke="#00D4FF"
                      strokeWidth="3.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="#020817"
                    />
                    {/* Secondary accent inner contour */}
                    <path
                      d="M50 18 L76 27 C76 27 79 58 69 72 C59 86 50 89 50 89 C50 89 41 86 31 72 C21 58 24 27 24 27 L50 18 Z"
                      stroke="#0057FF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.85"
                    />

                    {/* Shield Center emblem with stylized letter 'K' */}
                    <g transform="translate(50, 52) scale(0.85)">
                      <circle cx="0" cy="0" r="15" fill="#0057FF" opacity="0.2" className="animate-pulse" />
                      <circle cx="0" cy="0" r="11" fill="#020617" stroke="#00D4FF" strokeWidth="2" />
                      {/* Stylized white K glyph */}
                      <path
                        d="M-3.5 -5 V5 M-3.5 0 L2.2 -5 M-1 1.2 L2.8 5"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Text Area */}
              <div className="text-center space-y-1 w-full mt-2" id="brand-nexus-text">
                <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white leading-tight">
                  Enterprise Nexus Core
                </h3>
                <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-medium">
                  Latter Stage V14.9 Ready
                </p>
              </div>

              {/* Bottom Floating Badge */}
              <div className="absolute bottom-6 right-6 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0D1527]/90 border border-slate-800/80 backdrop-blur-md text-[9px] font-mono tracking-wide text-slate-400 font-semibold">
                <Star size={10} className="text-amber-400 fill-amber-400" />
                <span>NPS score 9.8 / 10</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED SERVICES (Responsive Grid layout - 1 col on mobile, 2 on tablet, 3 on desktop) */}
      <section className="space-y-4 sm:space-y-6" id="quick-services-segment">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 px-1" id="quick-services-header">
          <div>
            <h2 className={`font-display text-2xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
              Our Core High-Yield Pillars
            </h2>
            <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-[#6B7280]'}`}>
              Explore our primary operational specialties engineered for modern organizations.
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('services')} 
            className="text-xs text-[#0057FF] font-bold flex items-center gap-1 hover:underline self-start sm:self-center bg-[#0057FF]/5 dark:bg-[#0057FF]/15 px-3 py-1.5 rounded-lg border border-[#0057FF]/10"
          >
            <span>See All 7 Services</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="quick-services-grid">
          {quickServices.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ 
                y: -6,
                scale: 1.01,
                boxShadow: isDarkMode 
                  ? "0 20px 30px -10px rgba(0, 87, 255, 0.15)" 
                  : "0 12px 30px rgba(0, 0, 0, 0.10)"
              }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                setActiveTab('services');
                setTimeout(() => {
                  const el = document.getElementById(`service-card-${service.id}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
              }}
              className={`p-4 sm:p-6 rounded-2xl border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white hover:bg-[#152353]'
                  : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
              }`}
              id={`quick-service-card-${service.id}`}
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#0057FF]/10 flex items-center justify-center">
                  {getServiceIcon(service.id, 22)}
                </div>
                <div>
                  <h3 className={`font-display font-extrabold text-sm sm:text-base tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>
                    {service.id === 'corp-events' ? 'Event & Staffing' : service.title}
                  </h3>
                  <p className={`text-xs mt-1.5 sm:mt-2 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#4B5563]'}`}>
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-slate-100 dark:border-slate-800/80 text-[11px] sm:text-xs font-bold text-[#0057FF] uppercase tracking-wider flex items-center justify-between">
                <span>Configure Practice</span>
                <ArrowRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED DEMO PROJECTS SECTION */}
      <section 
        className={`space-y-4 sm:space-y-6 p-3 sm:p-8 rounded-2xl sm:rounded-3xl border transition-all duration-300 relative ${
          isDarkMode 
            ? 'bg-[#111C40]/40 border-[#0057FF]/30 shadow-[0_0_30px_rgba(0,87,255,0.05)]' 
            : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
        }`}
        id="featured-demo-projects-segment"
      >
        <div className="px-1" id="featured-projects-header">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[10px] font-mono tracking-widest text-[#0057FF] dark:text-[#38BDF8] font-black uppercase bg-[#0057FF]/10 px-3 py-1 rounded-full inline-block border border-[#0057FF]/10">
              Showcase Ecosystem
            </span>
            <span className="text-[10px] font-mono tracking-widest text-emerald-500 dark:text-emerald-400 font-black uppercase bg-emerald-500/10 px-3 py-1 rounded-full inline-flex items-center gap-1.5 animate-pulse border border-emerald-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
              Live Showcase
            </span>
          </div>
          <div className="relative inline-block mb-1" id="featured-projects-title-container">
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-[#0057FF]/25 to-[#00D4FF]/25 blur-xl opacity-90 dark:opacity-60 pointer-events-none" />
            <h2 className={`relative font-display text-3xl sm:text-4xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'} leading-none`}>
              Featured <span className="text-[#0057FF] dark:text-[#00D4FF] relative z-10 px-1 inline-block">
                Demo Projects
                <span className="absolute bottom-[-4px] left-0 w-full h-[3px] bg-gradient-to-r from-[#0057FF] to-[#00D4FF] rounded-full"></span>
              </span>
            </h2>
          </div>
          <p className={`text-xs mt-1 max-w-3xl leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-[#374151]'}`}>
            Explore our showcase projects demonstrating web development, business solutions, healthcare systems, education platforms, e-commerce solutions, and modern digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="demo-projects-grid">
          {[
            {
              id: 'kranti-university',
              name: 'Kranti University',
              category: 'Education Management System',
              description: 'A modern university portal with Student, Teacher, and Administration modules designed to simplify academic management and communication.',
              icon: <Laptop className="text-[#0057FF]" size={26} />,
              features: [
                'Student Login Portal',
                'Teacher Login Portal',
                'Admin Department Portal',
                'Attendance Management',
                'Academic Dashboard',
                'University Information System'
              ],
              link: 'https://kranti-university.vercel.app/'
            },
            {
              id: 'kranti-mart',
              name: 'Kranti Mart',
              category: 'E-Commerce Platform',
              description: 'A complete online shopping platform with customer management, product catalog, order tracking, secure checkout, and administration capabilities.',
              icon: <Globe className="text-[#0057FF]" size={26} />,
              features: [
                'Customer Portal',
                'Product Management',
                'Shopping Cart',
                'Order Tracking',
                'Admin Dashboard',
                'Mobile Friendly Experience'
              ],
              link: 'https://kranti-mart.vercel.app/'
            },
            {
              id: 'royal-spice-restaurant',
              name: 'Royal Spice Restaurant',
              category: 'Restaurant Website',
              description: 'A modern restaurant platform featuring menu browsing, reservations, online ordering, customer dashboards, reviews, offers, and restaurant administration tools.',
              icon: <Layers className="text-[#0057FF]" size={26} />,
              features: [
                'Online Table Reservation',
                'Digital Menu',
                'Customer Dashboard',
                'Admin Panel',
                'Restaurant Gallery',
                'Contact & Location Integration'
              ],
              link: 'https://royal-spice-restaurant-omega.vercel.app/'
            },
            {
              id: 'medicare-hospital-portal',
              name: 'Medicare Hospital Portal',
              category: 'Healthcare Management System',
              description: 'A comprehensive healthcare and hospital management platform designed to streamline patient care, appointment scheduling, medical records, doctor management, and hospital administration.',
              icon: <ShieldCheck className="text-[#0057FF]" size={26} />,
              features: [
                'Patient Registration',
                'Appointment Booking System',
                'Doctor Management Portal',
                'Electronic Medical Records',
                'Hospital Administration Dashboard',
                'Secure Healthcare Management'
              ],
              link: 'https://medicare-hospital-portal-cr03jmpf1.vercel.app/'
            }
          ].map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ 
                y: -6,
                scale: 1.01,
                boxShadow: isDarkMode 
                  ? "0 20px 30px -10px rgba(0, 87, 255, 0.15)" 
                  : "0 12px 30px rgba(0, 0, 0, 0.10)"
              }}
              whileTap={{ scale: 0.99 }}
              className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between transform-gpu ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white hover:bg-[#152353]'
                  : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
              }`}
              id={`project-card-${project.id}`}
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#0057FF]/10 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase text-[#0057FF] bg-[#0057FF]/10 px-2 py-0.5 rounded border border-[#0057FF]/10">
                    {project.category}
                  </span>
                </div>
                <div>
                  <h3 className={`font-display font-extrabold text-base sm:text-lg tracking-tight leading-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>
                    {project.name}
                  </h3>
                  <p className={`text-xs mt-1.5 sm:mt-2 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#4B5563]'}`}>
                    {project.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-3 sm:pt-4 border-t border-[#D1D5DB]/60 dark:border-slate-800/50">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className={`flex items-center gap-1.5 text-xs ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      <span className="text-emerald-500 font-bold shrink-0">✓</span>
                      <span className="leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 sm:pt-4 mt-4 sm:mt-6 border-t border-[#D1D5DB]/60 dark:border-slate-800/80">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#0057FF] hover:bg-[#0047DD] text-white py-2.5 sm:py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,87,255,0.15)] hover:shadow-[0_4px_16px_rgba(0,87,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2"
                >
                  <span>View Demo</span>
                  <ArrowRight size={12} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INSTANT CONNECT SECTION */}
      <section 
        className={`p-3 sm:p-10 rounded-2xl sm:rounded-3xl border transition-all duration-300 relative overflow-hidden ${
          isDarkMode 
            ? 'bg-gradient-to-r from-[#111C40] via-[#0D183B] to-[#111C40] border-[#1E3A8A]/30 text-white shadow-[0_10px_30px_rgba(0,87,255,0.05)]' 
            : 'bg-white border-[#D1D5DB] text-[#111827] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
        }`}
        id="instant-connect-conversion-segment"
      >
        <div className="absolute -right-10 -bottom-10 opacity-5 dark:opacity-10 text-[#0057FF] pointer-events-none">
          <Phone size={200} />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="instant-connect-layout-grid">
          {/* Left Column: Context, Features */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="space-y-1 sm:space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-[#0057FF] dark:text-[#38BDF8] font-black uppercase bg-[#0057FF]/10 px-3 py-1 rounded-full inline-block border border-[#0057FF]/10">
                Instant Connect
              </span>
              <h3 className={`font-display font-black text-xl sm:text-3xl tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                Initiate Free Corporate Consultation
              </h3>
            </div>
            
            <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
              If visitors are impressed by the demo projects, they should be able to instantly connect with the Kranti Nexus team for a free consultation to discuss website development, business applications, and custom digital solutions.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-1.5 sm:pt-2" id="instant-connect-features-list">
              {[
                'Fast response support',
                'Free project consultation',
                'Business requirement discussion',
                'Custom website development guidance',
                'Direct communication with Kranti Nexus team'
              ].map((point, idx) => (
                <div key={idx} className={`flex items-center gap-2.5 text-xs ${isDarkMode ? 'text-gray-255' : 'text-[#374151]'}`}>
                  <span className="text-emerald-500 font-bold text-sm shrink-0">✓</span>
                  <span className="leading-tight">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: CTA Box */}
          <div className="lg:col-span-5">
            <div 
              className={`p-4 sm:p-6 rounded-2xl border ${
                isDarkMode 
                  ? 'bg-slate-950/40 border-slate-800/80' 
                  : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-sm'
              }`}
              id="instant-connect-cta-box"
            >
              <h4 className="font-display font-bold text-xs tracking-wider uppercase text-gray-400 dark:text-gray-400 mb-3 sm:mb-4">
                Establish Direct Contact
              </h4>
              <div className="space-y-2.5 sm:space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCall}
                  className="w-full bg-[#0057FF] hover:bg-[#0047DD] text-white py-3 sm:py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,87,255,0.15)] hover:shadow-[0_4px_16px_rgba(0,87,255,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2"
                  id="cta-call-btn"
                >
                  <Phone size={14} className="animate-pulse" />
                  <span>Call Now / Get Free Consultation</span>
                </motion.button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <a
                    href="mailto:krantinexus.in@gmail.com"
                    className={`py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 border transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 ${
                      isDarkMode 
                        ? 'border-slate-800 hover:bg-slate-900 text-gray-300' 
                        : 'border-[#D1D5DB] hover:bg-slate-100 text-[#374151] font-bold shadow-sm'
                    }`}
                  >
                    <Mail size={14} />
                    <span>Email Us</span>
                  </a>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsApp}
                    className="bg-[#25D366] hover:bg-[#20ba54] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp</span>
                  </motion.button>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-center">
                <p className="text-[10px] font-mono text-gray-400 dark:text-gray-500">
                  Direct Desk: +91 9743157440 <br />
                  Sourcing Box: krantinexus.in@gmail.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EVENT MANAGEMENT SECTION (Premium Responsive Structured Cards Section) */}
      <section 
        className={`p-3 sm:p-10 rounded-2xl sm:rounded-3xl border transition-all duration-300 relative overflow-hidden ${
          isDarkMode 
            ? 'bg-gradient-to-r from-[#111C40] via-[#0D183B] to-[#111C40] border-[#1E3A8A]/30 text-white' 
            : 'bg-[#F1F5F9] border-[#D1D5DB] text-[#111827] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
        }`}
        id="event-management-spot"
      >
        <div className="absolute -right-10 -bottom-10 opacity-5 dark:opacity-10 text-[#0057FF] pointer-events-none">
          <Sparkles size={200} />
        </div>

        <div className="relative z-10 space-y-4 sm:space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1 sm:space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-[#0057FF] dark:text-[#38BDF8] font-black uppercase bg-[#0057FF]/10 px-3 py-1 rounded-full inline-block border border-[#0057FF]/10">
                Operations Sourcing & Coordination
              </span>
              <h3 className={`font-display font-black text-xl sm:text-3xl tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
                Event Management & Brand Promotion Services
              </h3>
            </div>
            
            <button
              onClick={handleWhatsApp}
              className="px-5 py-3 bg-[#25D366] hover:bg-[#20ba54] text-white text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 self-start transition-all duration-300 active:scale-95 shadow-sm"
            >
              <MessageSquare size={14} />
              <span>Sourcing Desk</span>
            </button>
          </div>
          
          <p className={`text-xs sm:text-sm leading-relaxed max-w-4xl ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
            We provide absolute end-to-end event execution, field brand promotions, and vetted event staffing across all commercial zones in Bengaluru. Maximize spatial impact, eliminate supplier coordination friction, and secure top talent.
          </p>

          {/* Cards Subgrid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
            {[
              { title: 'Corporate Events', desc: 'SLA-backed execution of corporate conferences, executive retreats, and annual meetings.' },
              { title: 'College Functions', desc: 'High-energy cultural fests, dynamic technical symposiums, and college concert programs.' },
              { title: 'Product Launches', desc: 'High-impact launch activations, physical demos, and premium crowd coordination.' },
              { title: 'Brand Promotions', desc: 'Turnkey roadshows, visual display setups, and strategic consumer acquisitions.' },
              { title: 'Workforce Supply', desc: 'Elite bilingual promoter hostesses, verified field supervisors, and event crew.' }
            ].map((event, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-xl border ${
                  isDarkMode 
                    ? 'bg-slate-950/40 border-slate-800/60 text-white' 
                    : 'bg-white border-[#D1D5DB] text-[#374151] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                }`}
              >
                <div className="w-2 h-2 rounded-full bg-[#0057FF] mb-3" />
                <h4 className={`font-bold text-xs tracking-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>{event.title}</h4>
                <p className={`text-[10px] mt-1 leading-normal ${isDarkMode ? 'text-gray-400' : 'text-[#4B5563]'}`}>{event.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-[#D1D5DB] dark:border-slate-900/50 flex flex-col sm:flex-row items-center gap-3 text-xs text-gray-550 dark:text-gray-300">
            <span className="text-xl">⚡</span>
            <div className={`${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
              <strong className="text-[#0057FF] font-semibold dark:text-blue-400">Bengaluru Ready Advantage:</strong> We maintain a compiled roster of 320+ pre-screened promoters, bilingual hostesses, and reliable field supervisors for prompt dispatch.
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPANDABLE SECTION (ACCORDION STYLE - Optimized for Desktop with wide Grid layouts) */}
      <section className="space-y-3 sm:space-y-4" id="expandable-accordion-segment">
        <div className="px-1">
          <h2 className={`font-display text-xl sm:text-2xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Explore Kranti Nexus Desk
          </h2>
          <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-[#6B7280]'}`}>
            Understand our governing values, full client deliverables directory, and logistical hours.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4" id="accordion-group">
          
          {/* Accordion 1: Full Services Detail */}
          <div 
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              activeAccordion === 'services'
                ? isDarkMode ? 'bg-[#152353]/90 border-[#00D4FF]' : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                : isDarkMode ? 'bg-[#111C40]/60 border-[#1E3A8A]/30' : 'bg-white border-[#D1D5DB] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.10)]'
            }`}
            id="accordion-services"
          >
            <button
              onClick={() => toggleAccordion('services')}
              className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center focus:outline-none transition-colors"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Briefcase size={18} className="text-[#0057FF]" />
                <span className={`font-display font-bold text-xs sm:text-sm tracking-wider uppercase ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>
                  Full Service Directory (All Practices)
                </span>
              </div>
              <span className="text-gray-400">
                {activeAccordion === 'services' ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <div 
              className={`transition-all duration-300 overflow-hidden ${
                activeAccordion === 'services' ? 'max-h-[2500px] border-t border-[#D1D5DB] dark:border-slate-800/80 p-4 sm:p-6 space-y-3 sm:space-y-4' : 'max-h-0'
              }`}
            >
              <p className={`text-xs ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                Select from our complete service suites below. Each is backed by strict SLAs:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {servicesData.filter(s => ['web-dev', 'soft-dev', 'digi-marketing', 'corp-events'].includes(s.id)).map((s) => {
                  const isSExpanded = !!expandedServices[s.id];
                  return (
                    <div 
                      key={s.id} 
                      className={`p-4 rounded-xl border transition-all ${
                        isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                      }`}
                    >
                      <div 
                        onClick={() => toggleServiceExpand(s.id)}
                        className="flex justify-between items-center cursor-pointer select-none"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#0057FF]/5 flex items-center justify-center">
                            {getServiceIcon(s.id, 18)}
                          </div>
                          <span className={`text-xs font-bold ${isDarkMode ? 'text-slate-100' : 'text-[#111827]'}`}>{s.title}</span>
                        </div>
                        <span className="text-gray-400">
                          {isSExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </span>
                      </div>

                      {isSExpanded && (
                        <div className="mt-3 pt-3 border-t border-[#D1D5DB] dark:border-slate-800 text-xs space-y-3 text-gray-400 dark:text-gray-300 animate-fade-in">
                          <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>{s.fullDescription}</p>
                          <div className="space-y-1.5 pt-1">
                            <span className="font-bold text-[#0057FF] text-[10px] uppercase tracking-wider block">Key Deliverables:</span>
                            {s.benefits.map((b, bIdx) => (
                              <div key={bIdx} className={`flex items-start gap-1.5 text-[11px] ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                                <span className="text-emerald-500 shrink-0">✓</span>
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Accordion 2: About Company & Backstory */}
          <div 
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              activeAccordion === 'about'
                ? isDarkMode ? 'bg-[#152353]/90 border-[#00D4FF]' : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                : isDarkMode ? 'bg-[#111C40]/60 border-[#1E3A8A]/30' : 'bg-white border-[#D1D5DB] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.10)]'
            }`}
            id="accordion-about"
          >
            <button
              onClick={() => toggleAccordion('about')}
              className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center focus:outline-none transition-colors"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Info size={18} className="text-[#0057FF]" />
                <span className={`font-display font-bold text-xs sm:text-sm tracking-wider uppercase ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>
                  Company Backstory & Mission
                </span>
              </div>
              <span className="text-gray-400">
                {activeAccordion === 'about' ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <div 
              className={`transition-all duration-300 overflow-hidden ${
                activeAccordion === 'about' ? 'max-h-[800px] border-t border-[#D1D5DB] dark:border-slate-800/80 p-4 sm:p-6 space-y-3 sm:space-y-4' : 'max-h-0'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`space-y-3 text-xs leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                  <p>
                    <strong>"Kranti"</strong> stands for absolute revolution. We realized that enterprise managers faced heavy friction attempting to coordinate distinct software agencies, marketing advisors, and staffing vendors.
                  </p>
                  <p>
                    We consolidated these specialized roles. Under one corporate SLA, we write robust TypeScript platforms, layout high-impact funnels, fabric exhibit structures, and coordinate pre-vetted local promoters for seamless execution.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#0057FF]/5 border border-[#0057FF]/10 space-y-3 text-xs">
                  <h4 className="font-bold text-[#0057FF] uppercase tracking-wider">Our Governing Mission:</h4>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                    To eliminate vendor fragmentation, secure database frameworks, and provide elite workforce staffing channels that protect client investments and yield consistent results.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion 3: Contact Info & Support Hours */}
          <div 
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              activeAccordion === 'contact'
                ? isDarkMode ? 'bg-[#152353]/90 border-[#00D4FF]' : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                : isDarkMode ? 'bg-[#111C40]/60 border-[#1E3A8A]/30' : 'bg-white border-[#D1D5DB] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.10)]'
            }`}
            id="accordion-contact"
          >
            <button
              onClick={() => toggleAccordion('contact')}
              className="w-full text-left px-4 sm:px-6 py-4 sm:py-5 flex justify-between items-center focus:outline-none transition-colors"
            >
              <div className="flex items-center gap-2.5 sm:gap-3">
                <Clock size={18} className="text-[#0057FF]" />
                <span className={`font-display font-bold text-xs sm:text-sm tracking-wider uppercase ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>
                  Consulting Hours & HQ Info
                </span>
              </div>
              <span className="text-gray-400">
                {activeAccordion === 'contact' ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <div 
              className={`transition-all duration-300 overflow-hidden ${
                activeAccordion === 'contact' ? 'max-h-[600px] border-t border-[#D1D5DB] dark:border-slate-800/80 p-4 sm:p-6 space-y-3 sm:space-y-4' : 'max-h-0'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="contact-info-list">
                <div className="flex items-start gap-3.5">
                  <MapPin size={20} className="text-[#0057FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>Bengaluru Headquarters</h4>
                    <p className={`text-xs mt-1 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      Maruti Layout, Dasarahalli, Hebbala,<br />
                      Bangalore, Karnataka, India - 560024
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock size={20} className="text-[#0057FF] shrink-0 mt-0.5" />
                  <div>
                    <h4 className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>Consulting Timetable</h4>
                    <p className={`text-xs mt-1 ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                      Monday - Saturday: 09:30 AM - 06:30 PM <br />
                      <span className="text-rose-500 font-bold uppercase text-[10px] mt-1 block">Sunday: Emergency Support Active</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. CONTACT QUICK ACCESS (High Contrast Call & WhatsApp buttons) */}
      <section 
        className={`p-3 sm:p-10 rounded-2xl sm:rounded-3xl border text-center space-y-4 sm:space-y-6 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#111C40] to-[#060C1C] border-[#1E3A8A]/40' 
            : 'bg-[#F8FAFC] border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
        }`}
        id="contact-quick-access"
      >
        <div className="space-y-1 sm:space-y-2 max-w-xl mx-auto">
          <span className="text-[10px] font-mono tracking-widest text-[#0057FF] dark:text-[#38BDF8] font-black uppercase">
            Instant Connect
          </span>
          <h3 className={`font-display font-black text-lg sm:text-2xl ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Initiate Free Corporate Consultation
          </h3>
          <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
            Our specialized consulting division typically reviews and responds within 4 operational hours. Speak directly with our Bengaluru dispatch and software coordination desks.
          </p>
        </div>

        {/* Big high contrast buttons for quick phone/WhatsApp access */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto" id="quick-connect-cta-row">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCall}
            className="w-full bg-[#0057FF] hover:bg-[#0047DD] text-white py-3 sm:py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_16px_rgba(0,87,255,0.25)] cursor-pointer"
            id="call-instant-btn"
          >
            <Phone size={14} className="animate-pulse" />
            <span>Call +91 9743157440</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsApp}
            className="w-full bg-[#25D366] hover:bg-[#20ba54] text-white py-3 sm:py-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_16px_rgba(37,211,102,0.25)] cursor-pointer"
            id="whatsapp-instant-btn"
          >
            <MessageSquare size={14} />
            <span>WhatsApp Advising</span>
          </motion.button>
        </div>

        <div className="pt-4 border-t border-gray-100 dark:border-gray-900/60 text-center">
          <p className="text-[10px] font-mono text-gray-400">
            Bengaluru Sourcing Hub • <a href="mailto:krantinexus.in@gmail.com" className="hover:text-[#0057FF] transition-colors hover:underline">krantinexus.in@gmail.com</a> • +91 9743157440
          </p>
        </div>
      </section>

    </div>
  );
}
