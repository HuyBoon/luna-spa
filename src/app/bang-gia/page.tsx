'use client';

import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FloatingActions from '@/components/layout/FloatingActions';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricing = [
  {
    category: 'Phun Xăm Thẩm Mỹ',
    services: [
      { name: 'Phun Mày Chạm Hạt Ombre', price: '2.500.000', featured: true },
      { name: 'Điêu Khắc Chân Mày Hairstrokes', price: '4.000.000' },
      { name: 'Phun Môi Collagen Phủ Bóng', price: '3.000.000', featured: true },
      { name: 'Khử Thâm Môi Nam/Nữ', price: '1.500.000' },
    ]
  },
  {
    category: 'Chăm Sóc & Điều Trị Da',
    services: [
      { name: 'Chăm Sóc Da Cơ Bản (Relaxing)', price: '350.000' },
      { name: 'Điều Trị Mụn Chuyên Sâu', price: '600.000', featured: true },
      { name: 'Hút Chì Thải Độc Tố', price: '450.000' },
      { name: 'Trẻ Hóa Da Công Nghệ HIFU', price: '5.000.000' },
    ]
  },
  {
    category: 'Triệt Lông Vĩnh Viễn',
    services: [
      { name: 'Triệt Lông Nách', price: '150.000' },
      { name: 'Triệt Lông Tay/Chân', price: '500.000', featured: true },
      { name: 'Triệt Lông Toàn Thân', price: '1.200.000' },
    ]
  }
];

export default function PricingPage() {
  return (
    <main>
      <InnerHeader />
      <Breadcrumb title="Bảng Giá" paths={[{ name: 'Bảng giá' }]} />
      
      <section className="py-32 bg-white">
        <div className="max-w-[1000px] mx-auto px-8">
          
          <div className="flex flex-col gap-24">
            {pricing.map((group, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="flex items-center gap-6 mb-12">
                  <h2 className="text-4xl font-lora italic text-secondary shrink-0">{group.category}</h2>
                  <div className="h-[1px] w-full bg-secondary/5" />
                </div>
                
                <div className="flex flex-col gap-4">
                  {group.services.map((s, j) => (
                    <div 
                      key={j} 
                      className={`group flex justify-between items-end py-6 border-b border-secondary/5 transition-all duration-500 hover:px-6 hover:bg-beige/30 rounded-2xl ${s.featured ? 'relative' : ''}`}
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <span className="text-lg font-bold text-secondary group-hover:text-primary transition-colors">{s.name}</span>
                          {s.featured && (
                            <span className="bg-primary/10 text-primary text-[8px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Phổ biến</span>
                          )}
                        </div>
                        <span className="text-xs text-secondary/40 font-light italic">Thời gian: 60 - 90 phút</span>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-2xl font-lora font-bold text-secondary">{s.price} đ</span>
                        <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all">
                          <span className="text-[9px] font-bold uppercase tracking-widest">Đặt lịch ngay</span>
                          <Check size={12} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-32 p-16 bg-secondary rounded-[60px] text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <h3 className="text-4xl font-lora italic mb-6">Bạn cần tư vấn chi tiết hơn?</h3>
            <p className="text-white/60 font-light mb-12 max-w-xl mx-auto">Liên hệ với chuyên gia của chúng tôi để được soi da và tư vấn liệu trình phù hợp nhất với tình trạng của bạn hoàn toàn miễn phí.</p>
            <button className="btn-primary">Nhận tư vấn miễn phí</button>
          </div>

        </div>
      </section>

      <Footer />
      <FloatingActions />
    </main>
  );
}
