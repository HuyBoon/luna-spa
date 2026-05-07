'use client';

import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/layout/Footer';
import Breadcrumb from '@/components/layout/Breadcrumb';
import FloatingActions from '@/components/layout/FloatingActions';
import Contact from '@/components/layout/Contact';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <main>
      <InnerHeader />
      <Breadcrumb title="Liên Hệ" paths={[{ name: 'Liên hệ' }]} />
      
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
            {[
              { icon: <MapPin />, title: 'Địa chỉ', content: '20-24 Đường Lê Lợi, TT. Phước Bửu, Xuyên Mộc, Bà Rịa - Vũng Tàu' },
              { icon: <Phone />, title: 'Hotline', content: '0372 139 539' },
              { icon: <Mail />, title: 'Email', content: 'contact@lunaspaxuyenmoc.com' }
            ].map((item, i) => (
              <div key={i} className="p-12 bg-beige/30 rounded-[50px] text-center flex flex-col items-center gap-6 border border-secondary/5 hover:border-primary/20 transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-premium">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary uppercase tracking-widest">{item.title}</h3>
                <p className="text-secondary/60 font-light leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
          
          <Contact />
        </div>
      </section>

      <Footer />
      <FloatingActions />
    </main>
  );
}
