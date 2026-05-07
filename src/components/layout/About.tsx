'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

const About = () => {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Decorative side element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-beige -z-0" />
      
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* Image Side: 6 columns */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-premium aspect-[4/5] lg:aspect-auto lg:h-[700px]">
              <Image 
                src="/images/skincare.png" 
                alt="Luna Spa Atmosphere" 
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Experience Badge - High Contrast */}
            <div className="absolute -bottom-10 -right-10 bg-secondary text-white p-12 rounded-3xl shadow-2xl z-20 hidden md:block">
              <span className="block text-[10px] uppercase tracking-[0.3em] mb-4 text-primary">Est. Since</span>
              <strong className="text-6xl font-lora italic leading-none">2015</strong>
            </div>
          </motion.div>

          {/* Content Side: 6 columns */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col gap-8"
          >
            <div className="flex items-center gap-4 text-primary">
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Our Story</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl leading-[1.1]">
              Vẻ Đẹp Bắt Nguồn Từ <br />
              <span className="text-primary italic font-light">Sự An Yên</span>
            </h2>
            
            <div className="flex flex-col gap-6 text-secondary/60 font-light leading-relaxed text-lg">
              <p>
                Chào mừng quý khách đến với <strong className="text-secondary font-medium italic">Luna Spa Xuyên Mộc</strong> – chốn bình yên để bạn tìm lại sự cân bằng cho cả cơ thể lẫn tinh thần.
              </p>
              <p>
                Giữa nhịp sống hối hả, Luna Spa ra đời với mong muốn mang đến một không gian thư giãn lý tưởng, nơi mỗi khách hàng đều được chăm sóc tận tâm và trải nghiệm những dịch vụ làm đẹp an toàn, chất lượng nhất.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-12 my-10 py-10 border-y border-gray-100">
              <div>
                <h3 className="text-4xl font-lora text-secondary mb-2 italic">10+</h3>
                <p className="text-[10px] uppercase tracking-widest text-secondary/40 font-bold">Years Exp</p>
              </div>
              <div>
                <h3 className="text-4xl font-lora text-secondary mb-2 italic">5k+</h3>
                <p className="text-[10px] uppercase tracking-widest text-secondary/40 font-bold">Clients</p>
              </div>
              <div>
                <h3 className="text-4xl font-lora text-secondary mb-2 italic">20+</h3>
                <p className="text-[10px] uppercase tracking-widest text-secondary/40 font-bold">Experts</p>
              </div>
            </div>

            <Link href="/gioi-thieu" className="btn-primary self-start">Tìm hiểu thêm</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
