'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white relative">
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-primary mb-6"
          >
            <div className="h-[2px] w-12 bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Liên hệ với chúng tôi</span>
            <div className="h-[2px] w-12 bg-primary" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-lora italic text-secondary">
            Gửi Yêu Cầu <span className="text-primary not-italic font-bold">Tư Vấn</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-[60px] overflow-hidden shadow-2xl border border-secondary/5">
          
          {/* Info Side */}
          <div className="lg:col-span-5 bg-secondary p-12 md:p-20 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-4xl font-lora italic mb-12">Luna Spa Xuyên Mộc</h3>
              <div className="flex flex-col gap-10">
                <div className="flex gap-6">
                  <MapPin className="text-primary shrink-0" size={24} />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2">Địa chỉ</p>
                    <p className="text-lg font-light leading-relaxed">20-24 Đường Lê Lợi, TT. Phước Bửu, Xuyên Mộc, BR-VT</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <Phone className="text-primary shrink-0" size={24} />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2">Hotline</p>
                    <p className="text-2xl font-bold tracking-wider">0372 139 539</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <Clock className="text-primary shrink-0" size={24} />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2">Giờ làm việc</p>
                    <p className="text-lg font-light">08:00 – 20:00 (Thứ 2 - Chủ Nhật)</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-20 pt-12 border-t border-white/10 flex gap-6">
              <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-500">
                <Mail size={20} />
              </a>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Email hỗ trợ</span>
                <span className="text-sm">contact@lunaspaxuyenmoc.com</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7 p-12 md:p-20 bg-beige/30">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary">Họ và tên</label>
                <input type="text" placeholder="Nguyễn Văn A" className="bg-transparent border-b border-secondary/10 py-4 outline-none focus:border-primary transition-colors font-light text-lg" />
              </div>
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary">Số điện thoại</label>
                <input type="tel" placeholder="090 123 4567" className="bg-transparent border-b border-secondary/10 py-4 outline-none focus:border-primary transition-colors font-light text-lg" />
              </div>
              <div className="md:col-span-2 flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary">Dịch vụ quan tâm</label>
                <select className="bg-transparent border-b border-secondary/10 py-4 outline-none focus:border-primary transition-colors font-light text-lg appearance-none cursor-pointer">
                  <option>Chăm sóc da mặt</option>
                  <option>Phun xăm thẩm mỹ</option>
                  <option>Triệt lông vĩnh viễn</option>
                  <option>Khác</option>
                </select>
              </div>
              <div className="md:col-span-2 flex flex-col gap-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-secondary">Nội dung tin nhắn</label>
                <textarea rows={4} placeholder="Tôi muốn tư vấn về..." className="bg-transparent border-b border-secondary/10 py-4 outline-none focus:border-primary transition-colors font-light text-lg resize-none" />
              </div>
              <div className="md:col-span-2 mt-8">
                <button className="btn-primary w-full md:w-fit px-16 py-6 flex items-center justify-center gap-4 group">
                  Gửi yêu cầu ngay <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Map Placeholder - UX Tip: Use a real Google Maps embed here */}
        <div className="mt-20 h-[500px] w-full rounded-[60px] overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000 shadow-xl border border-secondary/5">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15701.378736361715!2d107.4109439!3d10.5124119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175ba8d145c2f3b%3A0xe7646d1b7473dfd7!2zWnV5w6puIE3hu5ljLCBCw6AgUuG7i2EgLSBWxaluZyBUw6B1LCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1715065400000!5m2!1svi!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
          />
        </div>

      </div>
    </section>
  );
};

export default Contact;
