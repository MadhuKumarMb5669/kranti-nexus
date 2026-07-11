import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare, Send, X } from 'lucide-react';

interface FloatingButtonsProps {
  isDarkMode: boolean;
}

export default function FloatingButtons({ isDarkMode }: FloatingButtonsProps) {
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [showWADrawer, setShowWADrawer] = useState(false);
  const [waMessage, setWaMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollBtn(true);
      } else {
        setShowScrollBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (waMessage.trim()) {
      const templateMessage = encodeURIComponent(
        `Hello Kranti Nexus Team,\n\nI am reaching out regarding a professional inquiry: "${waMessage}".\n\nPlease connect me with a consultant.`
      );
      // Official WhatsApp API link with encoded body elements
      window.open(`https://api.whatsapp.com/send?phone=919743157440&text=${templateMessage}`, '_blank', 'referrerpolicy=no-referrer');
      setWaMessage('');
      setShowWADrawer(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3" id="floating-actions-dock">
      {/* WhatsApp Floating Dialog Panel with AnimatePresence */}
      <AnimatePresence>
        {showWADrawer && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className={`absolute bottom-18 right-0 w-80 rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.25)] border overflow-hidden transition-all duration-300 ${
              isDarkMode
                ? 'bg-[#111C40] border-[#1E3A8A]/50 text-white'
                : 'bg-white border-gray-100 text-[#1A1A1A]'
            }`}
            id="whatsapp-chat-box"
          >
            {/* Header segment representing executive staff */}
            <div className="bg-[#25D366] text-white p-4 flex justify-between items-center" id="whatsapp-box-header">
              <div className="flex items-center gap-2.5" id="wa-staff-info">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm" id="wa-avatar">
                  KN
                </div>
                <div id="wa-staff-text">
                  <h4 className="font-display font-semibold text-xs leading-none">Nexus Advisory</h4>
                  <span className="text-[10px] opacity-90 font-medium tracking-wide mt-1 block">Typically replies in under 5 mins</span>
                </div>
              </div>
              <button
                onClick={() => setShowWADrawer(false)}
                className="text-white/80 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded"
                id="close-wa-btn"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form message typing box */}
            <form onSubmit={handleWASubmit} className="p-4 space-y-3" id="wa-chat-form">
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Hey there! 👋 Need a fast strategic consultation on your web development, brand campaign, or promoter staffing needs? Shoot us a message:
              </p>
              <textarea
                required
                rows={2}
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                placeholder="e.g., I need a corporate portal..."
                className={`w-full p-2.5 rounded-lg text-xs focus:ring-1 focus:ring-[#25D366] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] transition-all border ${
                  isDarkMode
                    ? 'bg-gray-800 border-gray-700 text-white'
                    : 'bg-gray-50 border-gray-200 text-[#1a1a1a]'
                }`}
                id="wa-chat-textarea"
              />
              <button
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#20ba54] text-white py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_4px_10px_rgba(37,211,102,0.2)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                id="wa-send-btn"
              >
                <Send size={12} />
                <span>Initiate Secure WhatsApp</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Trigger WhatsApp Circular Toggle */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setShowWADrawer(!showWADrawer)}
        className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_4px_18px_rgba(37,211,102,0.4)] cursor-pointer z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        title="Chat on WhatsApp"
        id="whatsapp-fab-trigger"
      >
        <MessageSquare size={22} className={showWADrawer ? 'rotate-90 transition-transform duration-300' : 'transition-transform duration-300'} />
      </motion.button>

      {/* Floating Back To Top Button with AnimatePresence */}
      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 15 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-[0_4px_10px_rgba(0,0,0,0.15)] transition-all border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2 ${
              isDarkMode
                ? 'bg-[#111C40] border-[#1E3A8A]/50 text-[#00D4FF] hover:bg-[#1C2A5C]'
                : 'bg-white border-gray-100 text-[#0057FF] hover:bg-gray-50'
            }`}
            title="Scroll to Top"
            id="back-to-top-fab-trigger"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
