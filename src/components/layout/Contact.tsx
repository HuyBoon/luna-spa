'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="text-primary" size={24} />,
      label: "Hotline đặt lịch",
      value: "0372 139 539",
      subValue: "Hỗ trợ 24/7"
    },
    {
      icon: <MapPin className="text-primary" size={24} />,
      label: "Địa chỉ",
      value: "20-24 Đường Lê Lợi, TT. Phước Bửu, Xuyên Mộc, BR-VT",
      subValue: "Trung tâm Xuyên Mộc"
    },
    {
      icon: <Clock className="text-primary" size={24} />,
      label: "Giờ mở cửa",
      value: "08:00 – 20:00",
      subValue: "Thứ 2 - Chủ Nhật"
    }
  ];

  return (
    <section id="contact" className="pt-32 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-primary blur-[100px]" />
        <div className="absolute bottom-20 left-[-10%] w-[400px] h-[400px] rounded-full bg-surface blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-primary mb-6"
          >
            <div className="h-[2px] w-12 bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.4em]">Liên hệ với Luna Spa</span>
            <div className="h-[2px] w-12 bg-primary" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-lora italic text-secondary">
            Gửi Yêu Cầu <span className="text-primary not-italic font-bold">Tư Vấn</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Info Side - Stretched Height */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-surface/80 p-10 md:p-16 rounded-[40px] border border-primary/5 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-lora italic mb-4">Thông tin liên hệ</h3>
                <p className="text-secondary/50 text-sm mb-12 leading-relaxed">
                  Chúng tôi luôn sẵn sàng lắng nghe và chăm sóc bạn. Hãy kết nối với Luna qua các kênh sau:
                </p>
                
                <div className="space-y-10">
                  {contactInfo.map((item, idx) => (
                    <div key={idx} className="flex gap-6 group">
                      <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-secondary/30 font-bold mb-1">{item.label}</p>
                        <p className="text-lg font-medium text-secondary">{item.value}</p>
                        <p className="text-xs text-secondary/40">{item.subValue}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-20">
                <p className="text-[10px] uppercase tracking-widest font-bold text-secondary/30 mb-6">Theo dõi chúng tôi</p>
                <div className="flex gap-4">
                  {[FacebookIcon, InstagramIcon, MessageCircle].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-2xl border border-secondary/10 flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-500">
                      <Icon size={20} strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side - Stretched Height */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex"
          >
            <div className="w-full bg-white p-10 md:p-16 rounded-[40px] shadow-premium border border-primary/5 flex flex-col">
              <h3 className="text-3xl font-lora italic mb-4">Để lại lời nhắn</h3>
              <p className="text-secondary/50 text-sm mb-10 leading-relaxed">
                Đội ngũ tư vấn sẽ phản hồi bạn trong vòng 30 phút làm việc.
              </p>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-secondary/40 ml-1">Họ và tên</label>
                  <input 
                    type="text" 
                    placeholder="Nguyễn Văn A" 
                    className="w-full bg-surface/10 border border-primary/40 rounded-2xl px-6 py-4 outline-none focus:border-primary/40 focus:bg-white transition-all font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-secondary/40 ml-1">Số điện thoại</label>
                  <input 
                    type="tel" 
                    placeholder="0372 xxx xxx" 
                    className="w-full bg-surface/10 border border-primary/40 rounded-2xl px-6 py-4 outline-none focus:border-primary/40 focus:bg-white transition-all font-light"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-secondary/40 ml-1">Dịch vụ quan tâm</label>
                  <select className="w-full bg-surface/10 border border-primary/40 rounded-2xl px-6 py-4 outline-none focus:border-primary/40 focus:bg-white transition-all font-light appearance-none cursor-pointer">
                    <option>Chăm sóc da chuyên sâu</option>
                    <option>Phun xăm thẩm mỹ</option>
                    <option>Triệt lông công nghệ cao</option>
                    <option>Trị liệu phục hồi</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-secondary/40 ml-1">Lời nhắn của bạn</label>
                  <textarea 
                    rows={4} 
                    placeholder="Luna có thể giúp gì cho bạn?" 
                    className="w-full bg-surface/10 border border-primary/40 rounded-2xl px-6 py-4 outline-none focus:border-primary/40 focus:bg-white transition-all font-light resize-none"
                  />
                </div>
                <div className="md:col-span-2 mt-auto pt-6">
                  <button className="btn-primary w-full py-6 flex items-center justify-center gap-4 group">
                    Gửi yêu cầu ngay <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Full Width Map Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative h-[600px] w-full group overflow-hidden border-t border-primary/5"
      >
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15701.378736361715!2d107.4109439!3d10.5124119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175ba8d145c2f3b%3A0xe7646d1b7473dfd7!2zWnV5w6puIE3hu5ljLCBCw6AgUuG7i2EgLSBWxaluZyBUw6B1LCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1715065400000!5m2!1svi!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          className="grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
        />
        
        {/* Floating Contact Card on Map */}
        <div className="absolute top-1/2 left-8 md:left-20 -translate-y-1/2 z-20 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="glass p-10 rounded-[40px] shadow-2xl border border-white/50 max-w-sm pointer-events-auto backdrop-blur-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                <MapPin size={24} />
              </div>
              <h4 className="font-bold text-xl text-secondary">Luna Spa</h4>
            </div>
            <p className="text-secondary/70 leading-relaxed mb-8">
              20-24 Đường Lê Lợi, TT. Phước Bửu, Xuyên Mộc, Bà Rịa - Vũng Tàu
            </p>
            <div className="flex flex-col gap-4">
              <a href="tel:0372139539" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors group">
                <div className="w-8 h-8 rounded-full bg-secondary/5 flex items-center justify-center group-hover:bg-primary/10">
                  <Phone size={14} />
                </div>
                <span className="font-medium">0372 139 539</span>
              </a>
              <a 
                href="https://maps.app.goo.gl/t9vR18zE3R8J7y6z8" 
                target="_blank" 
                className="btn-primary py-3 text-[9px] mt-2 flex items-center justify-center gap-2"
              >
                Chỉ đường chi tiết <Send size={10} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Decorative Map Gradient */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-white via-transparent to-transparent opacity-60" />
      </motion.div>
    </section>
  );
};

export default Contact;
