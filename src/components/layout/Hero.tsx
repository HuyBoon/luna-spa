'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, ChevronRight, ChevronLeft } from 'lucide-react';

const sliderImages = [
  { src: '/images/hero.png', line1: 'Nâng Tầm', line2: 'Vẻ Đẹp Việt' },
  { src: '/images/skincare.png', line1: 'Chăm Sóc', line2: 'Chuyên Sâu' },
  { src: '/images/hero.png', line1: 'Công Nghệ', line2: 'Hiện Đại' }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center bg-beige overflow-hidden pt-32 pb-20">
      {/* Decorative Text - Fixed Position */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0 opacity-[0.03]">
        <h2 className="text-[25vw] font-lora font-black text-secondary leading-none uppercase tracking-tighter">
          LUNA
        </h2>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Content: 7 Columns - Stable Layout */}
          <div className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1 min-h-[500px] justify-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 text-primary"
            >
              <div className="w-12 h-[1px] bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.5em]">Luna Spa Beauty Academy</span>
            </motion.div>

            {/* Fixed Height Heading Container */}
            <div className="relative h-[120px] md:h-[180px] lg:h-[240px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.h1 
                  key={currentSlide}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl md:text-7xl lg:text-[100px] text-secondary leading-[0.9] font-bold absolute inset-0 flex flex-col justify-center"
                >
                  <div>
                    {sliderImages[currentSlide].line1} <br />
                    <span className="text-primary italic font-light">
                      {sliderImages[currentSlide].line2}
                    </span>
                  </div>
                </motion.h1>
              </AnimatePresence>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-secondary/60 max-w-xl leading-relaxed font-light h-[60px] md:h-[80px]"
            >
              Luna Spa tự hào là địa chỉ làm đẹp uy tín với các công nghệ tiên tiến nhất, mang lại vẻ đẹp tự nhiên và sự tự tin cho bạn.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8 items-center mt-6"
            >
              <Link href="#contact" className="btn-primary px-12 py-5 group flex items-center gap-3">
                Đặt lịch tư vấn <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link href="#services" className="text-[11px] font-bold uppercase tracking-[0.3em] hover:text-primary transition-all flex items-center gap-2 group">
                Khám phá dịch vụ 
                <span className="w-8 h-[1px] bg-secondary group-hover:w-12 group-hover:bg-primary transition-all" />
              </Link>
            </motion.div>

            {/* Trust Indicators - Fixed Position */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex items-center gap-8 border-t border-secondary/5 pt-12"
            >
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 md:w-14 md:h-14 rounded-full border-4 border-beige bg-white shadow-xl overflow-hidden ring-1 ring-secondary/5">
                    <Image 
                      src={`https://i.pravatar.cc/100?u=${i+20}`} 
                      alt="User" 
                      width={56} 
                      height={56} 
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-primary mb-1">
                  {[1, 2, 3, 4, 5].map(s => <Sparkles key={s} size={12} fill="currentColor" />)}
                </div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary">
                  5,000+ Khách hàng hài lòng tại Xuyên Mộc
                </p>
              </div>
            </motion.div>
          </div>

          {/* Image Slider: 5 Columns */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative aspect-[3/4] w-full max-w-[500px] lg:max-w-none mx-auto">
              {/* Background Frame */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-primary/20 rounded-[60px] z-0" />
              
              <div className="relative w-full h-full rounded-[60px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] z-10 bg-gray-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image 
                      src={sliderImages[currentSlide].src} 
                      alt="Luna Spa" 
                      fill 
                      className="object-cover"
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent opacity-60" />
                  </motion.div>
                </AnimatePresence>

                {/* Slider Controls */}
                <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end z-20">
                  <div className="flex gap-2">
                    {sliderImages.map((_, i) => (
                      <button 
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-10 bg-primary' : 'w-4 bg-white/30'}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length)}
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button 
                      onClick={() => setCurrentSlide((prev) => (prev + 1) % sliderImages.length)}
                      className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Rotating Element */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 md:-top-8 md:-right-8 w-20 h-20 md:w-28 md:h-28 bg-primary/10 rounded-full backdrop-blur-xl border border-primary/20 flex items-center justify-center z-20"
              >
                <div className="text-[7px] md:text-[9px] font-bold uppercase tracking-widest text-primary text-center px-4 leading-tight">
                  Luna Spa Exclusive Experience
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
