'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-32 right-6 z-[160] w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all duration-500 border border-secondary/5 group"
        >
          {/* Orbital Ring like right bar */}
          <div className="absolute -inset-2 border border-primary/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
          
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
          
          {/* Tooltip */}
          <span className="absolute right-20 px-4 py-2 bg-secondary text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl">
            Cuộn lên đầu
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
