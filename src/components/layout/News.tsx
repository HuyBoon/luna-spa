'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

const articles = [
  {
    title: 'Làm trắng da mặt hoàn hảo bằng công nghệ Baby Skin',
    description: 'Khám phá bí quyết sở hữu làn da trắng sáng bật tone chỉ sau một liệu trình duy nhất...',
    image: '/images/skincare.png',
    date: '20/05/2024'
  },
  {
    title: 'Xóa nốt ruồi - tẩy nốt ruồi bằng laser an toàn',
    description: 'Công nghệ Laser CO2 Fractional giúp xóa bỏ nốt ruồi tận gốc không để lại sẹo...',
    image: '/images/hero.png',
    date: '18/05/2024'
  },
  {
    title: 'Điều trị mụn hiệu quả bằng công nghệ Blue Light',
    description: 'Dứt điểm mụn viêm, mụn bọc và thâm mụn với ánh sáng sinh học hiện đại...',
    image: '/images/skincare.png',
    date: '15/05/2024'
  }
];

const News = () => {
  return (
    <section className="py-32 bg-beige">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 text-primary mb-6"
            >
              <div className="h-[2px] w-12 bg-primary" />
              <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Cẩm nang làm đẹp</span>
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-lora italic leading-tight text-secondary">
              Tin Tức <span className="text-primary not-italic font-bold">&</span> Hướng Dẫn
            </h2>
          </div>
          <Link href="/tin-tuc" className="btn-outline group">
            Xem tất cả bài viết
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={article.image} 
                  alt={article.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full flex items-center gap-2">
                  <Calendar size={12} className="text-primary" />
                  <span className="text-[10px] font-bold text-secondary">{article.date}</span>
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-bold text-secondary mb-6 group-hover:text-primary transition-colors leading-tight line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-secondary/50 text-sm font-light leading-relaxed mb-8 line-clamp-3">
                  {article.description}
                </p>
                <Link href="#" className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-primary group-hover:gap-5 transition-all">
                  Đọc tiếp <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
