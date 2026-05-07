'use client';

import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap, UserCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const services = [
  {
    title: 'Phun Xăm Thẩm Mỹ',
    description: 'Kỹ thuật phun chân mày, môi hiện đại mang lại vẻ đẹp tự nhiên, bền vững theo thời gian.',
    icon: <Sparkles size={32} />,
    image: '/images/skincare.png'
  },
  {
    title: 'Chăm Sóc Da Chuyên Sâu',
    description: 'Liệu trình điều trị mụn, nám và trẻ hóa làn da bằng công nghệ cao và dược mỹ phẩm độc quyền.',
    icon: <Heart size={32} />,
    image: '/images/hero.png'
  },
  {
    title: 'Triệt Lông Công Nghệ',
    description: 'Giải pháp triệt lông vĩnh viễn, không đau rát, giúp làn da trắng sáng và mịn màng hơn.',
    icon: <Zap size={32} />,
    image: '/images/skincare.png'
  },
  {
    title: 'Đào Tạo Học Viên',
    description: 'Chương trình đào tạo spa chuyên nghiệp từ cơ bản đến nâng cao cho các bạn trẻ đam mê.',
    icon: <UserCheck size={32} />,
    image: '/images/hero.png'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-primary relative overflow-hidden text-white">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          
          {/* Header Area (Sticky-like) */}
          <div className="lg:col-span-4 lg:sticky lg:top-40">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 text-white/60 mb-6"
            >
              <div className="h-[1px] w-12 bg-white/40" />
              <span className="text-[11px] font-bold uppercase tracking-[0.5em]">Dịch Vụ Độc Quyền</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-7xl mb-10 leading-tight font-lora italic">
              Nâng Tầm <br /> Trải Nghiệm
            </h2>
            
            <p className="text-white/70 text-lg font-light leading-relaxed mb-12">
              Chúng tôi kết hợp nghệ thuật làm đẹp thủ công với công nghệ hiện đại nhất để mang đến cho bạn kết quả hoàn hảo.
            </p>
            
            <Link href="/bang-gia" className="btn-primary-ghost flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.4em] hover:gap-8 transition-all group border-b border-white/20 pb-4 w-fit">
              Tất cả dịch vụ <ArrowRight size={16} className="text-white" />
            </Link>
          </div>

          {/* Services Grid (Mosaic) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative aspect-[4/5] rounded-[40px] overflow-hidden ${index % 2 !== 0 ? 'md:mt-20' : ''}`}
              >
                <Image 
                  src={service.image} 
                  alt={service.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] group-hover:grayscale-0"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 opacity-90 group-hover:opacity-100" />
                
                {/* Content */}
                <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">
                  <div className="mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-lora italic mb-4 group-hover:text-primary transition-colors duration-500">
                    {service.title}
                  </h3>
                  
                  <p className="text-white/60 text-sm font-light leading-relaxed h-0 group-hover:h-auto overflow-hidden transition-all duration-700 opacity-0 group-hover:opacity-100">
                    {service.description}
                  </p>
                  
                  <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Tìm hiểu thêm</span>
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
