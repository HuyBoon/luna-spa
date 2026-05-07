'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Heart, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-40 bg-white relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-40 left-[-5%] w-[600px] h-[600px] rounded-full bg-surface blur-[120px]" />
        <div className="absolute bottom-40 right-[-5%] w-[500px] h-[500px] rounded-full bg-primary blur-[120px]" />
      </div>
      
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Premium Image Composition */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 relative"
          >
            {/* Main Image with Premium Frame */}
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-8 border-white bg-white">
              <div className="aspect-[4/5] lg:h-[750px] relative">
                <Image 
                  src="/images/luna-story.jpg" 
                  alt="Luna Spa Atmosphere" 
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                />
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-10 -right-6 md:right-0 bg-white p-10 rounded-[40px] shadow-premium z-20 hidden md:block max-w-[280px]">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center text-primary mb-6">
                  <Sparkles size={32} />
                </div>
                <strong className="text-5xl font-lora italic text-secondary mb-2">10+</strong>
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-secondary/40 leading-relaxed">
                  Năm kinh nghiệm chăm sóc sắc đẹp
                </p>
              </div>
            </div>

            {/* Decorative organic element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-surface rounded-full blur-3xl opacity-60 -z-10" />
          </motion.div>

          {/* Right Side: Elegant Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="flex items-center gap-4 text-primary mb-8">
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.5em]">Về Luna Spa</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl leading-[1.1] mb-10">
              Đánh Thức Vẻ Đẹp <br />
              <span className="text-primary italic font-light font-lora">Từ Bên Trong</span>
            </h2>
            
            <div className="space-y-8 text-secondary/60 font-light leading-relaxed text-lg mb-12">
              <p>
                Chào mừng quý khách đến với <strong className="text-secondary font-medium italic">Luna Spa Xuyên Mộc</strong> – chốn bình yên lý tưởng để bạn tìm lại sự cân bằng cho cả cơ thể lẫn tinh thần.
              </p>
              <p>
                Giữa nhịp sống hối hả, Luna Spa ra đời với sứ mệnh trở thành <span className="text-primary font-medium italic">“trạm sạc năng lượng”</span> cho cộng đồng, nơi mỗi khách hàng đều được trải nghiệm những dịch vụ làm đẹp an toàn, chất lượng nhất.
              </p>

              {/* Sub-sections with icons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-100">
                <div className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <Heart size={18} />
                  </div>
                  <div>
                    <h4 className="text-secondary font-bold text-sm uppercase tracking-wider mb-2">Sứ mệnh</h4>
                    <p className="text-sm leading-relaxed">Đánh thức vẻ đẹp tự nhiên và nuôi dưỡng sức khỏe từ sâu bên trong.</p>
                  </div>
                </div>
                <div className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-secondary font-bold text-sm uppercase tracking-wider mb-2">Cam kết</h4>
                    <p className="text-sm leading-relaxed">Sử dụng dược mỹ phẩm lành tính, chính hãng, hiệu quả bền vững.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats and Call to Action */}
            <div className="flex flex-wrap items-center gap-12 pt-6">
               <div className="flex flex-col">
                  <span className="text-4xl font-lora text-secondary italic mb-1">5k+</span>
                  <span className="text-[10px] uppercase tracking-widest text-secondary/40 font-bold">Khách hàng tin dùng</span>
               </div>
               <div className="flex flex-col">
                  <span className="text-4xl font-lora text-secondary italic mb-1">20+</span>
                  <span className="text-[10px] uppercase tracking-widest text-secondary/40 font-bold">Chuyên gia tận tâm</span>
               </div>
               <div className="lg:ml-auto pt-6 lg:pt-0">
                 <Link href="/gioi-thieu" className="btn-primary">Tìm hiểu thêm</Link>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
