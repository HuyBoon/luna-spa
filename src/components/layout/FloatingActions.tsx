'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, MessageCircle } from 'lucide-react';

const actions = [
  { icon: <MessageCircle size={24} />, label: 'Zalo', href: '#', color: '#0068FF' },
  { icon: <MapPin size={24} />, label: 'Chỉ đường', href: '#', color: '#EA4335' },
  { icon: <Calendar size={24} />, label: 'Đặt lịch', href: '#', color: '#D4AF37' },
];

const FloatingActions = () => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/5 z-[150] flex flex-col gap-5">
      {actions.map((action, i) => (
        <motion.a
          key={i}
          href={action.href}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 + i * 0.1 }}
          className="group relative flex items-center justify-center w-14 h-14 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white shadow-2xl hover:bg-primary transition-all duration-500"
          style={{ 
            boxShadow: '0 10px 30px -10px rgba(0,0,0,0.3)',
            backgroundColor: 'rgba(224, 158, 123, 0.2)' // Using Primary tone but transparent
          }}
        >
          <div className="absolute -inset-2 border border-primary/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
          <div className="absolute -inset-4 border border-primary/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700" />

          {action.icon}
          
          <span className="absolute right-20 px-4 py-2 bg-secondary text-white text-[10px] font-bold uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl">
            {action.label}
          </span>
        </motion.a>
      ))}
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="w-[2px] h-20 bg-gradient-to-b from-primary/0 via-primary/40 to-primary/0 mx-auto mt-6" 
      />
    </div>
  );
};

export default FloatingActions;
