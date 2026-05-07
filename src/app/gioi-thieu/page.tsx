'use client';

import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FloatingActions from '@/components/layout/FloatingActions';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Heart, Award, Users } from 'lucide-react';

const values = [
  { icon: <Heart className="text-primary" />, title: 'Tâm Huyết', desc: 'Làm việc bằng cả trái tim và sự tận tâm với khách hàng.' },
  { icon: <Award className="text-primary" />, title: 'Chất Lượng', desc: 'Cam kết mang lại kết quả thẩm mỹ an toàn và bền vững nhất.' },
  { icon: <Target className="text-primary" />, title: 'Sáng Tạo', desc: 'Luôn cập nhật những xu hướng và công nghệ làm đẹp mới nhất.' },
  { icon: <Users className="text-primary" />, title: 'Chuyên Nghiệp', desc: 'Đội ngũ chuyên gia được đào tạo bài bản và giàu kinh nghiệm.' }
];

export default function AboutPage() {
  return (
    <main>
      <InnerHeader />
      <Breadcrumb title="Giới Thiệu" paths={[{ name: 'Giới thiệu' }]} />
      
      <section className="py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="relative aspect-square rounded-[80px] overflow-hidden shadow-2xl">
                <Image 
                  src="/images/hero.png" 
                  alt="Luna Spa" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary rounded-[60px] p-10 text-white flex flex-col justify-center">
                <span className="text-5xl font-lora italic mb-2">10+</span>
                <p className="text-xs font-bold uppercase tracking-widest">Năm hình thành và phát triển</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-10">
              <h2 className="text-5xl font-lora italic text-secondary leading-tight">
                Câu Chuyện <br /> <span className="text-primary not-italic font-bold">Về Luna Spa</span>
              </h2>
              <p className="text-lg text-secondary/60 font-light leading-relaxed">
                Được thành lập từ năm 2015, Luna Spa & Academy khởi đầu với mong muốn mang lại những giải pháp làm đẹp an toàn và hiệu quả nhất cho phụ nữ Việt. 
                Chúng tôi không ngừng nỗ lực nâng cao tay nghề và cập nhật công nghệ để trở thành địa chỉ tin cậy hàng đầu tại Xuyên Mộc.
              </p>
              <p className="text-lg text-secondary/60 font-light leading-relaxed">
                Tại Luna, mỗi khách hàng là một đóa hoa cần được nâng niu. Chúng tôi không chỉ thay đổi diện mạo, mà còn giúp bạn tìm thấy sự tự tin và hạnh phúc từ chính vẻ đẹp của mình.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-beige">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-lora italic mb-6">Giá Trị Cốt Lõi</h2>
            <p className="text-secondary/40 font-bold uppercase tracking-[0.4em] text-[10px]">Tạo nên sự khác biệt của chúng tôi</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-12 rounded-[50px] shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="w-16 h-16 bg-beige rounded-full flex items-center justify-center mb-8">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary mb-4">{v.title}</h3>
                <p className="text-sm text-secondary/50 font-light leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </main>
  );
}
