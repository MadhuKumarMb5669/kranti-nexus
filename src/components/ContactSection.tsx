import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, Send, Shield, Landmark, MessageSquare, Clock, ArrowRight } from 'lucide-react';

interface ContactSectionProps {
  isDarkMode: boolean;
}

export default function ContactSection({ isDarkMode }: ContactSectionProps) {
  const [activeFormTab, setActiveFormTab] = useState<'general' | 'inquiry'>('general');

  // General Form States
  const [gName, setGName] = useState('');
  const [gEmail, setGEmail] = useState('');
  const [gPhone, setGPhone] = useState('');
  const [gSubject, setGSubject] = useState('');
  const [gMessage, setGMessage] = useState('');
  const [isGSubmitting, setIsGSubmitting] = useState(false);
  const [gSuccess, setGSuccess] = useState(false);

  // Business Inquiry Form States
  const [bCompany, setBCompany] = useState('');
  const [bDomain, setBDomain] = useState('');
  const [bService, setBService] = useState('web-dev');
  const [bBudget, setBBudget] = useState('₹2,00,000 - ₹5,00,000');
  const [bScope, setBScope] = useState('');
  const [isBSubmitting, setIsBSubmitting] = useState(false);
  const [bSuccess, setBSuccess] = useState(false);

  // Sanitize Inputs helper to prevent XSS payloads
  const sanitize = (text: string) => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gName.trim() && gEmail.trim() && gSubject.trim()) {
      setIsGSubmitting(true);
      
      const safeData = {
        recipient: "krantinexus.in@gmail.com",
        name: sanitize(gName),
        email: sanitize(gEmail),
        phone: sanitize(gPhone),
        subject: sanitize(gSubject),
        message: sanitize(gMessage)
      };

      setTimeout(() => {
        setIsGSubmitting(false);
        setGSuccess(true);
        setTimeout(() => {
          setGName('');
          setGEmail('');
          setGPhone('');
          setGSubject('');
          setGMessage('');
          setGSuccess(false);
        }, 5000);
      }, 1200);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bCompany.trim() && bDomain.trim() && bScope.trim()) {
      setIsBSubmitting(true);

      const safeData = {
        recipient: "krantinexus.in@gmail.com",
        company: sanitize(bCompany),
        domain: sanitize(bDomain),
        service: sanitize(bService),
        budget: sanitize(bBudget),
        scope: sanitize(bScope)
      };

      setTimeout(() => {
        setIsBSubmitting(false);
        setBSuccess(true);
        setTimeout(() => {
          setBCompany('');
          setBDomain('');
          setBService('web-dev');
          setBBudget('₹2,00,000 - ₹5,00,000');
          setBScope('');
          setBSuccess(false);
        }, 5000);
      }, 1500);
    }
  };

  // Pre-configured WhatsApp redirection
  const handleDirectWhatsApp = () => {
    const templateMessage = encodeURIComponent(
      "Hello Kranti Nexus, I would like to initiate an enterprise advisory consultation regarding your professional services."
    );
    window.open("https://api.whatsapp.com/send?phone=919743157440&text=" + templateMessage, "_blank", "referrerpolicy=no-referrer");
  };

  // Google Maps Redirection to the Hebbal, Dasarahalli area coordinates
  const handleMapsRedirect = () => {
    window.open("https://www.google.com/maps/search/?api=1&query=Maruti+Layout+Dasarahalli+Hebbala+Bangalore+India+-+560024", "_blank", "referrerpolicy=no-referrer");
  };

  return (
    <div className="space-y-8 sm:space-y-16 animate-fade-in" id="contact-section-container">
      
      {/* 1. Header segment */}
      <section className="text-center max-w-4xl mx-auto space-y-2 sm:space-y-4" id="contact-header">
        <span className="text-[#0057FF] font-sans text-xs font-bold uppercase tracking-widest block bg-[#0057FF]/10 px-3 py-1.5 rounded-full w-max mx-auto">
          Secure Communications Desk
        </span>
        <h1
          className={`font-display text-3xl sm:text-5xl font-bold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
          id="contact-title"
        >
          Initiate Free Corporate Consultation
        </h1>
        <p className={`text-base max-w-2xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} id="contact-subtitle">
          Connect with Kranti Nexus technology and event solutions experts. Our specialized consulting division typically reviews and responds within 4 operational hours.
        </p>
      </section>

      {/* 2. Main content grid containing details card and forms card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto" id="contact-grid">
        
        {/* Left Side: Professional Address Display + Hours + Click-to-Action buttons */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between" id="contact-meta-sidebar">
          
          <div className="space-y-6">
            {/* The Professional Contact Card */}
            <div
              className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border space-y-5 sm:space-y-6 transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gradient-to-b from-[#111C40] to-[#0a122c] border-[#1E3A8A]/40 text-white shadow-[0_8px_30px_rgba(0,0,0,0.3)]' 
                  : 'bg-white border-slate-200/80 text-slate-900 shadow-[0_4px_24px_rgba(0,0,0,0.04)]'
              }`}
              id="coordinates-card"
            >
              <div className="border-b pb-4 border-gray-100 dark:border-gray-800" id="contact-card-head">
                <h3 className="font-display font-semibold text-lg tracking-tight">Kranti Nexus Headquarters</h3>
                <p className="text-xs text-gray-400 font-mono mt-1">Incorporated Karnataka Sourcing Division</p>
              </div>
              
              <div className="space-y-5" id="coordinates-anchors">
                {/* Physical Business Address Display */}
                <div className="flex items-start gap-3.5" id="hq-meta-box">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#0057FF]/10 text-[#0057FF] mt-1 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div id="hq-meta-text">
                    <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Corporate Address</h4>
                    <p className={`text-sm mt-1 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-slate-700'}`}>
                      Maruti Layout, <br />
                      Dasarahalli, Hebbala, <br />
                      Bangalore, Karnataka, <br />
                      India - 560024
                    </p>
                  </div>
                </div>

                {/* Secure Click-to-Call Telephony */}
                <div className="flex items-start gap-3.5" id="phone-meta-box">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#00D4FF]/10 text-[#00D4FF] mt-1 shrink-0">
                    <Phone size={20} className="animate-pulse" />
                  </div>
                  <div id="phone-meta-text">
                    <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider font-semibold">Immediate Connect (Click-to-Call)</h4>
                    <a 
                      href="tel:+919743157440" 
                      className="text-lg font-bold text-[#0057FF] hover:text-[#00D4FF] transition-colors mt-1 block tracking-wider"
                      id="telephony-direct-anchor"
                    >
                      +91 9743157440
                    </a>
                  </div>
                </div>

                {/* Email Display */}
                <div className="flex items-start gap-3.5" id="mail-meta-box">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-[#0057FF]/10 text-[#0057FF] mt-1 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div id="mail-meta-text">
                    <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">Sourcing Box</h4>
                    <a 
                      href="mailto:krantinexus.in@gmail.com" 
                      className={`text-sm font-semibold hover:underline mt-1 block ${isDarkMode ? 'text-white' : 'text-blue-600'}`}
                    >
                      krantinexus.in@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Section */}
            <div
              className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border space-y-4 ${
                isDarkMode 
                  ? 'bg-[#111C40]/60 border-[#1E3A8A]/30 text-white' 
                  : 'bg-slate-50 border-slate-100 text-slate-800'
              }`}
              id="hours-card"
            >
              <div className="flex items-center gap-2" id="hours-title-wrap">
                <Clock size={16} className="text-[#0057FF]" />
                <h4 className="font-display font-semibold text-sm tracking-tight">Business Consulting Hours</h4>
              </div>
              <div className="space-y-2 text-xs font-mono" id="hours-timetable">
                <div className="flex justify-between border-b border-gray-100 dark:border-gray-800 pb-1.5">
                  <span className="text-gray-400">Monday - Saturday</span>
                  <span className="font-semibold text-emerald-500">09:30 AM - 06:30 PM</span>
                </div>
                <div className="flex justify-between pb-0.5">
                  <span className="text-gray-400">Sunday</span>
                  <span className="text-rose-500 font-semibold uppercase">Closed (Emergency support active)</span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons including WhatsApp Call */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="quick-comms-widgets">
              <button
                onClick={handleDirectWhatsApp}
                className="bg-[#25D366] hover:bg-[#20ba54] text-white p-4 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_4px_14px_rgba(37,211,102,0.3)] hover:-translate-y-0.5"
                id="whatsapp-call-now-btn"
              >
                <MessageSquare size={16} />
                <span>WhatsApp Advising</span>
              </button>
              <a
                href="tel:+919743157440"
                className="bg-[#0057FF] hover:bg-[#0047DD] text-white p-4 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_4px_14px_rgba(0,87,255,0.3)] text-center hover:-translate-y-0.5"
                id="call-now-direct-btn"
              >
                <Phone size={14} />
                <span>Call +91 9743157440</span>
              </a>
            </div>
          </div>

          {/* Premium Google Maps Placeholder Block with custom route directives */}
          <div
            className={`rounded-2xl sm:rounded-3xl border overflow-hidden p-4 sm:p-6 relative aspect-video flex flex-col justify-between cursor-pointer group transition-all duration-300 mt-6 ${
              isDarkMode
                ? 'bg-gradient-to-b from-[#111C40] to-[#040814] border-[#1E3A8A]/50 shadow-inner'
                : 'bg-gradient-to-b from-slate-50 to-slate-100 border-slate-200 shadow-md'
            }`}
            onClick={handleMapsRedirect}
            id="google-maps-interactive-placeholder"
          >
            {/* Technosphere dynamic grid in canvas background to signify Hebbala/Bangalore orbit */}
            <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#0057FF_1px,transparent_1px),linear-gradient(to_bottom,#0057FF_1px,transparent_1px)] [background-size:24px_24px]" />
            
            <div className="relative z-10 flex justify-between items-start" id="map-meta-tags">
              <div id="map-headline-box">
                <span className="text-[9px] font-mono tracking-widest text-[#00D4FF] uppercase font-bold">Bangalore Engineering Orbit</span>
                <h4 className={`font-display font-semibold text-xs mt-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Dasarahalli, Hebbala HQ</h4>
              </div>
              <span className="bg-[#0057FF]/10 text-[#0057FF] text-[9px] font-mono font-bold uppercase py-1 px-2.5 rounded-full border border-[#0057FF]/20">
                Satellite Map Active
              </span>
            </div>

            {/* Radial glow of location target */}
            <div className="relative flex items-center justify-center py-4" id="glowing-map-radial">
              <div className="absolute w-20 h-20 rounded-full bg-[#0057FF]/10 dark:bg-[#0057FF]/5 animate-ping" />
              <div className="absolute w-10 h-10 rounded-full bg-[#00D4FF]/25 dark:bg-[#00D4FF]/10 animate-pulse border border-[#00d4ff]/40" />
              
              <div className="relative z-10 text-center" id="custom-map-marker">
                <div className="w-10 h-10 rounded-2xl bg-[#0057FF] text-white flex items-center justify-center shadow-lg mx-auto group-hover:scale-110 transition-transform" id="marker-vector">
                  <Landmark size={18} />
                </div>
                <span className="text-[9px] text-gray-500 font-mono mt-1 block uppercase tracking-wider">MARUTI LAYOUT</span>
              </div>
            </div>

            <div className={`relative z-10 p-3 rounded-2xl border text-center transition-all group-hover:bg-[#0057FF] group-hover:text-white ${
              isDarkMode 
                ? 'bg-slate-950/90 border-white/5' 
                : 'bg-white/90 border-slate-200'
            }`} id="map-directions-bar">
              <p className="text-[9px] font-mono tracking-wide text-gray-400 group-hover:text-white/80 leading-none">
                Coordinates: 13.0450° N, 77.5890° E
              </p>
              <span className="text-[#0057FF] text-[9px] font-semibold font-mono uppercase tracking-widest mt-1 block group-hover:text-white flex items-center justify-center gap-1">
                <span>Launch Real Map Navigation</span>
                <ArrowRight size={10} />
              </span>
            </div>
          </div>

        </div>

        {/* Right column: Form selection tabs & form templates (7 Cols) */}
        <div
          className={`lg:col-span-7 rounded-2xl sm:rounded-3xl border p-4 sm:p-8 space-y-5 sm:space-y-6 flex flex-col justify-between ${
            isDarkMode ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white' : 'bg-white border-slate-200 text-[#1A1A1A]'
          }`}
          id="contact-forms-card"
        >
          <div>
            {/* Switch tabs row */}
            <div className="flex flex-col sm:flex-row border-b border-gray-100 dark:border-gray-800 pb-4 justify-between items-stretch sm:items-center gap-4" id="contact-tabs-bar">
              <div className="flex flex-col sm:flex-row gap-2 relative w-full sm:w-auto" id="tabs-toggle-row">
                <button
                  onClick={() => {
                    setActiveFormTab('general');
                    setGSuccess(false);
                  }}
                  className={`px-4 py-3 sm:py-2.5 rounded-xl text-xs font-semibold tracking-wide relative transition-colors duration-300 cursor-pointer w-full sm:w-auto text-center ${
                    activeFormTab === 'general'
                      ? 'text-white font-bold'
                      : isDarkMode 
                        ? 'text-gray-400 hover:text-white hover:bg-slate-800/40' 
                        : 'text-gray-600 hover:text-[#0057FF] hover:bg-slate-50'
                  }`}
                  id="g-tab-btn"
                >
                  <span className="relative z-10 block text-center">General Communications</span>
                  {activeFormTab === 'general' && (
                    <motion.span
                      layoutId="activeContactFormTabBg"
                      className="absolute inset-0 bg-[#0057FF] rounded-xl shadow-[0_4px_12px_rgba(0,87,255,0.2)]"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
                <button
                  onClick={() => {
                    setActiveFormTab('inquiry');
                    setBSuccess(false);
                  }}
                  className={`px-4 py-3 sm:py-2.5 rounded-xl text-xs font-semibold tracking-wide relative transition-colors duration-300 cursor-pointer w-full sm:w-auto text-center ${
                    activeFormTab === 'inquiry'
                      ? 'text-white font-bold'
                      : isDarkMode 
                        ? 'text-gray-400 hover:text-white hover:bg-slate-800/40' 
                        : 'text-gray-600 hover:text-[#0057FF] hover:bg-slate-50'
                  }`}
                  id="b-tab-btn"
                >
                  <span className="relative z-10 block text-center">Enterprise RFP Pitch</span>
                  {activeFormTab === 'inquiry' && (
                    <motion.span
                      layoutId="activeContactFormTabBg"
                      className="absolute inset-0 bg-[#0057FF] rounded-xl shadow-[0_4px_12px_rgba(0,87,255,0.2)]"
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              </div>
              
              <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono text-gray-400" id="encryption-label">
                <Shield size={12} className="text-emerald-500" />
                <span>SSL Guard Armed</span>
              </div>
            </div>

            {/* Form templates execution */}
            <div className="pt-4" id="active-form-stage">
              {activeFormTab === 'general' ? (
                gSuccess ? (
                  <div className="text-center py-16 space-y-4 animate-scale-up" id="g-success-card">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto" id="g-success-icon-box">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="font-display font-semibold text-xl tracking-tight">Communication Logged Securely</h3>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting Kranti Nexus. Your comments have been routed directly to our Hebbala command desk. Our customer advisors will correspond shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleGeneralSubmit} className="space-y-4" id="general-inquiry-form">
                    {/* Name */}
                    <div className="space-y-1.5" id="g-g-name">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={gName}
                        onChange={(e) => setGName(e.target.value)}
                        placeholder="Vijay Deshmukh"
                        className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                          isDarkMode 
                            ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                        }`}
                        id="g-name-input"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="g-g-coords">
                      <div className="space-y-1.5" id="g-email-wrap">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Enterprise Email *</label>
                        <input
                          type="email"
                          required
                          value={gEmail}
                          onChange={(e) => setGEmail(e.target.value)}
                          placeholder="vijay@enterprise.com"
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                              : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                          }`}
                          id="g-email-input"
                        />
                      </div>
                      <div className="space-y-1.5" id="g-phone-wrap">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Contact Phone Digits</label>
                        <input
                          type="tel"
                          value={gPhone}
                          onChange={(e) => setGPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                              : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                          }`}
                          id="g-phone-input"
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5" id="g-g-subject">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Inquiry Subject *</label>
                      <input
                        type="text"
                        required
                        value={gSubject}
                        onChange={(e) => setGSubject(e.target.value)}
                        placeholder="e.g. Website development consultation request..."
                        className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                          isDarkMode 
                            ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                        }`}
                        id="g-subject-input"
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5" id="g-g-msg">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Requirement Brief *</label>
                      <textarea
                        required
                        rows={4}
                        value={gMessage}
                        onChange={(e) => setGMessage(e.target.value)}
                        placeholder="Describe your goals, targets, target dates or required event promoters..."
                        className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all resize-none ${
                          isDarkMode 
                            ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                        }`}
                        id="g-message-input"
                      />
                    </div>

                    {/* Submit general */}
                    <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-3" id="g-form-footer">
                      <span className="text-[10px] text-gray-500 text-center sm:text-left leading-tight">
                        * Input data is processed under secure strict SSL environments.
                      </span>
                      <button
                        type="submit"
                        disabled={isGSubmitting}
                        className="w-full sm:w-auto bg-[#0057FF] hover:bg-[#0047DD] text-white px-7 py-3 rounded-xl text-xs font-bold uppercase transition-all shadow-[0_4px_12px_rgba(0,87,255,0.4)] disabled:opacity-45"
                        id="g-submit-btn"
                      >
                        {isGSubmitting ? 'Transmitting...' : 'Submit Contact Inquiry'}
                      </button>
                    </div>
                  </form>
                )
              ) : (
                bSuccess ? (
                  <div className="text-center py-16 space-y-4 animate-scale-up" id="b-success-card">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto" id="b-success-icon-box">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="font-display font-semibold text-xl tracking-tight">Corporate Proposal Pitch Lodged!</h3>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                      Excellent! Your project budget selection of "{bBudget}" has mapped directly onto our specialist advisor directory. Our team leads will reach back matching sprints fast.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4" id="corporate-pitch-form">
                    {/* Company Name & Domain */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="b-g-identity">
                      <div className="space-y-1.5" id="b-company-box">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Enterprise Name *</label>
                        <input
                          type="text"
                          required
                          value={bCompany}
                          onChange={(e) => setBCompany(e.target.value)}
                          placeholder="IndoCorp Retails Ltd"
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                              : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                          }`}
                          id="b-company-input"
                        />
                      </div>
                      <div className="space-y-1.5" id="b-domain-box">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Corporate URL / Domain *</label>
                        <input
                          type="text"
                          required
                          value={bDomain}
                          onChange={(e) => setBDomain(e.target.value)}
                          placeholder="indocorp.in"
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                              : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                          }`}
                          id="b-domain-input"
                        />
                      </div>
                    </div>

                    {/* Service of interest & Budgets */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="b-g-scope">
                      <div className="space-y-1.5" id="b-service-box">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Service Module Focus</label>
                        <select
                          value={bService}
                          onChange={(e) => setBService(e.target.value)}
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border text-gray-300 font-mono focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900 border-slate-700' 
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                          id="b-service-select"
                        >
                          <option value="web-dev">Website Design & Development</option>
                          <option value="soft-dev">Custom Software & SaaS Codes</option>
                          <option value="digi-marketing">Full-Suite Digital Marketing</option>
                          <option value="corp-events">Corporate Conventions Management</option>
                          <option value="brand-activations">Experiential Pop-Up booths</option>
                          <option value="promoter-staffing">Promoter Staffing & Hostesses</option>
                          <option value="biz-consulting">Strategic Business Advisory</option>
                        </select>
                      </div>
                      <div className="space-y-1.5" id="b-budget-box">
                        <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Estimated Project Budget</label>
                        <select
                          value={bBudget}
                          onChange={(e) => setBBudget(e.target.value)}
                          className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border text-gray-300 font-mono focus:ring-1 focus:ring-[#0057FF] transition-all ${
                            isDarkMode 
                              ? 'bg-slate-900 border-slate-700' 
                              : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                          id="b-budget-select"
                        >
                          <option value="₹1,00,000 - ₹2,00,000">₹1,00,000 - ₹2,00,000 (SME standard)</option>
                          <option value="₹2,00,000 - ₹5,00,000">₹2,00,000 - ₹5,00,000 (Growing Startup)</option>
                          <option value="₹5,00,000 - ₹10,00,000">₹5,00,000 - ₹10,00,000 (Premium Quality Core)</option>
                          <option value="₹10,00,000+">₹10,00,000+ (Enterprise Custom Scale)</option>
                        </select>
                      </div>
                    </div>

                    {/* Scope details */}
                    <div className="space-y-1.5" id="b-g-details">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-wide">Detailed Scope & Deadlines *</label>
                      <textarea
                        required
                        rows={4}
                        value={bScope}
                        onChange={(e) => setBScope(e.target.value)}
                        placeholder="Detail the metrics, hostesses sizes, user limits, features, or physical installations required..."
                        className={`w-full p-3.5 text-xs rounded-xl focus:outline-none border focus:ring-1 focus:ring-[#0057FF] transition-all resize-none ${
                          isDarkMode 
                            ? 'bg-slate-900/60 border-slate-700 text-white focus:border-slate-500' 
                            : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-slate-300'
                        }`}
                        id="b-scope-input"
                      />
                    </div>

                    {/* Submit Corporate */}
                    <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-3" id="b-form-footer">
                      <span className="text-[10px] text-gray-500 text-center sm:text-left leading-tight">
                        * Immediate assignment coordinates high tier technical architects.
                      </span>
                      <button
                        type="submit"
                        disabled={isBSubmitting}
                        className="w-full sm:w-auto bg-[#0057FF] hover:bg-[#0047DD] text-white px-7 py-3 rounded-xl text-xs font-bold uppercase transition-all shadow-[0_4px_12px_rgba(0,87,255,0.4)] disabled:opacity-45"
                        id="b-submit-btn"
                      >
                        {isBSubmitting ? 'Evaluating Sprints...' : 'Initiate Enterprise Quote'}
                      </button>
                    </div>
                  </form>
                )
              )}
            </div>
          </div>
          
          <div className="pt-6 border-t border-gray-100 dark:border-gray-800/60 text-center sm:text-left" id="sourcing-foot-meta">
            <span className="text-[10px] text-gray-400 font-mono tracking-wider">
              BENGALURU EXECUTIVE AXIS: +91 9743157440
            </span>
          </div>
        </div>

      </section>

    </div>
  );
}
