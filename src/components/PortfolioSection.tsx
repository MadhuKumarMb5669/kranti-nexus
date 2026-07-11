import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectsData } from '../data';
import { Project } from '../types';
import { X, Calendar, User, Tag, ArrowUpRight, CheckCircle, ShieldAlert } from 'lucide-react';

interface PortfolioSectionProps {
  isDarkMode: boolean;
}

export default function PortfolioSection({ isDarkMode }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);

  // Derive unique categories dynamically for sorting controls
  const categories = ['All', 'Website Development', 'Event Management', 'Software Development', 'Digital Marketing', 'Business Consulting'];

  const filteredProjects = projectsData.filter(proj => {
    if (activeFilter === 'All') return true;
    return proj.category === activeFilter;
  });

  return (
    <div className="space-y-8 sm:space-y-16" id="portfolio-section-container">
      
      {/* 1. Header Segment */}
      <section className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-4" id="portfolio-header">
        <span className="text-[#0057FF] font-sans text-xs font-bold uppercase tracking-widest block">
          Proven Track Records
        </span>
        <h1
          className={`font-display text-3xl sm:text-5xl font-bold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
          id="portfolio-title"
        >
          Selected Case Studies
        </h1>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-650'}`} id="portfolio-subtitle">
          Explore how we help scaling brands dominate search pages, implement TSX backends, fabricate event stages, and double lead pipelines.
        </p>
      </section>

      {/* 2. Sort Selection controls */}
      <section className="flex overflow-x-auto pb-4 pt-1 px-4 md:px-0 md:flex-wrap md:justify-center gap-2 max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden relative" id="portfolio-filters-bar">
        {categories.map((cat, idx) => {
          const isActive = activeFilter === cat;
          return (
            <button
              key={idx}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide relative transition-colors duration-300 cursor-pointer shrink-0 snap-center ${
                isActive
                  ? 'text-white'
                  : isDarkMode
                  ? 'bg-[#111C40] border border-[#1E3A8A]/30 text-gray-300 hover:bg-[#1C2A5C] hover:text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
              id={`portfolio-cat-btn-${idx}`}
            >
              <span className="relative z-10">{cat}</span>
              {isActive && (
                <motion.span
                  layoutId="activePortfolioFilterBg"
                  className="absolute inset-0 bg-[#0057FF] rounded-xl shadow-[0_4px_12px_rgba(0,87,255,0.3)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </section>

      {/* 3. Project Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 max-w-6xl mx-auto" id="projects-render-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              key={project.id}
              onClick={() => setSelectedCaseStudy(project)}
              className={`group rounded-2xl sm:rounded-3xl border overflow-hidden cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white hover:border-[#0057FF]/40 hover:shadow-[0_20px_35px_rgba(0,87,255,0.1)]' 
                  : 'bg-white border-slate-100 text-[#1a1a1a] shadow-sm hover:shadow-lg hover:border-slate-200'
              }`}
              id={`project-card-${project.id}`}
              whileHover={{ y: -6 }}
            >
              {/* Visual Header Image representation */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900" id={`project-img-box-${project.id}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  id={`project-img-${project.id}`}
                />
                {/* Category overlay label */}
                <span className="absolute top-4 left-4 bg-slate-950/90 backdrop-blur-md text-white text-[10px] font-bold font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border border-white/10 z-10">
                  {project.category}
                </span>

                {/* Slide-Up View Study Indicator Overlay */}
                <div className="absolute inset-0 bg-[#0A1F44]/85 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <div className="flex items-center gap-2 bg-white text-[#0057FF] px-4 py-2.5 rounded-full text-xs font-semibold shadow-lg">
                    <span>Analyze Case Study</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>

              {/* Title and tags summary */}
              <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4" id={`project-info-wrap-${project.id}`}>
                <div className="space-y-1.5" id={`project-titles-${project.id}`}>
                  <h3 className="font-display font-bold text-base sm:text-lg tracking-tight group-hover:text-[#0057FF] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono" id={`project-client-name-${project.id}`}>
                    CLIENT: {project.client}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2" id={`project-tags-row-${project.id}`}>
                  {project.tags.slice(0, 3).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[9px] font-mono tracking-wide text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded border border-[#00D4FF]/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* 4. Advanced Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-55 bg-[#060C1C]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedCaseStudy(null)}
            id="case-study-modal-overlay"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className={`w-full max-w-3xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col ${
                isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/50 text-white'
                  : 'bg-white border-slate-100 text-[#1a1a1a]'
              }`}
              onClick={(e) => e.stopPropagation()}
              id={`modal-case-${selectedCaseStudy.id}`}
            >
              {/* Modal Image Header with absolute close */}
              <div className="relative aspect-[16/7] bg-slate-950 shrink-0" id="modal-banner-box">
                <img
                  src={selectedCaseStudy.image}
                  alt={selectedCaseStudy.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                  id="modal-banner-img"
                />
                <button
                  onClick={() => setSelectedCaseStudy(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 backdrop-blur-md text-white flex items-center justify-center border border-white/20 hover:bg-[#0057FF] hover:border-transparent transition-all cursor-pointer"
                  id="modal-close-btn"
                >
                  <X size={16} />
                </button>
                <div className="absolute bottom-4 left-6" id="modal-category-badge-box">
                  <span className="bg-[#0057FF] text-white text-[10px] uppercase font-bold font-mono tracking-widest px-3.5 py-1.5 rounded-full shadow-lg">
                    {selectedCaseStudy.category}
                  </span>
                </div>
              </div>

              {/* Scrollable details panel */}
              <div className="p-4 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6" id="modal-scrollable-body">
                <div className="space-y-2 border-b border-gray-800/10 dark:border-gray-800/40 pb-4 sm:pb-5" id="modal-meta-header">
                  <h2 className="font-display font-bold text-xl sm:text-3xl tracking-tight leading-tight">
                    {selectedCaseStudy.title}
                  </h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 font-mono" id="modal-identifiers">
                    <div className="flex items-center gap-1.5" id="modal-id-client">
                      <User size={14} className="text-[#0057FF]" />
                      <span>CLIENT: {selectedCaseStudy.client}</span>
                    </div>
                    <div className="flex items-center gap-1.5" id="modal-id-year">
                      <Calendar size={14} className="text-[#00D4FF]" />
                      <span>ESTIMATION YEAR: {selectedCaseStudy.year}</span>
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution Side-by-Side column */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 text-xs sm:text-sm" id="modal-challenge-and-solution">
                  {/* Challenge */}
                  <div className="space-y-3" id="modal-challenge-block">
                    <div className="flex items-center gap-2 font-display font-bold uppercase tracking-wider text-xs text-amber-500" id="challenge-lbl-row">
                      <ShieldAlert size={14} />
                      <span>The Business Challenge</span>
                    </div>
                    <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {selectedCaseStudy.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="space-y-3" id="modal-solution-block">
                    <div className="flex items-center gap-2 font-display font-bold uppercase tracking-wider text-xs text-emerald-500" id="solution-lbl-row">
                      <CheckCircle size={14} />
                      <span>Our Strategic Solution</span>
                    </div>
                    <p className={`leading-relaxed ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {selectedCaseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Associated Tags */}
                <div className="space-y-3 border-t border-gray-800/10 dark:border-gray-800/40 pt-5" id="modal-tags-block">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono uppercase tracking-wider font-semibold" id="modal-tags-lbl">
                    <Tag size={12} className="text-[#0057FF]" />
                    <span>Configured Technology Assets</span>
                  </div>
                  <div className="flex flex-wrap gap-2" id="modal-tags-row">
                    {selectedCaseStudy.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono tracking-wide text-[#0057FF] bg-[#0057FF]/10 px-3 py-1 rounded-lg border border-[#0057FF]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Bottom Footer bar */}
              <div className="p-4 bg-slate-900/10 dark:bg-slate-950/20 border-t border-gray-100 dark:border-gray-800/70 shrink-0 flex justify-end" id="modal-fixed-footer">
                <button
                  onClick={() => setSelectedCaseStudy(null)}
                  className="bg-[#0057FF] text-white px-6 py-2.5 rounded-xl text-xs font-semibold hover:bg-[#0047DD] cursor-pointer"
                  id="modal-close-bottom-btn"
                >
                  Close Case Review
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
