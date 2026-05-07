'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingBag, Eye, Star } from 'lucide-react';
import Link from 'next/link';

const products = [
  {
    name: 'Alpha Arbutin 5%',
    price: '500.000 đ',
    image: '/images/products.png',
    tag: 'Bán chạy'
  },
  {
    name: 'Meduskin Alpha Arbutin 10%',
    price: '1.200.000 đ',
    image: '/images/products.png',
    tag: 'Cao cấp'
  },
  {
    name: 'Meduskin Serum Tẩy Da Chết',
    price: '380.000 đ',
    image: '/images/products.png',
    tag: 'Mới'
  },
  {
    name: 'Nước Xịt Khoáng Dưỡng Ẩm',
    price: '480.000 đ',
    image: '/images/products.png',
    tag: 'Tự nhiên'
  }
];

const Products = () => {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-8">
        
        <div className="flex flex-col items-center text-center mb-24">
          <div className="flex items-center gap-4 text-primary mb-6">
            <div className="h-[2px] w-12 bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Premium Skincare</span>
            <div className="h-[2px] w-12 bg-primary" />
          </div>
          <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
            Mỹ Phẩm <span className="text-primary italic font-light">Meduskin</span>
          </h2>
          <p className="text-secondary/60 max-w-2xl font-light leading-relaxed text-lg">
            Khám phá bí quyết làn da không tuổi với dòng sản phẩm độc quyền được nghiên cứu chuyên sâu cho làn da phụ nữ Việt.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((product, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] bg-surface rounded-3xl overflow-hidden group mb-8 shadow-sm transition-all duration-700 hover:shadow-xl">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-12 transition-transform duration-1000 group-hover:scale-110"
                />
                
                {/* Modern Hover Actions */}
                <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
                  <button className="w-14 h-14 bg-white text-secondary rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300 shadow-xl scale-90 group-hover:scale-100">
                    <ShoppingBag size={22} />
                  </button>
                  <button className="w-14 h-14 bg-white text-secondary rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-300 shadow-xl scale-90 group-hover:scale-100">
                    <Eye size={22} />
                  </button>
                </div>
                
                <span className="absolute top-6 left-6 bg-secondary text-white text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full shadow-lg">
                  {product.tag}
                </span>
              </div>
              
              <div className="px-2">
                <div className="flex items-center gap-1 text-primary mb-3">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} fill="currentColor" />)}
                </div>
                <h3 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-xl font-lora font-black text-secondary italic">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-24 text-center">
          <Link href="/cua-hang" className="btn-outline">Khám phá tất cả sản phẩm</Link>
        </div>
      </div>
    </section>
  );
};

export default Products;
