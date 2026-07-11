import React from 'react';
import { motion } from 'motion/react';
import { coreValuesData, roadmapData } from '../data';
import { Target, Compass, Award, Shield, User, HeartHandshake, Eye } from 'lucide-react';

interface AboutSectionProps {
  isDarkMode: boolean;
}

export default function AboutSection({ isDarkMode }: AboutSectionProps) {
  
  // Dynamic Icon selector representing Core Values
  const getCoreValueIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Award className="text-[#0057FF]" size={24} />;
      case 'ShieldCheck':
        return <Shield className="text-[#00D4FF]" size={24} />;
      case 'TrendingUp':
        return <Target className="text-[#0057FF]" size={24} />;
      case 'Clock':
        return <Compass className="text-[#00D4FF]" size={24} />;
      case 'Lock':
        return <Shield className="text-[#0057FF]" size={24} />;
      default:
        return <HeartHandshake className="text-[#0057FF]" size={24} />;
    }
  };

  return (
    <div className="space-y-12 sm:space-y-24" id="about-section-container">
      
      {/* 1. Header Hero Segment */}
      <section className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-4 animate-fade-in" id="about-header">
        <span className="text-[#0057FF] font-sans text-xs font-bold uppercase tracking-widest block">
          Sovereign Legacy & Vision
        </span>
        <h1
          className={`font-display text-3xl sm:text-5xl font-bold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-[#111827]'
          }`}
          id="about-title"
        >
          Our Story of Digital & Physical Revolution
        </h1>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-[#374151]'}`} id="about-subtitle">
          Kranti Nexus is a premier technology, marketing, and spatial activations conglomerate structured to support corporate growth across India.
        </p>
      </section>

      {/* 2. Brand Backstory & Founder Segment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center" id="story-and-founder">
        {/* Story Text Column */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6" id="story-text-column">
          <h2
            className={`font-display text-xl sm:text-3xl font-bold tracking-tight ${
              isDarkMode ? 'text-white' : 'text-[#0F172A]'
            }`}
            id="story-headline"
          >
            The Genesis of Kranti Nexus
          </h2>
          <p
            className={`text-sm leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-[#374151]'
            }`}
            id="story-body-1"
          >
            "Kranti" represents a complete revolution. Founded in response to operational fragmentation, we realized that corporate managers faced immense administrative friction attempting to coordinate distinct software agencies, event planners, exhibition fabricators, and staffing promoters.
          </p>
          <p
            className={`text-sm leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-[#374151]'
            }`}
            id="story-body-2"
          >
            We structured Kranti Nexus around a unified operational core. This allows our partners to commission ultra-secure websites, implement advanced lead acquisition marketing channels, construct physical pavilions, and employ professional promoter staff under one unified executive account SLA. This creates seamless brand, tech, and service quality on physical and digital fields alike.
          </p>

          {/* Quick Stats list */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3 sm:pt-4 border-t border-[#D1D5DB] dark:border-gray-800/50" id="story-brief-stats">
            <div id="brief-stat-1" className="space-y-1">
              <span className="font-display font-bold text-lg sm:text-xl text-[#0057FF]">Bengaluru</span>
              <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-gray-400' : 'text-[#4B5563]'}`}>Command Center</p>
            </div>
            <div id="brief-stat-2" className="space-y-1">
              <span className="font-display font-bold text-lg sm:text-xl text-[#00D4FF]">3+ Cities</span>
              <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-gray-400' : 'text-[#4B5563]'}`}>India Presence</p>
            </div>
            <div id="brief-stat-3" className="space-y-1">
              <span className="font-display font-bold text-lg sm:text-xl text-[#0057FF]">Elite SLA</span>
              <p className={`text-[10px] uppercase font-semibold ${isDarkMode ? 'text-gray-400' : 'text-[#4B5563]'}`}>Contract Guarantees</p>
            </div>
          </div>
        </div>

        {/* Founder Spot Banner Column */}
        <div className="lg:col-span-5" id="founder-spot-column">
          <motion.div
            whileHover={{ y: -4 }}
            className={`p-4 sm:p-8 rounded-2xl sm:rounded-3xl border flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 ${
              isDarkMode
                ? 'bg-gradient-to-b from-[#111C40] to-[#060C1C] border-[#1E3A8A]/50 shadow-[0_12px_45px_rgba(0,0,0,0.5)]'
                : 'bg-white border-[#D1D5DB] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:border-[#2563EB]'
            }`}
            id="founder-card"
          >
            <div className="space-y-4" id="founder-intro-group">
              <div className="w-12 h-12 rounded-2xl bg-[#0057FF]/10 flex items-center justify-center text-[#0057FF]" id="founder-avatar">
                <User size={24} />
              </div>
              <h3 className={`font-display font-bold text-xl tracking-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'}`}>Founder's Note</h3>
              <p className={`text-xs italic leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`}>
                "Our single absolute priority is to deliver premium, world-class layouts and human assets on a single platter. Whether we are coding a sub-second loading React platform or coordinating bilingual promoters at a tier-1 technology expo, we operate with meticulous quality guidelines."
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-800/10 dark:border-gray-800/40" id="founder-signature">
              <h4 className="font-display font-bold text-sm text-[#0057FF]">Executive Directorate Group</h4>
              <span className={`text-[10px] font-semibold tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-[#4B5563]'}`}>Kranti Nexus India Operations</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Vision & Mission Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8" id="vision-mission-grid">
        {/* Vision Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`p-4 sm:p-8 rounded-2xl sm:rounded-3xl border relative overflow-hidden transition-all duration-300 ${
            isDarkMode ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white' : 'bg-white border-[#D1D5DB] text-[#374151] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:border-[#2563EB]'
          }`}
          id="vision-spot"
        >
          <div className="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-5" id="vision-card-header">
            <div className="p-2 sm:p-3 rounded-xl bg-[#00D4FF]/15 text-[#00D4FF]" id="vision-icon-wrap">
              <Eye size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <h3 className={`font-display font-bold text-lg sm:text-xl tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>Our Absolute Vision</h3>
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`} id="vision-text">
            To become India's primary executive conglomerate that successfully bridges the gap between high-level cyber technology products and top-profile spatial brand activations. We set the standard where speed, accuracy, design prestige, and certified workforce coincide perfectly to maximize client success.
          </p>
        </motion.div>

        {/* Mission Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className={`p-4 sm:p-8 rounded-2xl sm:rounded-3xl border relative overflow-hidden transition-all duration-300 ${
            isDarkMode ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white' : 'bg-white border-[#D1D5DB] text-[#374151] shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:border-[#2563EB]'
          }`}
          id="mission-spot"
        >
          <div className="flex items-center gap-2.5 sm:gap-3.5 mb-4 sm:mb-5" id="mission-card-header">
            <div className="p-2 sm:p-3 rounded-xl bg-[#0057FF]/15 text-[#0057FF]" id="mission-icon-wrap">
              <Target size={20} className="sm:w-[22px] sm:h-[22px]" />
            </div>
            <h3 className={`font-display font-bold text-lg sm:text-xl tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>Our Dedicated Mission</h3>
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`} id="mission-text">
            We exist to engineer and execute clean, beautiful, and secure platforms paired with highly structured human support channels. We resolve logistics fragmentation, secure data frameworks, and generate valuable commercial opportunities for our clients, creating measurable growth and extreme peace of mind.
          </p>
        </motion.div>
      </section>

      {/* 4. Core Values Bento Layout */}
      <section className="space-y-6 sm:space-y-12" id="core-values-segment">
        <div className="text-center space-y-2 max-w-xl mx-auto" id="values-intro">
          <span className="text-[#0057FF] text-xs font-mono font-bold uppercase tracking-wider block">Governing Standards</span>
          <h2 className={`font-display text-xl sm:text-3xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Built on Uncompromising Quality
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6" id="core-values-grid">
          {coreValuesData.map((val, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl border transition-all duration-300 ${
                isDarkMode ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white' : 'bg-white border-[#D1D5DB] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
              }`}
              id={`core-value-card-${idx}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4" id={`core-val-icon-${idx}`}>
                {getCoreValueIcon(val.iconName)}
              </div>
              <h3 className={`font-display font-semibold text-base tracking-tight ${isDarkMode ? 'text-white' : 'text-[#111827]'}`} id={`core-val-title-${idx}`}>
                {val.title}
              </h3>
              <p className={`text-xs mt-2 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`} id={`core-val-desc-${idx}`}>
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Process Roadmap Component (Phase 1-7) */}
      <section className="space-y-6 sm:space-y-12" id="process-roadmap-segment">
        <div className="text-center space-y-2 max-w-xl mx-auto" id="roadmap-intro">
          <span className="text-[#0057FF] text-xs font-mono font-bold uppercase tracking-wider block">Operational Execution</span>
          <h2 className={`font-display text-xl sm:text-3xl font-bold tracking-tight ${isDarkMode ? 'text-white' : 'text-[#0F172A]'}`}>
            Our 7-Step Delivery Process
          </h2>
          <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-[#374151]'}`}>
            Learn how we manage and orchestrate key timelines from initial strategy briefing to post-event maintenance scopes.
          </p>
        </div>

        <div className="relative border-l border-gray-800/15 dark:border-gray-800/50 pl-4 sm:pl-8 space-y-6 sm:space-y-12 max-w-3xl mx-auto" id="roadmap-timeline">
          {roadmapData.map((step, idx) => (
            <div key={idx} className="relative" id={`roadmap-timeline-node-${idx}`}>
              {/* Circular chronological timeline point indicators */}
              <span
                className={`absolute -left-[27px] sm:-left-[43px] top-1.5 w-5 h-5 rounded-full border-4 flex items-center justify-center z-10 ${
                  idx === 0
                    ? 'bg-[#00D4FF] border-[#0057FF] shadow-[0_0_8px_rgba(0,212,255,0.8)]'
                    : 'bg-slate-900 dark:bg-[#111C40] border-gray-400'
                }`}
                id={`timeline-marker-${idx}`}
              />

              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`p-4 sm:p-6 rounded-xl sm:rounded-2xl border transition-all duration-300 hover:shadow-md cursor-pointer ${
                  isDarkMode ? 'bg-[#111C40]/50 border-[#1E3A8A]/30 hover:border-[#00D4FF]' : 'bg-white border-[#D1D5DB] hover:border-[#2563EB] shadow-[0_4px_12px_rgba(0,0,0,0.06)]'
                }`}
                id={`roadmap-step-box-${idx}`}
              >
                <span className="text-[10px] font-mono tracking-wider text-[#0057FF] font-bold block" id={`roadmap-step-phase-${idx}`}>
                  {step.year}
                </span>
                <h3 className={`font-display font-bold text-base mt-1.5 ${isDarkMode ? 'text-white' : 'text-[#111827]'}`} id={`roadmap-step-title-${idx}`}>
                  {step.title}
                </h3>
                <p className={`text-xs mt-2 leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-[#374151]'}`} id={`roadmap-step-desc-${idx}`}>
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
