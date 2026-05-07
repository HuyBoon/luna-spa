'use client';

import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FloatingActions from '@/components/layout/FloatingActions';
import Products from '@/components/layout/Products';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const categories = ['Tất cả', 'Dưỡng da mặt', 'Serum & Tinh chất', 'Trị mụn', 'Dưỡng thể', 'Combo tiết kiệm'];

  return (
    <main>
      <InnerHeader />
      <Breadcrumb title="Cửa Hàng" paths={[{ name: 'Cửa hàng' }]} />
      
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          
          {/* Advanced Filter Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-20 pb-12 border-b border-gray-100">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-500 ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-beige text-secondary/40 hover:bg-secondary/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="flex gap-4">
              <div className="bg-beige px-6 py-3 rounded-full flex items-center gap-4 focus-within:shadow-md transition-all">
                <Search size={16} className="text-secondary/20" />
                <input type="text" placeholder="Tìm sản phẩm..." className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-40" />
              </div>
              <button className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <SlidersHorizontal size={16} />
              </button>
            </div>
          </div>

          {/* Reusing Products grid logic with more items */}
          <Products />
          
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
