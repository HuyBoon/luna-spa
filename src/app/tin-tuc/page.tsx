'use client';

import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FloatingActions from '@/components/layout/FloatingActions';
import News from '@/components/layout/News';
import { Search } from 'lucide-react';

export default function NewsPage() {
  const categories = ['Tất cả', 'Hướng dẫn làm đẹp', 'Công nghệ mới', 'Sự kiện & Khuyến mãi', 'Chăm sóc da'];

  return (
    <main>
      <InnerHeader />
      <Breadcrumb title="Tin Tức" paths={[{ name: 'Tin tức' }]} />
      
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          
          <div className="flex flex-col lg:flex-row justify-between items-center gap-12 mb-20">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
                    cat === 'Tất cả' 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-beige text-secondary/40 hover:bg-secondary/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="bg-beige px-6 py-4 rounded-full flex items-center gap-4 w-full lg:w-96">
              <Search size={16} className="text-secondary/20" />
              <input type="text" placeholder="Tìm kiếm bài viết..." className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full" />
            </div>
          </div>

          <News />
          
          <div className="mt-12 flex justify-center gap-2">
            {[1, 2, 3].map(p => (
              <button key={p} className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-[10px] ${p === 1 ? 'bg-primary text-white' : 'bg-beige text-secondary/40 hover:bg-secondary/5'}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </main>
  );
}
