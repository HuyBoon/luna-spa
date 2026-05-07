'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, ShoppingBag, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import MobileNav from './MobileNav';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Cửa hàng', href: '/cua-hang' },
    { name: 'Bảng giá', href: '/bang-gia' },
    { name: 'Tin tức', href: '/tin-tuc' },
    { name: 'Giới thiệu', href: '/gioi-thieu' },
    { name: 'Liên hệ', href: '/lien-he' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ease-in-out ${
        isScrolled 
          ? 'py-2 bg-white shadow-xl' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between">
        
        <Link href="/" className={`relative z-50 shrink-0 ${isScrolled ? '' : 'py-1'}`}>
          <div className={`
            relative transition-all duration-700 overflow-hidden flex items-center justify-center
            ${isScrolled 
              ? 'w-32 h-14 rounded-2xl' 
              : 'w-20 h-20 md:w-24 md:h-24 bg-primary rounded-full'
            }
          `}>
            {isScrolled ? (
              <Image 
                src="/logo-luna.png" 
                alt="Luna Spa Logo" 
                fill
                priority
                sizes="128px"
                className="object-contain"
              />
            ) : (
              <>
                <div className="transition-all duration-700 relative z-10 h-[80%] w-[80%]">
                  <Image 
                    src="/luna-logo.png" 
                    alt="Luna Spa Logo" 
                    fill
                    priority
                    sizes="120px"
                    className="object-contain transition-all duration-700 brightness-0 invert"
                  />
                </div>
                <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden transition-all duration-700 rounded-full">
                  <div className="shine" />
                </div>
              </>
            )}
          </div>
        </Link>

        {/* Navigation with Active Link Highlight */}
        <nav className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className="group relative whitespace-nowrap"
              >
                <span className={`text-[12px] font-bold uppercase tracking-[0.3em] transition-all duration-500 ${
                  isActive ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}>
                  {link.name}
                </span>
                <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-[2px] bg-primary transition-all duration-500 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-6 relative z-50">
          <div className="hidden sm:flex items-center bg-surface rounded-full px-4 py-2 text-secondary/40 focus-within:text-primary focus-within:shadow-md transition-all">
            <Search size={16} />
            <input type="text" placeholder="Tìm kiếm..." className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest px-3 w-24 whitespace-nowrap" />
          </div>
          
          <div className="flex items-center gap-2">
            <button className="p-2 hover:text-primary transition-colors relative group">
              <ShoppingBag size={20} strokeWidth={2} />
              <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-primary text-white text-[8px] flex items-center justify-center rounded-full font-bold shadow-md">0</span>
            </button>
            <button 
              className="lg:hidden p-2 text-secondary ml-2" 
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      <MobileNav 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        navLinks={navLinks} 
      />
    </header>
  );
};

export default Header;
