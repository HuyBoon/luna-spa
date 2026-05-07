'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, ShieldCheck, Microscope, GraduationCap } from 'lucide-react';

const features = [
  {
    id: '01',
    title: 'Không gian sang trọng',
    description: 'Kiến trúc tối giản, ánh sáng dịu nhẹ cùng hương thơm tinh tế tạo nên một thiên đường thư giãn thực thụ.',
    image: '/images/hero.png',
    icon: <Sparkles size={24} />
  },
  {
    id: '02',
    title: 'Công nghệ hiện đại',
    description: 'Sở hữu các thiết bị thẩm mỹ tối tân nhất thế giới, đạt chuẩn FDA về độ an toàn và hiệu quả điều trị.',
    image: '/images/skincare.png',
    icon: <Microscope size={24} />
  },
  {
    id: '03',
    title: 'Sản phẩm an toàn',
    description: 'Cam kết sử dụng 100% dược mỹ phẩm cao cấp, lành tính và được kiểm chứng lâm sàng khắt khe.',
    image: '/images/products.png',
    icon: <ShieldCheck size={24} />
  },
  {
    id: '04',
    title: 'Đào tạo chuyên sâu',
    description: 'Đội ngũ chuyên gia giàu kinh nghiệm, không chỉ làm đẹp mà còn truyền cảm hứng và kiến thức.',
    image: '/images/hero.png',
    icon: <GraduationCap size={24} />
  }
];

const Features = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 text-primary mb-6"
            >
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.5em]">Tầm nhìn & Giá trị</span>
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-lora italic leading-tight text-secondary">
              Tại Sao Chọn <span className="text-primary not-italic font-bold">Luna Spa?</span>
            </h2>
          </div>
          <p className="text-secondary/50 max-w-sm font-light leading-relaxed text-sm lg:text-right">
            Chúng tôi không chỉ chăm sóc sắc đẹp, chúng tôi kiến tạo sự tự tin và hạnh phúc thông qua những trải nghiệm tinh tế nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative h-[450px] rounded-[60px] overflow-hidden mb-10 transition-all duration-700 group-hover:rounded-[100px] shadow-sm hover:shadow-2xl">
                <Image 
                  src={feature.image} 
                  alt={feature.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Floating ID Tag */}
                <span className="absolute top-10 left-10 text-white/20 text-7xl font-lora font-black italic select-none group-hover:text-primary/40 transition-colors duration-500">
                  {feature.id}
                </span>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-12 flex flex-col justify-end text-white">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-6 scale-0 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 text-xs font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Minimalist Indicator Line */}
              <div className="w-full h-[1px] bg-secondary/5 relative overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  whileInView={{ x: '100%' }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
