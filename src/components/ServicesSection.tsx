import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { servicesData } from '../data';
import { Globe, Code2, TrendingUp, Calendar, Sparkles, Users, Briefcase, ChevronDown, ChevronUp, Check, ShieldCheck } from 'lucide-react';

interface ServicesSectionProps {
  isDarkMode: boolean;
}

export default function ServicesSection({ isDarkMode }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Tech' | 'Marketing' | 'Events' | 'Consulting'>('All');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Dynamic Lucide selection depending on service configuration
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe size={20} className="sm:w-6 sm:h-6" />;
      case 'Code2':
        return <Code2 size={20} className="sm:w-6 sm:h-6" />;
      case 'TrendingUp':
        return <TrendingUp size={20} className="sm:w-6 sm:h-6" />;
      case 'Calendar':
        return <Calendar size={20} className="sm:w-6 sm:h-6" />;
      case 'Sparkles':
        return <Sparkles size={20} className="sm:w-6 sm:h-6" />;
      case 'Users':
        return <Users size={20} className="sm:w-6 sm:h-6" />;
      case 'Briefcase':
        return <Briefcase size={20} className="sm:w-6 sm:h-6" />;
      default:
        return <Briefcase size={20} className="sm:w-6 sm:h-6" />;
    }
  };

  const filteredServices = servicesData.filter(elm => {
    if (activeFilter === 'All') return true;
    return elm.category === activeFilter;
  });

  const toggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  return (
    <div className="space-y-8 sm:space-y-16" id="services-section-container">
      
      {/* 1. Introductory Title Header */}
      <section className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-4" id="services-header-segment">
        <span className="text-[#0057FF] font-sans text-xs font-bold uppercase tracking-widest block">
          Practice Curation & Deliverables
        </span>
        <h1
          className={`font-display text-3xl sm:text-5xl font-bold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
          id="services-main-title"
        >
          Our Core Service Capabilities
        </h1>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-650'}`} id="services-main-subtitle">
          We maintain absolute technical precision on codes while orchestrating premium logistics for corporate platforms and physical events in India.
        </p>
      </section>

      {/* 2. Professional Practice Filters */}
      <section className="flex overflow-x-auto pb-4 pt-1 px-4 md:px-0 md:flex-wrap md:justify-center gap-2.5 max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative" id="services-filters-bar">
        {([
          { key: 'All', label: 'All Fields' },
          { key: 'Tech', label: 'Nexus Tech' },
          { key: 'Marketing', label: 'Nexus Marketing' },
          { key: 'Events', label: 'Nexus Experiential' },
          { key: 'Consulting', label: 'Executive Advisory' }
        ] as const).map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              onClick={() => {
                setActiveFilter(filter.key);
                setExpandedCard(null); // collateral collapse
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider relative transition-colors duration-300 cursor-pointer shrink-0 snap-center ${
                isActive
                  ? 'text-white'
                  : isDarkMode
                  ? 'bg-[#111C40] border border-[#1E3A8A]/40 text-gray-300 hover:bg-[#1C2A5C] hover:text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
              id={`services-filter-btn-${filter.key}`}
            >
              <span className="relative z-10">{filter.label}</span>
              {isActive && (
                <motion.span
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-[#0057FF] rounded-xl shadow-[0_4px_12px_rgba(0,87,255,0.3)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </section>

      {/* 3. Highlighted Services Modular Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:max-w-6xl lg:mx-auto" id="services-offering-grid">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => {
            const isExpanded = expandedCard === service.id;
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                key={service.id}
                className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 h-fit overflow-hidden ${
                  isExpanded
                    ? isDarkMode
                      ? 'bg-[#152353] border-[#00D4FF] shadow-[0_12px_30px_rgba(0,212,255,0.15)] scale-[1.01]'
                      : 'bg-slate-50 border-[#0057FF] shadow-lg scale-[1.01]'
                    : isDarkMode
                    ? 'bg-[#111C40] border-[#1E3A8A]/30 hover:border-[#0057FF]/50 text-white'
                    : 'bg-white border-slate-100 hover:border-slate-200 text-slate-800 shadow-sm'
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Card Header clickable segment */}
                <div
                  className="p-4 sm:p-8 cursor-pointer space-y-3.5 sm:space-y-4"
                  onClick={() => toggleExpand(service.id)}
                  id={`service-card-header-${service.id}`}
                >
                  <div className="flex justify-between items-start" id={`card-heading-bar-${service.id}`}>
                    {/* Glowing custom thematic icon backdrop */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0057FF]/10 text-[#0057FF] flex items-center justify-center border border-[#0057FF]/10" id={`service-card-icon-${service.id}`}>
                      {getServiceIcon(service.icon)}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 bg-gray-100 dark:bg-gray-850 px-2.5 py-0.5 rounded" id={`service-card-category-${service.id}`}>
                      {service.category}
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2" id={`identity-labels-${service.id}`}>
                    <h3 className="font-display font-bold text-base sm:text-xl tracking-tight leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-2 flex justify-between items-center" id={`accordion-bar-${service.id}`}>
                    <span className="text-xs font-mono font-bold text-[#0057FF] dark:text-[#38BDF8]" id={`view-btn-${service.id}`}>
                      {isExpanded ? 'Collapse Scope Metrics' : 'Analyze Deliverables Portfolio'}
                    </span>
                    <span className="text-gray-400" id={`arrow-ind-${service.id}`}>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </div>
                </div>

                {/* Collapsible scope list with smooth heights */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden border-t border-gray-200 dark:border-gray-700 bg-black/5 dark:bg-black/10 rounded-b-2xl sm:rounded-b-3xl"
                      id={`service-scope-drawer-${service.id}`}
                    >
                      <div className="p-4 sm:p-8 space-y-4 sm:space-y-5">
                        <div className="space-y-2.5" id={`scope-summary-${service.id}`}>
                          <h5 className="text-xs font-mono font-bold tracking-wider text-[#00D4FF] uppercase">Detailed Mandate Review</h5>
                          <p className={`text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            {service.fullDescription}
                          </p>
                        </div>

                        <div className="space-y-3" id={`benefits-checklist-${service.id}`}>
                          <h5 className="text-xs font-mono font-semibold text-[#0057FF] uppercase tracking-wider">Contractual SLA Standards</h5>
                          <ul className="space-y-2" id={`benefits-list-${service.id}`}>
                            {service.benefits.map((benefit, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2 text-xs" id={`benefit-${service.id}-${bIdx}`}>
                                <Check className="text-emerald-500 shrink-0 mt-0.5" size={14} />
                                <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2" id={`card-direct-inquiry-${service.id}`}>
                          <div className="bg-[#0057FF]/5 border border-[#0057FF]/10 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-2 sm:items-center justify-between text-xs" id={`secure-inq-box-${service.id}`}>
                            <div className="flex items-center gap-2 text-gray-500 font-mono" id={`secure-label-${service.id}`}>
                              <ShieldCheck size={14} className="text-[#00D4FF]" />
                              <span>Fixed Fee pricing models</span>
                            </div>
                            <a href="mailto:krantinexus.in@gmail.com" className="text-[#0057FF] font-semibold hover:underline">krantinexus.in@gmail.com</a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </section>

    </div>
  );
}
