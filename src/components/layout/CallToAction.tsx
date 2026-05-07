'use client';

import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CallToAction = () => {
  return (
    <section className="pt-24 pb-0 px-8 bg-transparent relative z-30">
      <div className="max-w-[1400px] mx-auto relative">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-[40px] md:rounded-[60px] overflow-hidden bg-primary p-10 md:p-16 text-white text-center -mb-32 shadow-2xl"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <div className="h-[1px] w-8 bg-white/40" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em] text-white/80">Trải nghiệm đẳng cấp</span>
              <div className="h-[1px] w-8 bg-white/40" />
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-lora italic leading-tight mb-6">
              Sẵn Sàng Để Tỏa Sáng <br />
              <span className="not-italic font-bold">Cùng Luna Spa?</span>
            </h2>

            <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Đừng để những lo âu làm phai mờ vẻ đẹp của bạn. Hãy để đội ngũ Luna Spa chăm sóc và giúp bạn tìm lại sự tự tin ngay hôm nay.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/lien-he" 
                className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] shadow-xl hover:bg-secondary hover:text-white transition-all duration-500 flex items-center justify-center gap-3 group"
              >
                Đặt lịch tư vấn <Calendar size={16} className="group-hover:rotate-12 transition-transform" />
              </Link>
              
              <a 
                href="tel:0372139539" 
                className="w-full sm:w-auto bg-primary-dark/30 border border-white/20 backdrop-blur-md px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all duration-500 flex items-center justify-center gap-3"
              >
                <Phone size={16} /> Hotline: 0372 139 539
              </a>
            </div>

            <p className="mt-10 text-white/40 text-[9px] uppercase tracking-widest font-bold flex items-center justify-center gap-2">
              <ArrowRight size={10} /> Nhận ngay ưu đãi cho lần trải nghiệm đầu tiên
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
