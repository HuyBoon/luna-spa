'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { X, Phone, MapPin, ChevronRight, MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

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
          {/* Backdrop with premium blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-secondary/60 backdrop-blur-md z-[190] lg:hidden"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 left-0 w-[85vw] max-w-[320px] bg-white z-[200] lg:hidden flex flex-col shadow-2xl rounded-r-[40px] overflow-hidden"
          >
            {/* Header: Logo & Close */}
            <div className="p-8 pb-10 flex justify-between items-center bg-white relative">
              <div className="relative w-28 h-12">
                <Image 
                  src="/logo-luna.png" 
                  alt="Luna Spa Logo" 
                  fill
                  className="object-contain"
                />
              </div>
              <button 
                onClick={onClose} 
                className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all shadow-sm"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-2">
              <div className="mb-8">
                <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-secondary/30">Danh mục menu</span>
              </div>
              
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                    >
                      <Link 
                        href={link.href} 
                        onClick={onClose}
                        className={`flex items-center justify-between py-4 border-b border-gray-50 transition-all duration-300 ${
                          isActive ? 'text-primary' : 'text-secondary/80 hover:text-primary'
                        }`}
                      >
                        <span className={`text-[13px] font-bold uppercase tracking-[0.2em] ${isActive ? 'translate-x-2' : ''} transition-transform`}>
                          {link.name}
                        </span>
                        {isActive && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-12 pt-10 border-t border-gray-50 flex flex-col gap-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-9 h-9 bg-surface rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone size={14} />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-secondary/30 mb-0.5">Hotline hỗ trợ</p>
                    <p className="text-xs font-bold text-secondary">0372 139 539</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-9 h-9 bg-surface rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <MapPin size={14} />
                  </div>
                  <div>
                    <p className="text-[8px] uppercase tracking-widest font-bold text-secondary/30 mb-0.5">Địa chỉ</p>
                    <p className="text-[10px] text-secondary/60 leading-tight">Phước Bửu, Xuyên Mộc, BR-VT</p>
                  </div>
                </div>
              </div>

              {/* Socials inside menu */}
              <div className="flex gap-4 mt-10">
                {[FacebookIcon, InstagramIcon, MessageCircle].map((Icon, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-lg border border-secondary/5 flex items-center justify-center text-secondary/40 hover:bg-secondary hover:text-white transition-all">
                    <Icon size={14} strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>

            {/* Premium Bottom Action */}
            <div className="p-8 bg-surface/30 mt-auto">
              <Link 
                href="/lien-he" 
                onClick={onClose}
                className="btn-primary w-full py-5 text-[9px] flex items-center justify-center gap-3 shadow-premium"
              >
                Đặt lịch tư vấn ngay
              </Link>
              <p className="text-[8px] text-center text-secondary/30 mt-4 uppercase tracking-widest font-bold">Luna Spa Xuyên Mộc &copy; 2024</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileNav;
