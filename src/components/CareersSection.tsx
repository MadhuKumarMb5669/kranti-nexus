import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { careersData } from '../data';
import { CareerOpportunity } from '../types';
import { Briefcase, MapPin, Clock, ArrowRight, X, FileText, CheckCircle, UploadCloud, ChevronDown, ChevronUp } from 'lucide-react';

interface CareersSectionProps {
  isDarkMode: boolean;
}

export default function CareersSection({ isDarkMode }: CareersSectionProps) {
  const [selectedRoleForJobForm, setSelectedRoleForJobForm] = useState<CareerOpportunity | null>(null);
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);

  // Form States
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [candidatePhone, setCandidatePhone] = useState('');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [coverLetterText, setCoverLetterText] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const [formCompleted, setFormCompleted] = useState(false);
  
  // Drag and drop states
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleExpandOffer = (id: string) => {
    setExpandedOfferId(expandedOfferId === id ? null : id);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf" || file.type === "application/msword" || file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        setCvFile(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFile(e.target.files[0]);
    }
  };

  const handleTriggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (candidateName.trim() && candidateEmail.trim() && candidatePhone.trim() && cvFile) {
      setIsFormSubmitting(true);
      
      // Simulate enterprise service parsing
      setTimeout(() => {
        setIsFormSubmitting(false);
        setFormCompleted(true);
        setTimeout(() => {
          // resetting form states
          setCandidateName('');
          setCandidateEmail('');
          setCandidatePhone('');
          setPortfolioLink('');
          setCoverLetterText('');
          setCvFile(null);
          setFormCompleted(false);
          setSelectedRoleForJobForm(null);
        }, 5000);
      }, 2000);
    }
  };

  return (
    <div className="space-y-8 sm:space-y-16" id="careers-section-container">
      
      {/* 1. Header segment */}
      <section className="text-center max-w-3xl mx-auto space-y-2 sm:space-y-4 animate-fade-in" id="careers-header">
        <span className="text-[#0057FF] font-sans text-xs font-bold uppercase tracking-widest block">
          Scale with Revolution
        </span>
        <h1
          className={`font-display text-3xl sm:text-5xl font-bold tracking-tight ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}
          id="careers-title"
        >
          Join Our Elite Innovation Hub
        </h1>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-650'}`} id="careers-subtitle">
          We are continuously sourcing elite layout developers, full-stack architects, digital marketing strategists, and polished corporate staffing hostesses.
        </p>
      </section>

      {/* 2. Structured Positions Board */}
      <section className="max-w-4xl mx-auto space-y-6" id="careers-board-section">
        {careersData.map((role) => {
          const isExpanded = expandedOfferId === role.id;
          return (
            <div
              key={role.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? isDarkMode
                    ? 'bg-[#152353] border-[#00D4FF] shadow-lg'
                    : 'bg-slate-50 border-[#0057FF] shadow-md'
                  : isDarkMode
                  ? 'bg-[#111C40] border-[#1E3A8A]/30 text-white hover:border-[#0057FF]/40'
                  : 'bg-white border-slate-100 text-slate-800 hover:border-slate-200 shadow-sm'
              }`}
              id={`career-div-${role.id}`}
            >
              {/* Row Banner clickable */}
              <div
                className="p-4 sm:p-6 cursor-pointer flex flex-col md:flex-row justify-between md:items-center gap-3.5 sm:gap-4"
                onClick={() => toggleExpandOffer(role.id)}
                id={`career-row-inner-${role.id}`}
              >
                <div className="space-y-2" id={`role-text-headers-${role.id}`}>
                  <div className="flex flex-wrap items-center gap-2" id={`role-badges-${role.id}`}>
                    <span className="text-[10px] font-mono font-bold uppercase text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded">
                      {role.department}
                    </span>
                    <span className="text-[10px] font-mono tracking-wide text-gray-400 flex items-center gap-1">
                      <Clock size={10} />
                      <span>{role.type}</span>
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                    {role.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-gray-550 dark:text-gray-400" id={`role-meta-${role.id}`}>
                    <div className="flex items-center gap-1">
                      <MapPin size={12} className="text-[#0057FF]" />
                      <span>{role.location}</span>
                    </div>
                    <span className="text-gray-300 dark:text-gray-700">|</span>
                    <div className="flex items-center gap-1">
                      <Briefcase size={12} className="text-[#00D4FF]" />
                      <span>EXP: {role.experience}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0" id={`action-row-${role.id}`}>
                  <span className="text-xs font-mono font-semibold text-[#0057FF] dark:text-[#38BDF8]">
                    {isExpanded ? 'Collapse Roles Details' : 'Investigate Opening Duties'}
                  </span>
                  <div className="text-gray-400" id={`arrow-ind-box-${role.id}`}>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>
              </div>

              {/* Expansions */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden border-t border-gray-200 dark:border-gray-750 bg-black/5 dark:bg-black/10"
                    id={`role-details-drawer-${role.id}`}
                  >
                    <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-300 leading-relaxed" id={`role-main-description-${role.id}`}>
                        {role.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id={`duties-benefits-grid-${role.id}`}>
                        {/* Requirements */}
                        <div className="space-y-3" id={`role-reqs-block-${role.id}`}>
                          <h4 className="text-xs font-mono font-bold tracking-wider text-[#0057FF] dark:text-[#38BDF8] uppercase">Mandate Requirements</h4>
                          <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-300" id={`req-list-${role.id}`}>
                            {role.requirements.map((req, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-1.5" id={`req-li-${role.id}-${rIdx}`}>
                                <span className="text-[#00D4FF]">•</span>
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits */}
                        <div className="space-y-3" id={`role-benefits-block-${role.id}`}>
                          <h4 className="text-xs font-mono font-bold tracking-wider text-[#00D4FF] uppercase">Nexus Partner Benefits</h4>
                          <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-300" id={`ben-list-${role.id}`}>
                            {role.benefits.map((ben, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-1.5" id={`ben-li-${role.id}-${bIdx}`}>
                                <span className="text-emerald-500 font-bold">✓</span>
                                <span>{ben}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Apply triggers */}
                      <div className="pt-4 flex justify-end" id={`apply-action-${role.id}`}>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedRoleForJobForm(role)}
                          className="bg-[#0057FF] text-white px-6 py-3 rounded-xl text-xs font-semibold hover:bg-[#0047DD] flex items-center gap-1.5 cursor-pointer"
                          id={`apply-open-btn-${role.id}`}
                        >
                          <span>Draft Secure Application</span>
                          <ArrowRight size={12} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </section>

      {/* 3. Drop-in Application Form Modal Overlay */}
      <AnimatePresence>
        {selectedRoleForJobForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-55 bg-[#060C1C]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            id="job-application-overlay"
            onClick={() => {
              setSelectedRoleForJobForm(null);
              setFormCompleted(false);
            }}
          >
            <motion.div
               initial={{ scale: 0.95, opacity: 0, y: 15 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.95, opacity: 0, y: 15 }}
               transition={{ type: 'spring', stiffness: 350, damping: 28 }}
               className={`w-full max-w-xl rounded-2xl sm:rounded-3xl border shadow-2xl p-4 sm:p-8 space-y-4 sm:space-y-6 max-h-[92vh] overflow-y-auto relative ${
                 isDarkMode
                   ? 'bg-[#111C40] border-[#1E3A8A]/50 text-white'
                   : 'bg-white border-slate-100 text-[#1a1a1a]'
               }`}
              id="job-form-modal"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Absolute close button */}
              <button
                onClick={() => {
                  setSelectedRoleForJobForm(null);
                  setFormCompleted(false);
                }}
                className={`absolute top-5 right-5 cursor-pointer transition-colors ${
                  isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-slate-900'
                }`}
                id="close-job-modal-btn"
              >
                <X size={18} />
              </button>

              {formCompleted ? (
                <div className="text-center py-10 space-y-4" id="job-success-block">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto" id="success-chk-wrap">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="font-display font-bold text-2xl tracking-tight text-white dark:text-white">Application Recorded Successfully!</h3>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Our talent parsing systems have logged your profile: "{cvFile?.name}". An executive partner coordinator will reach out over text or mail if short-listed. Stay synced.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit} className="space-y-4" id="candidate-apply-form">
                  <div className="space-y-1.5" id="form-header-labels">
                    <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] uppercase font-bold">Candidate Sourcing Platform</span>
                    <h3 className="font-display font-bold text-lg sm:text-2xl tracking-tight leading-none text-slate-900 dark:text-white">
                      Apply for: {selectedRoleForJobForm.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">DEPARTMENT: {selectedRoleForJobForm.department}</p>
                  </div>

                  {/* Candidate Name */}
                  <div className="space-y-1.5" id="f-g-name">
                    <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={candidateName}
                      onChange={(e) => setCandidateName(e.target.value)}
                      placeholder="Siddharth Roy"
                      className="w-full p-3 text-xs rounded-xl focus:outline-none bg-gray-50 dark:bg-gray-800/85 border border-slate-250 dark:border-gray-700 focus:ring-1 focus:ring-[#0057FF] text-slate-900 dark:text-white"
                      id="cand-name-input"
                    />
                  </div>

                  {/* Contact Coordinates */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="f-g-coords">
                    <div className="space-y-1.5" id="coord-email-box">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Mail Coordinates *</label>
                      <input
                        type="email"
                        required
                        value={candidateEmail}
                        onChange={(e) => setCandidateEmail(e.target.value)}
                        placeholder="siddharth@org.com"
                        className="w-full p-3 text-xs rounded-xl focus:outline-none bg-gray-50 dark:bg-gray-800/85 border border-slate-250 dark:border-gray-700 focus:ring-1 focus:ring-[#0057FF] text-slate-900 dark:text-white"
                        id="cand-email-input"
                      />
                    </div>
                    <div className="space-y-1.5" id="coord-phone-box">
                      <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Contact Phone *</label>
                      <input
                        type="tel"
                        required
                        value={candidatePhone}
                        onChange={(e) => setCandidatePhone(e.target.value)}
                        placeholder="+91 99880 11223"
                        className="w-full p-3 text-xs rounded-xl focus:outline-none bg-gray-50 dark:bg-gray-800/85 border border-slate-250 dark:border-gray-700 focus:ring-1 focus:ring-[#0057FF] text-slate-900 dark:text-white"
                        id="cand-phone-input"
                      />
                    </div>
                  </div>

                  {/* Workspace / portfolio links */}
                  <div className="space-y-1.5" id="f-g-portfolio">
                    <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Portfolio / GitHub Coordinates</label>
                    <input
                      type="url"
                      value={portfolioLink}
                      onChange={(e) => setPortfolioLink(e.target.value)}
                      placeholder="https://github.com/or-portfolio"
                      className="w-full p-3 text-xs rounded-xl focus:outline-none bg-gray-50 dark:bg-gray-800/85 border border-slate-250 dark:border-gray-700 focus:ring-1 focus:ring-[#0057FF] text-slate-900 dark:text-white"
                      id="cand-portfolio-input"
                    />
                  </div>

                  {/* Advanced Drag & Drop Target for File Selection */}
                  <div className="space-y-1.5" id="f-g-cv">
                    <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Upload Professional CV (PDF/DOC) *</label>
                    
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={handleTriggerFileSelect}
                      className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                        dragActive
                          ? 'border-[#00D4FF] bg-[#00D4FF]/5'
                          : cvFile
                          ? 'border-emerald-500/50 bg-emerald-500/5'
                          : 'border-slate-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-850/40 hover:border-slate-400 dark:hover:border-gray-600'
                      }`}
                      id="cv-drag-target"
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        required={!cvFile}
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        id="cv-hidden-input"
                      />
                      
                      {cvFile ? (
                        <div className="flex items-center justify-center gap-2 text-emerald-500 dark:text-emerald-400" id="file-attached-info">
                          <FileText size={20} />
                          <span className="text-xs font-medium">{cvFile.name} ({(cvFile.size / 1024).toFixed(1)} KB)</span>
                        </div>
                      ) : (
                        <div className="space-y-2 text-slate-500 dark:text-slate-400" id="drag-prompt-wrap">
                          <UploadCloud size={24} className="mx-auto text-[#0057FF] dark:text-gray-500" />
                          <p className="text-xs">Drag and drop your resume file here or <span className="text-[#0057FF] font-semibold underline">browse folders</span></p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500">PDF, DOC, or DOCX up to 4MB sizes permitted</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pitch Letter */}
                  <div className="space-y-1.5" id="f-g-intro">
                    <label className="text-xs font-mono font-semibold text-gray-400 uppercase">Pitch Statement / Brief Introduction</label>
                    <textarea
                      rows={2}
                      value={coverLetterText}
                      onChange={(e) => setCoverLetterText(e.target.value)}
                      placeholder="Briefly pitch what sets your engineering or coordination skills apart..."
                      className="w-full p-3 text-xs rounded-xl focus:outline-none bg-gray-50 dark:bg-gray-800/85 border border-slate-250 dark:border-gray-700 focus:ring-1 focus:ring-[#0057FF] text-slate-900 dark:text-white resize-none"
                      id="cand-pitch-input"
                    />
                  </div>

                  {/* Verification Actions */}
                  <div className="pt-3.5 flex justify-between items-center gap-4" id="apply-actions-bar">
                    <p className="text-[10px] text-gray-500 leading-tight">* Required fields for secure database schema submission</p>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isFormSubmitting}
                      className="bg-[#0057FF] hover:bg-[#0047DD] text-white px-6 py-3 rounded-xl text-xs font-bold uppercase transition-all shadow-[0_4px_12px_rgba(0,87,255,0.4)] disabled:opacity-40 cursor-pointer"
                      id="submit-candidate-form-btn"
                    >
                      {isFormSubmitting ? 'Parsing Files...' : 'Submit Application'}
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
