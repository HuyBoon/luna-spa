'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';

interface BreadcrumbProps {
  title: string;
  paths: { name: string; href?: string }[];
}

const Breadcrumb = ({ title, paths }: BreadcrumbProps) => {
  return (
    <section className="pt-48 pb-32 bg-secondary relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/breadcumb.png" 
          alt="Background" 
          fill 
          sizes="100vw"
          className="object-cover opacity-60"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-transparent to-secondary" /> */}
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] mb-12"
        >
          <Link href="/" className="hover:text-primary transition-colors flex items-center gap-2">
            <Home size={12} /> Trang chủ
          </Link>
          {paths.map((path, index) => (
            <div key={index} className="flex items-center gap-3 whitespace-nowrap">
              <ChevronRight size={12} />
              {path.href ? (
                <Link href={path.href} className="hover:text-primary transition-colors">
                  {path.name}
                </Link>
              ) : (
                <span className="text-primary">{path.name}</span>
              )}
            </div>
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl md:text-4xl font-lora italic text-white leading-tight"
        >
          {title}
        </motion.h1>
      </div>
      
      {/* Wave/Curve detail at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-white rounded-t-[100px] z-10" />
    </section>
  );
};

export default Breadcrumb;
