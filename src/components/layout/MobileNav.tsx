'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { X, Phone, MapPin, ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

const MobileNav = ({ isOpen, onClose, navLinks }: MobileNavProps) => {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-secondary/40 backdrop-blur-sm z-[190] lg:hidden"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 left-0 w-[90vw] max-w-[320px] bg-white z-[200] lg:hidden flex flex-col shadow-xl rounded-r-[50px] overflow-hidden"
          >
            {/* Header in Mobile Menu */}
            <div className="p-8 pb-4 flex justify-between items-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Image   src="/logo-luna.png"  alt="Logo" width={32} height={32} className="brightness-0 invert" />
              </div>
              <button 
                onClick={onClose} 
                className="w-10 h-10 bg-beige rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6">
              <div className="mb-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-secondary/30">Menu Navigation</span>
              </div>
              
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link 
                      key={link.name} 
                      href={link.href} 
                      onClick={onClose}
                      className={`flex items-center justify-between p-4 rounded-3xl transition-all duration-500 ${
                        isActive 
                          ? 'bg-primary text-white shadow-lg translate-x-2' 
                          : 'text-secondary hover:bg-beige/50'
                      }`}
                    >
                      <span className="text-xl font-lora italic font-medium">{link.name}</span>
                      {isActive && <ChevronRight size={18} />}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col gap-8">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-beige rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-secondary/30">Hotline</p>
                    <p className="text-sm font-bold text-secondary">0372 139 539</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-beige rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-secondary/30">Location</p>
                    <p className="text-[11px] text-secondary/60 leading-tight">Phước Bửu, Xuyên Mộc</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="p-8 bg-beige/30 border-t border-white/20">
              <Link 
                href="/lien-he" 
                onClick={onClose}
                className="w-full bg-secondary text-white py-5 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-primary transition-colors"
              >
                Đặt lịch tư vấn
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileNav;
